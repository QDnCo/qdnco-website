"""Verified, non-deleting FTPS deployment with drift protection and rollback."""
from collections import deque
from concurrent.futures import ThreadPoolExecutor
import ftplib
import io
import json
import os
from pathlib import Path, PurePosixPath
import ssl
import sys
import threading
import time
import urllib.error
import urllib.request
from build import digest, validate


def safe_path(name):
    p = PurePosixPath(name)
    if p.is_absolute() or '..' in p.parts or '\\' in name or '\n' in name or '\r' in name:
        raise ValueError('Unsafe deployment path')
    return name


# Hostinger sometimes drops GitHub runner connections; a later try usually gets through.
CONNECT_WAITS = (3, 6, 12, 24)
PAGE_WAITS = (10, 20, 40)


def connect():
    """Open a session, retrying network faults only: never a bad login or certificate."""
    for wait in (*CONNECT_WAITS, None):
        try:
            return connect_once()
        except ssl.SSLCertVerificationError:
            raise
        except (OSError, EOFError, ftplib.error_temp) as exc:
            if wait is None:
                raise
            print(f'FTPS connection failed ({type(exc).__name__}); retrying in {wait}s', flush=True)
            time.sleep(wait)


def fetch_public(request, keepalive):
    """Read a live page, retrying network faults, 403, 429 and 5xx. Wrong content is not retried."""
    for wait in (*PAGE_WAITS, None):
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                return response.read()
        except OSError as exc:  # HTTPError, URLError and timeouts are all OSError
            code = getattr(exc, 'code', None)
            if wait is None or (code is not None and code not in (403, 429) and code < 500):
                raise
            print(f'Public page check failed ({code or type(exc).__name__}); retrying in {wait}s', flush=True)
            keepalive()  # the same FTP session is needed for a rollback
            time.sleep(wait)


# When the old version is still served, allow up to 15 minutes for propagation.
# Keep the FTPS session alive between checks so a rollback is still possible.
PROPAGATION_WAITS = (5, 15, 30, *([30] * 28), 10)


def verify_public(url, name, expected, previous, keepalive):
    """Allow bounded propagation time only for the exact pre-deploy bytes."""
    for attempt, wait in enumerate((*PROPAGATION_WAITS, None)):
        request = urllib.request.Request(url + f'&check={attempt}', headers={
            'Cache-Control': 'no-cache', 'User-Agent': 'QDnCo-GitHub-Actions'})
        try:
            observed = digest(fetch_public(request, keepalive))
        except urllib.error.HTTPError as exc:
            if name != 'release probe' or exc.code != 404 or wait is None:
                raise
            print(f'Probe not visible yet, retrying in {wait}s', flush=True)
            keepalive()
            time.sleep(wait)
            continue
        if observed == expected:
            return
        if observed != previous or wait is None:
            raise ValueError(f'Public HTTP verification failed: {name} '
                             f'expected={expected} received={observed} previous={previous}')
        print(f'{name} still serves the previous release. Rechecking in {wait}s', flush=True)
        keepalive()
        time.sleep(wait)


class Reader:
    """Read-only session that reconnects and repeats the read if Hostinger drops it."""

    def __init__(self):
        self.ftp = connect()

    def get(self, path, tries=4, optional=True):
        return self.retry(lambda ftp: get(ftp, path, optional=optional), tries)

    def retry(self, operation, tries=4):
        # Only used for reads or operations which can be replayed at the same absolute path.
        for left in reversed(range(tries)):
            try:
                return operation(self.ftp)
            except ssl.SSLCertVerificationError:
                raise
            except (OSError, EOFError, ftplib.error_temp) as exc:
                if not left:
                    raise
                print(f'FTPS session dropped ({type(exc).__name__}); reconnecting', flush=True)
                self.ftp.close()
            self.ftp = connect()

    def quit(self):
        try:
            self.ftp.quit()
        except ftplib.all_errors:  # A lost goodbye does not invalidate verified data.
            self.ftp.close()


class Writer(Reader):
    """One FTPS session that writes, with bounded retries on staging and verification."""

    def __init__(self):
        super().__init__()
        self.dirs = set()

    def stage(self, path, data):
        # Only temporary paths and private backup paths may be written directly.
        if not (path.endswith(('.qdnco-upload', '.qdnco-rollback', '.tmp')) or
                '/.qdnco-deploy-backups/' in path):
            raise ValueError('Refusing a direct write to a live path')

        def upload(ftp):
            mkdirs(ftp, str(PurePosixPath(path).parent), self.dirs)
            # put_verified creates a fresh stream from the original bytes on every attempt.
            put_verified(ftp, path, data)
        self.retry(upload)

    def promote(self, source, target, before, after):
        # RNTO can succeed on the server even when the client loses its reply.
        # Check both paths before deciding whether a repeat would be safe.
        attempted = False

        def move(ftp):
            nonlocal attempted
            if attempted:
                current = get(ftp, target, optional=True)
                current_hash = digest(current) if current is not None else None
                staged = get(ftp, source, optional=True)
                if current_hash == after and staged is None:
                    return
                if current_hash != before or staged is None or digest(staged) != after:
                    raise ValueError('Ambiguous remote rename: ' + target)
            attempted = True
            ftp.rename(source, target)
        self.retry(move)


def connect_once():
    ctx = ssl.create_default_context()
    # The verified Hostinger IP uses a shared *.hstgr.io certificate.
    # Verify its CA chain and exact infrastructure SAN before sending credentials.
    ctx.check_hostname = False
    ftp = ftplib.FTP_TLS(context=ctx, timeout=60)
    try:
        # Bound an unreachable runner's TCP handshake. File transfers keep the full timeout.
        ftp.connect(os.environ['FTP_HOST'], 21, timeout=15)
        ftp.timeout = 60
        ftp.sock.settimeout(60)
        ftp.auth()
        sans = {v for k, v in ftp.sock.getpeercert().get('subjectAltName', ()) if k == 'DNS'}
        if '*.hstgr.io' not in sans:
            raise ValueError('Unexpected FTPS certificate identity')
        ftp.login(os.environ['FTP_USER'], os.environ['FTP_PASSWORD'])
        ftp.prot_p()
    except Exception:
        ftp.close()
        raise
    return ftp


def get(ftp, path, optional=False):
    out = io.BytesIO()
    try:
        ftp.retrbinary('RETR ' + path, out.write)
    except ftplib.error_perm as exc:
        if optional and str(exc).startswith('550'):
            return None
        raise
    return out.getvalue()


def mkdirs(ftp, path, known=None):
    current = ''
    for part in PurePosixPath(path).parts:
        if part == '/':
            current = '/'
            continue
        current = current.rstrip('/') + '/' + part
        if known is not None and current in known:
            continue
        try:
            ftp.mkd(current)
        except ftplib.error_perm:
            # Only tolerate an existing directory, not a permission failure.
            ftp.cwd(current)
        if known is not None:
            known.add(current)


def put_verified(ftp, path, data):
    ftp.storbinary('STOR ' + path, io.BytesIO(data))
    if digest(get(ftp, path)) != digest(data):
        raise ValueError('Upload verification failed: ' + path)


# The drift check already holds three sessions at once on this host.
STAGING_SESSIONS = 3


def open_helper():
    """An extra staging session, or None if the host refuses one: the main session can do all the work."""
    try:
        return Writer()
    except ssl.SSLCertVerificationError:
        raise
    except ftplib.all_errors as exc:
        print(f'Extra upload session unavailable ({type(exc).__name__}); continuing with fewer', flush=True)
        return None


def stage_all(writer, names, stage_one, sessions=STAGING_SESSIONS):
    """Run stage_one(writer, name) for every name over a few sessions. Never touches a live file.

    Returns only when every file is staged and verified. The first failure stops the
    other sessions after their current file and is raised, so nothing gets switched.
    """
    waiting, lock, stop = deque(names), threading.Lock(), threading.Event()
    done = 0

    def work(session):
        nonlocal done
        try:
            while not stop.is_set():
                try:
                    name = waiting.popleft()
                except IndexError:
                    return
                stage_one(session, name)
                with lock:
                    done += 1
                    if done % 25 == 0:
                        print(f'Staged and verified {done}/{len(names)} files', flush=True)
        except BaseException:
            stop.set()
            raise

    def help_out():
        try:
            helper = open_helper()
        except BaseException:
            stop.set()
            raise
        if helper is None:
            return
        try:
            work(helper)
        finally:
            helper.quit()

    # The main session works too, so it is not idle (and dropped) before the switch.
    with ThreadPoolExecutor(max_workers=sessions) as pool:
        jobs = [pool.submit(work, writer)]
        jobs += [pool.submit(help_out) for _ in range(min(sessions, len(names)) - 1)]
    for job in jobs:
        job.result()
    if done != len(names):
        raise ValueError(f'Only {done} of {len(names)} files were staged')


def load_removals(path='ci/removals.json'):
    """Paths a rollback may delete: the explicit migration plan() asks for."""
    p = Path(path)
    return set(json.loads(p.read_text())) if p.exists() else set()


def plan(desired, previous, actual, removals=frozenset()):
    if set(previous) - set(desired) - set(removals):
        raise ValueError('File removals require an explicit migration; refusing silent leftovers')
    for name, expected in previous.items():
        if actual.get(name) != expected:
            raise ValueError('Server drift detected: ' + name)
    for name in set(desired) - set(previous):
        if actual.get(name) is not None:
            raise ValueError('New path already exists remotely: ' + name)
    return [name for name in desired if desired[name] != actual.get(name)]


def main(*, artifact='release', manifest='release-manifest.json', validator=None,
         scope='', state_name='.qdnco-deploy-state.json',
         baseline='ci/production-baseline.json', public_paths=None):
    desired = (validator or validate)(Path(artifact))
    declared = json.loads(Path(manifest).read_text())
    if desired != declared:
        raise ValueError('Artifact manifest mismatch')
    root = os.environ['FTP_REMOTE'].rstrip('/')
    if not root.startswith('/domains/') or not root.endswith('/qdnco.com/public_html'):
        raise ValueError('Unexpected production web root')
    sha = os.environ.get('GITHUB_SHA', 'local-check')
    safe_path(sha)
    parent = str(PurePosixPath(root).parent)
    state_path = parent + '/' + state_name
    if scope:
        if scope != 'growth-status':
            raise ValueError('Unsupported deployment scope')
        root += '/' + scope
    backup = parent + '/.qdnco-deploy-backups/' + sha + '-' + os.environ.get('GITHUB_RUN_ATTEMPT', '1') + ('-' + scope if scope else '')
    reader = Reader()
    old_state = reader.get(state_path)
    previous = json.loads(old_state)['files'] if old_state else json.loads(Path(baseline).read_text())
    reader.quit()
    actual, originals = {}, {}
    names = sorted(set(previous) | set(desired))
    def inspect_shard(shard):
        reader = Reader()
        results = []
        try:
            for i, name in enumerate(shard):
                safe_path(name)
                data = reader.get(root + '/' + name)
                value = digest(data) if data is not None else None
                results.append((name, value, data if value != desired.get(name) else None))
                if (i + 1) % 25 == 0:
                    print(f'Verification worker checked {i + 1}/{len(shard)} files', flush=True)
        finally:
            reader.quit()
        return results
    # Three independent read-only sessions bound round-trip latency.
    with ThreadPoolExecutor(max_workers=3) as pool:
        for results in pool.map(inspect_shard, [names[i::3] for i in range(3)]):
            for name, value, data in results:
                actual[name] = value
                if value != desired.get(name):
                    originals[name] = data
    removals = load_removals()
    changes = plan(desired, previous, actual, removals)
    removed = sorted(set(previous) - set(desired))
    writer = Writer()
    print(f'Drift checks passed; {len(changes)} files to update, {len(removed)} to remove', flush=True)
    changed = []
    try:
        if '--dry-run' in sys.argv:
            return
        if not scope and 'index.html' in changes and isinstance(writer.ftp, ftplib.FTP_TLS):
            import secrets
            token = secrets.token_hex(12)
            probe = root + '/release-check-' + token + '.html'
            payload = ('QDnCo release ' + token).encode()
            writer.stage(probe + '.tmp', payload)
            writer.promote(probe + '.tmp', probe, None, digest(payload))
            try:
                url = 'https://qdnco.com/release-check-' + token + '.html?deploy=' + sha
                import http.client
                from urllib.parse import urlsplit
                def compare_route(label, host, path):
                    try:
                        conn = http.client.HTTPSConnection(host, timeout=15)
                        conn.request('GET', path, headers={'Cache-Control': 'no-cache'})
                        res = conn.getresponse()
                        data = res.read(2000000)
                        print(f'{label}: status={res.status} type={res.getheader("Content-Type")} '
                              f'cache={res.getheader("X-Hcdn-Cache-Status")} '
                              f'probe_match={data == payload} homepage_match={digest(data) == actual.get("index.html")}',
                              flush=True)
                        conn.close()
                    except OSError as error:
                        print(f'{label}: {type(error).__name__}', flush=True)

                probe_path = urlsplit(url).path
                print('FTP root matches canonical path:', root == '/domains/qdnco.com/public_html', flush=True)
                for host in ('qdnco.com', 'www.qdnco.com'):
                    compare_route(host + ' homepage', host, '/')
                    compare_route(host + ' exact file', host, probe_path)
                print('Origin file still matches FTP:', digest(writer.get(probe, optional=False)) == digest(payload), flush=True)
                import subprocess
                import ipaddress
                try:
                    origin = ipaddress.ip_address(writer.ftp.sock.getpeername()[0])
                    if origin.is_global and origin.version == 4:
                        for route in ('/', probe_path):
                            result = subprocess.run([
                                'curl', '--silent', '--max-time', '15', '--noproxy', '*',
                                '--resolve', f'qdnco.com:443:{origin}', '--write-out', '%{http_code}',
                                'https://qdnco.com' + route], capture_output=True)
                            body = result.stdout[:-3]
                            print('FTP host HTTPS check', 'home' if route == '/' else 'probe',
                                  'curl', result.returncode, 'status', result.stdout[-3:].decode('ascii', 'replace'),
                                  'match', body == payload if route != '/' else digest(body) == actual['index.html'],
                                  flush=True)
                except OSError as exc:
                    print('Origin check unavailable:', type(exc).__name__, flush=True)
                verify_public(url, 'release probe', digest(payload), None,
                              lambda: writer.retry(lambda ftp: ftp.voidcmd('NOOP')))
                print('Verified unique production file via HTTPS', flush=True)
            finally:
                if digest(writer.get(probe, optional=False)) == digest(payload):
                    writer.ftp.delete(probe)
        writer.stage(backup + '/state.json', old_state or json.dumps({'files': previous}).encode())
        # Upload/verify every candidate before switching any live file.
        def stage_one(session, name):
            if originals[name] is not None:
                session.stage(backup + '/' + name, originals[name])
            session.stage(root + '/' + name + '.qdnco-upload', (Path(artifact) / name).read_bytes())
        stage_all(writer, changes, stage_one)
        # Live files are switched one at a time, in order, over the main session only.
        order = sorted(changes, key=lambda n: (n == 'index.html', n.endswith('.html'), n))
        for index, name in enumerate(order, 1):
            # Refuse edits made while staging this deployment.
            current = writer.get(root + '/' + name)
            if (digest(current) if current is not None else None) != actual[name]:
                raise ValueError('Concurrent server edit: ' + name)
            writer.promote(root + '/' + name + '.qdnco-upload', root + '/' + name, actual[name], desired[name])
            changed.append(name)
            if digest(writer.get(root + '/' + name, optional=False)) != desired[name]:
                raise ValueError('Post-deploy file mismatch: ' + name)
            if index % 25 == 0:
                print(f'Switched and verified {index}/{len(order)} files', flush=True)
        for name in removed:
            # Back up, then delete; the rollback below re-uploads it on failure.
            writer.stage(backup + '/' + name, originals[name])
            writer.ftp.delete(root + '/' + name)
            changed.append(name)
        for name in (public_paths or ['index.html', 'dubai/index.html']):
            public_name = name if scope else ('' if name == 'index.html' else 'dubai/')
            url = 'https://qdnco.com/' + (scope + '/' if scope else '') + public_name + '?deploy=' + sha
            verify_public(url, name, desired[name], actual.get(name),
                          lambda: writer.retry(lambda ftp: ftp.voidcmd('NOOP')))
        new_state = json.dumps({'commit': sha, 'files': desired}, indent=2).encode()
        writer.stage(state_path + '.tmp', new_state)
        writer.promote(state_path + '.tmp', state_path, digest(old_state) if old_state else None, digest(new_state))
    except Exception:
        for name in reversed(changed):
            if originals[name] is None:
                writer.ftp.delete(root + '/' + name)
            else:
                writer.stage(root + '/' + name + '.qdnco-rollback', originals[name])
                writer.promote(root + '/' + name + '.qdnco-rollback', root + '/' + name, desired.get(name), actual[name])
        raise
    finally:
        writer.quit()
    print(f'Production verified for {sha}; backup retained outside web root', flush=True)


if __name__ == '__main__':
    main()
