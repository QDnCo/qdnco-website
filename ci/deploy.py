"""Verified, non-deleting FTPS deployment with drift protection and rollback."""
from concurrent.futures import ThreadPoolExecutor
import ftplib
import io
import json
import os
from pathlib import Path, PurePosixPath
import ssl
import sys
import time
import urllib.request
from build import digest, validate


def safe_path(name):
    p = PurePosixPath(name)
    if p.is_absolute() or '..' in p.parts or '\\' in name or '\n' in name or '\r' in name:
        raise ValueError('Unsafe deployment path')
    return name


# Hostinger sometimes drops GitHub runner connections; a later try usually gets through.
CONNECT_WAITS = (15, 30, 60, 120)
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


class Reader:
    """Read-only session that reconnects and repeats the read if Hostinger drops it."""

    def __init__(self):
        self.ftp = connect()

    def get(self, path, tries=4):
        for left in reversed(range(tries)):
            try:
                return get(self.ftp, path, optional=True)
            except (OSError, EOFError, ftplib.error_temp) as exc:
                if not left:
                    raise
                print(f'FTPS session dropped ({type(exc).__name__}); reconnecting', flush=True)
                self.ftp.close()
            self.ftp = connect()

    def quit(self):
        try:
            self.ftp.quit()
        except ftplib.all_errors:  # nothing was written, so a lost goodbye is harmless
            self.ftp.close()


def connect_once():
    ctx = ssl.create_default_context()
    # The verified Hostinger IP uses a shared *.hstgr.io certificate.
    # Verify its CA chain and exact infrastructure SAN before sending credentials.
    ctx.check_hostname = False
    ftp = ftplib.FTP_TLS(context=ctx, timeout=60)
    try:
        ftp.connect(os.environ['FTP_HOST'], 21)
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
    # Three independent read-only sessions bound round-trip latency. Writes stay serial.
    with ThreadPoolExecutor(max_workers=3) as pool:
        for results in pool.map(inspect_shard, [names[i::3] for i in range(3)]):
            for name, value, data in results:
                actual[name] = value
                if value != desired.get(name):
                    originals[name] = data
    removals = load_removals()
    changes = plan(desired, previous, actual, removals)
    removed = sorted(set(previous) - set(desired))
    ftp = connect()
    print(f'Drift checks passed; {len(changes)} files to update, {len(removed)} to remove', flush=True)
    if '--dry-run' in sys.argv:
        ftp.quit()
        return
    # Paths are absolute. Avoid repeated MKD/CWD checks on the same writer session.
    known_dirs = set()
    mkdirs(ftp, backup, known_dirs)
    put_verified(ftp, backup + '/state.json', old_state or json.dumps({'files': previous}).encode())
    changed = []
    try:
        # Upload/verify every candidate before switching any live file.
        for index, name in enumerate(changes, 1):
            if originals[name] is not None:
                mkdirs(ftp, backup + '/' + str(PurePosixPath(name).parent), known_dirs)
                put_verified(ftp, backup + '/' + name, originals[name])
            mkdirs(ftp, root + '/' + str(PurePosixPath(name).parent), known_dirs)
            put_verified(ftp, root + '/' + name + '.qdnco-upload', (Path(artifact) / name).read_bytes())
            if index % 25 == 0:
                print(f'Staged and verified {index}/{len(changes)} files', flush=True)
        for name in sorted(changes, key=lambda n: (n == 'index.html', n.endswith('.html'), n)):
            # Refuse edits made while staging this deployment.
            current = get(ftp, root + '/' + name, optional=True)
            if (digest(current) if current is not None else None) != actual[name]:
                raise ValueError('Concurrent server edit: ' + name)
            ftp.rename(root + '/' + name + '.qdnco-upload', root + '/' + name)
            changed.append(name)
            if digest(get(ftp, root + '/' + name)) != desired[name]:
                raise ValueError('Post-deploy file mismatch: ' + name)
        for name in removed:
            # Back up, then delete; the rollback below re-uploads it on failure.
            mkdirs(ftp, backup + '/' + str(PurePosixPath(name).parent), known_dirs)
            put_verified(ftp, backup + '/' + name, originals[name])
            ftp.delete(root + '/' + name)
            changed.append(name)
        for name in (public_paths or ['index.html', 'dubai/index.html']):
            public_name = name if scope else ('' if name == 'index.html' else 'dubai/')
            url = 'https://qdnco.com/' + (scope + '/' if scope else '') + public_name + '?deploy=' + sha
            request = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'QDnCo-GitHub-Actions'})
            if digest(fetch_public(request, lambda: ftp.voidcmd('NOOP'))) != desired[name]:
                raise ValueError('Public HTTP verification failed: ' + name)
        new_state = json.dumps({'commit': sha, 'files': desired}, indent=2).encode()
        put_verified(ftp, state_path + '.tmp', new_state)
        ftp.rename(state_path + '.tmp', state_path)
    except Exception:
        for name in reversed(changed):
            if originals[name] is None:
                ftp.delete(root + '/' + name)
            else:
                put_verified(ftp, root + '/' + name + '.qdnco-rollback', originals[name])
                ftp.rename(root + '/' + name + '.qdnco-rollback', root + '/' + name)
        raise
    finally:
        ftp.quit()
    print(f'Production verified for {sha}; backup retained outside web root', flush=True)


if __name__ == '__main__':
    main()
