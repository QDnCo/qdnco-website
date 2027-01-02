import unittest
from deploy import plan, safe_path

class DeploymentGuards(unittest.TestCase):
    def test_noop(self):
        self.assertEqual(plan({'a':'1'}, {'a':'1'}, {'a':'1'}), [])
    def test_update_and_new(self):
        self.assertEqual(plan({'a':'2','b':'3'}, {'a':'1'}, {'a':'1','b':None}), ['a','b'])
    def test_refuse_drift(self):
        with self.assertRaises(ValueError):plan({'a':'2'}, {'a':'1'}, {'a':'3'})
    def test_refuse_new_collision(self):
        with self.assertRaises(ValueError):plan({'a':'1'}, {}, {'a':'other'})
    def test_refuse_removal(self):
        with self.assertRaises(ValueError):plan({}, {'a':'1'}, {'a':'1'})
    def test_allow_listed_removal(self):
        self.assertEqual(plan({'a':'1'}, {'a':'1','b':'2'}, {'a':'1','b':'2'}, {'b'}), [])
    def test_refuse_unlisted_removal(self):
        with self.assertRaises(ValueError):plan({'a':'1'}, {'a':'1','b':'2'}, {'a':'1','b':'2'}, {'c'})
    def test_refuse_drifted_removal(self):
        with self.assertRaises(ValueError):plan({'a':'1'}, {'a':'1','b':'2'}, {'a':'1','b':'9'}, {'b'})
    def test_reject_path_escape(self):
        for name in ['../secret','/secret','a\\b','a\nb']:
            with self.assertRaises(ValueError):safe_path(name)

class TransactionTests(unittest.TestCase):
    def test_failed_public_verification_restores_switched_files(self):
        import deploy
        import io
        import json
        import os
        import tempfile
        from pathlib import Path
        from unittest.mock import patch
        from build import digest
        root = '/domains/qdnco.com/public_html'
        old = b'old page'; new = b'new page'
        store = {root+'/index.html':old, root+'/dubai/index.html':old}
        class FTP:
            def rename(self, source, target):store[target]=store.pop(source)
            def delete(self, path):del store[path]
            def quit(self):pass
        def read(_ftp,path,optional=False):
            if optional:return store.get(path)
            return store[path]
        def write(_ftp,path,data):store[path]=data
        prior_cwd=os.getcwd()
        with tempfile.TemporaryDirectory() as tmp:
            try:
                os.chdir(tmp)
                Path('release/dubai').mkdir(parents=True)
                Path('ci').mkdir()
                for name in ['index.html','dubai/index.html']:(Path('release')/name).write_bytes(new)
                desired={n:digest(new) for n in ['index.html','dubai/index.html']}
                previous={n:digest(old) for n in desired}
                Path('release-manifest.json').write_text(json.dumps(desired))
                Path('ci/production-baseline.json').write_text(json.dumps(previous))
                with patch.dict(os.environ, {'FTP_REMOTE':root,'GITHUB_SHA':'abc','GITHUB_RUN_ATTEMPT':'1'}), patch.object(deploy,'validate',return_value=desired), patch.object(deploy,'connect',return_value=FTP()), patch.object(deploy,'get',side_effect=read), patch.object(deploy,'put_verified',side_effect=write), patch.object(deploy,'mkdirs'), patch.object(deploy.urllib.request,'urlopen',return_value=io.BytesIO(b'wrong public response')), patch.object(deploy.sys,'argv',['deploy.py']):
                    with self.assertRaisesRegex(ValueError,'Public HTTP verification failed'):deploy.main()
                self.assertEqual(store[root+'/index.html'],old)
                self.assertEqual(store[root+'/dubai/index.html'],old)
                self.assertNotIn('/domains/qdnco.com/.qdnco-deploy-state.json',store)
            finally:os.chdir(prior_cwd)


class RetryTests(unittest.TestCase):
    def run_connect(self, outcomes):
        import deploy
        from unittest.mock import patch
        with patch.object(deploy, 'connect_once', side_effect=outcomes) as once, patch.object(deploy.time, 'sleep') as sleep:
            try:
                return deploy.connect(), once.call_count, sleep.call_count
            except Exception as exc:
                return exc, once.call_count, sleep.call_count

    def run_fetch(self, outcomes):
        import deploy
        from unittest.mock import Mock, patch
        keepalive = Mock()
        with patch.object(deploy.urllib.request, 'urlopen', side_effect=outcomes) as opened, patch.object(deploy.time, 'sleep'):
            try:
                result = deploy.fetch_public('request', keepalive)
            except Exception as exc:
                result = exc
        return result, opened.call_count, keepalive.call_count

    def http_error(self, code):
        import urllib.error
        return urllib.error.HTTPError('https://qdnco.com/', code, 'x', {}, None)

    def test_connection_timeout_is_retried(self):
        self.assertEqual(self.run_connect([TimeoutError(), ConnectionResetError(), 'ftp']), ('ftp', 3, 2))

    def test_connection_gives_up_after_five_tries(self):
        result, tries, waits = self.run_connect([TimeoutError()] * 6)
        self.assertIsInstance(result, TimeoutError)
        self.assertEqual((tries, waits), (5, 4))

    def test_bad_login_or_certificate_is_never_retried(self):
        import ftplib
        import ssl
        for fault in [ftplib.error_perm('530 Login incorrect'), ssl.SSLCertVerificationError(), ValueError('identity')]:
            result, tries, waits = self.run_connect([fault, 'ftp'])
            self.assertIs(result, fault)
            self.assertEqual((tries, waits), (1, 0))

    def test_page_check_retries_403_and_keeps_ftp_alive(self):
        import io
        self.assertEqual(self.run_fetch([self.http_error(403), TimeoutError(), io.BytesIO(b'page')]), (b'page', 3, 2))

    def test_page_check_gives_up_so_rollback_runs(self):
        result, tries, _ = self.run_fetch([self.http_error(403) for _ in range(5)])
        self.assertEqual((result.code, tries), (403, 4))

    def test_missing_page_is_not_retried(self):
        result, tries, _ = self.run_fetch([self.http_error(404)])
        self.assertEqual((result.code, tries), (404, 1))

    def run_reader(self, outcomes):
        import deploy
        from unittest.mock import Mock, patch
        sessions = [Mock(name=f'session{i}') for i in range(6)]
        with patch.object(deploy, 'connect', side_effect=sessions) as opened, patch.object(deploy, 'get', side_effect=outcomes) as read:
            reader = deploy.Reader()
            try:
                result = reader.get('/page')
            except Exception as exc:
                result = exc
        return result, opened.call_count, [c.args for c in read.call_args_list], sessions, reader

    def test_dropped_read_reconnects_and_repeats_the_same_file(self):
        result, opened, reads, sessions, _ = self.run_reader([TimeoutError(), b'page'])
        self.assertEqual((result, opened), (b'page', 2))
        self.assertEqual(reads, [(sessions[0], '/page'), (sessions[1], '/page')])
        sessions[0].close.assert_called_once()

    def test_missing_remote_file_is_an_answer_not_a_fault(self):
        result, opened, _, _, _ = self.run_reader([None])
        self.assertEqual((result, opened), (None, 1))

    def test_reads_give_up_and_permission_errors_are_not_retried(self):
        import ftplib
        result, opened, _, _, _ = self.run_reader([TimeoutError()] * 6)
        self.assertIsInstance(result, TimeoutError)
        self.assertEqual(opened, 4)
        result, opened, _, _, _ = self.run_reader([ftplib.error_perm('553 denied')])
        self.assertIsInstance(result, ftplib.error_perm)
        self.assertEqual(opened, 1)

    def test_lost_goodbye_does_not_fail_the_deploy(self):
        *_, sessions, reader = self.run_reader([b'page'])
        sessions[0].quit.side_effect = OSError('cannot read from timed out object')
        reader.quit()
        sessions[0].close.assert_called_once()


class DirectorySetup(unittest.TestCase):
    def test_directory_cache_only_records_successful_checks(self):
        from deploy import mkdirs
        from ftplib import error_perm
        from unittest.mock import Mock, call
        ftp = Mock()
        ftp.mkd.side_effect = error_perm('exists or forbidden')
        checked = set()
        mkdirs(ftp, '/root/data', checked)
        mkdirs(ftp, '/root/data/docs', checked)
        self.assertEqual(ftp.cwd.call_args_list, [call('/root'), call('/root/data'), call('/root/data/docs')])
        ftp.cwd.side_effect = error_perm('denied')
        with self.assertRaises(error_perm):
            mkdirs(ftp, '/root/private', checked)
        self.assertNotIn('/root/private', checked)


class WriterRecovery(unittest.TestCase):
    def setUp(self):
        from unittest.mock import Mock, patch
        import deploy
        self.initial, self.fresh = Mock(), Mock()
        self.open_session = patch.object(deploy, 'connect', side_effect=[self.initial, self.fresh])
        self.connect = self.open_session.start()
        self.addCleanup(self.open_session.stop)
        self.writer = deploy.Writer()
        self.temp = '/example/page.html.qdnco-upload'
        self.target = '/example/page.html'

    def test_readback_timeout_replays_verified_bytes_at_staging_path_only(self):
        sent = []
        def capture(command, data):
            sent.append((command, data.read()))
        self.initial.storbinary.side_effect = capture
        self.fresh.storbinary.side_effect = capture
        self.initial.retrbinary.side_effect = TimeoutError('readback timeout')
        self.fresh.retrbinary.side_effect = lambda command, sink: sink(b'new')
        self.writer.stage(self.temp, b'new')
        self.assertEqual(sent, [('STOR ' + self.temp, b'new')] * 2)
        self.initial.close.assert_called_once()
        self.fresh.rename.assert_not_called()

    def test_digest_mismatch_aborts_without_retry(self):
        self.initial.retrbinary.side_effect = lambda command, sink: sink(b'wrong')
        with self.assertRaisesRegex(ValueError, 'verification failed'):
            self.writer.stage(self.temp, b'new')
        self.connect.assert_called_once()
        self.initial.rename.assert_not_called()

    def test_direct_writes_are_refused(self):
        with self.assertRaisesRegex(ValueError, 'direct write'):
            self.writer.stage(self.target, b'new')
        self.initial.storbinary.assert_not_called()

    def check_rename(self, remote, staged):
        import deploy
        from unittest.mock import patch
        self.initial.rename.side_effect = EOFError('lost reply')
        with patch.object(deploy, 'get', side_effect=[remote, staged]):
            self.writer.promote(self.temp, self.target, deploy.digest(b'old'), deploy.digest(b'new'))

    def test_lost_acknowledgment_of_successful_rename(self):
        self.check_rename(b'new', None)
        self.fresh.rename.assert_not_called()

    def test_rename_retried_if_both_files_are_intact(self):
        self.check_rename(b'old', b'new')
        self.fresh.rename.assert_called_once_with(self.temp, self.target)

    def test_concurrent_edit_after_disconnect_is_protected(self):
        with self.assertRaisesRegex(ValueError, 'Ambiguous remote rename'):
            self.check_rename(b'someone else changed the file', b'new')
        self.fresh.rename.assert_not_called()

    def test_changed_staged_file_after_disconnect_is_refused(self):
        with self.assertRaisesRegex(ValueError, 'Ambiguous remote rename'):
            self.check_rename(b'old', b'wrong content')
        self.fresh.rename.assert_not_called()

    def test_post_switch_verification_reconnects_and_requires_a_real_file(self):
        import deploy
        from unittest.mock import patch
        with patch.object(deploy, 'get', side_effect=[TimeoutError(), b'new']) as reader:
            self.assertEqual(self.writer.get(self.target, optional=False), b'new')
            reader.assert_called_with(self.fresh, self.target, optional=False)


class PropagationTests(unittest.TestCase):
    def check_responses(self, pages):
        import deploy
        from unittest.mock import Mock, patch
        ping = Mock()
        with patch.object(deploy, 'fetch_public', side_effect=pages) as read, patch.object(deploy.time, 'sleep'):
            deploy.verify_public('https://example.org/?deploy=a', 'index.html',
                                 deploy.digest(b'new'), deploy.digest(b'old'), ping)
        self.assertEqual(read.call_count, len(pages))
        self.assertEqual(ping.call_count, len(pages) - 1)

    def test_prior_release_can_propagate(self):
        self.check_responses([b'old', b'old', b'new'])

    def test_persistent_old_release_still_fails(self):
        from deploy import PROPAGATION_WAITS
        self.assertLessEqual(sum(PROPAGATION_WAITS), 900)
        with self.assertRaisesRegex(ValueError, 'verification failed'):
            self.check_responses([b'old'] * (len(PROPAGATION_WAITS) + 1))

    def test_slow_propagation(self):
        self.check_responses([b'old'] * 15 + [b'new'])

    def test_unknown_content_fails_immediately(self):
        with self.assertRaisesRegex(ValueError, 'verification failed'):
            self.check_responses([b'other', b'new'])


class ParallelStaging(unittest.TestCase):
    """Uploads may overlap; the switch must still wait for all of them."""
    def setUp(self):
        from unittest.mock import Mock
        self.writer = Mock(name='main')
        self.names = [f'page-{i}.html' for i in range(40)]

    def run_staging(self, stage_one, helpers):
        import deploy
        from unittest.mock import patch
        with patch.object(deploy, 'Writer', side_effect=helpers) as opened, patch('builtins.print'):
            deploy.stage_all(self.writer, self.names, stage_one)
        return opened

    def test_every_file_is_staged_once_over_three_sessions(self):
        from unittest.mock import Mock
        import threading
        helpers, staged, used = [Mock(), Mock()], [], []
        together = threading.Barrier(3, timeout=5)
        def stage_one(session, name):
            if session not in used:
                used.append(session)
                together.wait()  # passes only if three sessions really work at once
            staged.append(name)
        self.run_staging(stage_one, helpers)
        self.assertEqual(sorted(staged), sorted(self.names))
        for helper in helpers: helper.quit.assert_called_once()
        self.writer.quit.assert_not_called()

    def test_one_failure_stops_the_rest_and_is_raised(self):
        from unittest.mock import Mock
        import time
        helpers, staged = [Mock(), Mock()], []
        def stage_one(session, name):
            if name == 'page-3.html': raise ValueError('Upload verification failed')
            time.sleep(.01); staged.append(name)
        with self.assertRaisesRegex(ValueError, 'Upload verification failed'):
            self.run_staging(stage_one, helpers)
        self.assertLess(len(staged), 10)
        for helper in helpers: helper.quit.assert_called_once()

    def test_refused_extra_sessions_leave_the_work_to_the_main_one(self):
        from ftplib import error_perm
        staged = []
        self.run_staging(lambda session, name: staged.append((session, name)),
                         [error_perm('530 too many connections'), TimeoutError()])
        self.assertEqual(staged, [(self.writer, name) for name in self.names])

    def test_bad_certificate_on_an_extra_session_aborts(self):
        import ssl
        import time
        with self.assertRaises(ssl.SSLCertVerificationError):
            self.run_staging(lambda session, name: time.sleep(.001), [ssl.SSLCertVerificationError()] * 2)

    def test_a_single_file_opens_no_extra_session(self):
        self.names = ['index.html']
        self.assertEqual(self.run_staging(lambda session, name: None, []).call_count, 0)
