import copy
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import watch_pr as watcher


PR = {"state": "OPEN", "headRefOid": "h1", "baseRefOid": "b1",
      "headRefName": "feature", "baseRefName": "main"}


class WatchTests(unittest.TestCase):
    def test_all_feedback_pages_and_unrecognized_author_survive(self):
        connection = lambda nodes, more: {"data": {"repository": {"pullRequest": {
            "reviewThreads": {"nodes": nodes, "pageInfo": {"hasNextPage": more}}
        }}}}
        replies = [PR, [[{"id": 1}], [{"id": 2}]], [[]],
                   [[{"id": 3, "user": {"login": "copilot-pull-request-reviewer"}}]],
                   [[{"content": "eyes", "user": {"login": "reviewer-a"}}]],
                   [connection([{"id": "t1"}], True), connection([{"id": "t2"}], False)], PR]
        with patch.object(watcher, "gh", side_effect=replies):
            result = watcher.snapshot("github.com", "owner/repo", 1)
        self.assertEqual(len(result["feedback"]["comments"]), 2)
        self.assertEqual(result["feedback"]["reviews"][0]["id"], 3)
        self.assertEqual(result["eyes_reactions"], ["reviewer-a"])
        self.assertEqual(len(result["threads"]), 2)

    def test_pending_review_and_its_comments_are_left_out(self):
        pages = [{"data": {"repository": {"pullRequest": {"reviewThreads": {
            "nodes": [], "pageInfo": {"hasNextPage": False}}}}}}]
        inline = [[{"id": 10, "pull_request_review_id": 7}, {"id": 11, "pull_request_review_id": 8}]]
        reviews = [[{"id": 7, "state": "PENDING"}, {"id": 8, "state": "COMMENTED"}]]
        with patch.object(watcher, "gh", side_effect=[PR, [[]], inline, reviews, [[]], pages, PR]):
            result = watcher.snapshot("github.com", "owner/repo", 1)
        self.assertEqual([r["id"] for r in result["feedback"]["reviews"]], [8])
        self.assertEqual([c["id"] for c in result["feedback"]["inline_comments"]], [11])

    def test_head_race_rejected(self):
        later = dict(PR, headRefOid="h2")
        pages = [{"data": {"repository": {"pullRequest": {"reviewThreads": {
            "nodes": [], "pageInfo": {"hasNextPage": False}}}}}}]
        with patch.object(watcher, "gh", side_effect=[PR, [[]], [[]], [[]], [[]], pages, later]):
            with self.assertRaisesRegex(RuntimeError, "moved"):
                watcher.snapshot("github.com", "owner/repo", 1)

    def test_failed_check_is_held_while_its_rerun_is_in_progress(self):
        rollup = [
            {"workflowName": "CI", "name": "test", "status": "COMPLETED", "conclusion": "FAILURE"},
            {"workflowName": "CI", "name": "test", "status": "IN_PROGRESS", "conclusion": None},
            {"workflowName": "CI", "name": "lint", "status": "COMPLETED", "conclusion": "FAILURE"},
        ]
        summary = watcher.summarize_checks(rollup)
        self.assertEqual(summary["in_progress"], ["test"])
        self.assertEqual(summary["held_failures"], ["test"])
        self.assertEqual(summary["actionable_failures"], ["lint"])

    def test_edit_same_id_wakes_and_closure_is_not_merge(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "state.json"
            value = {"pr": PR, "feedback": [{"id": 1, "body": "first"}]}
            with patch.object(watcher, "snapshot", return_value=value):
                watcher.watch("github.com", "o/r", 1, path, 1, 1, True)
                unchanged = watcher.watch("github.com", "o/r", 1, path, 1, 1, True)
            self.assertEqual(unchanged["reason"], "unchanged")
            changed = copy.deepcopy(value)
            changed["feedback"][0]["body"] = "edited"
            with patch.object(watcher, "snapshot", return_value=changed):
                self.assertEqual(watcher.watch("github.com", "o/r", 1, path, 1, 1)["reason"], "changed")
            changed["pr"]["state"] = "CLOSED"
            with patch.object(watcher, "snapshot", return_value=changed):
                result = watcher.watch("github.com", "o/r", 1, path, 1, 1)
            self.assertEqual(result["reason"], "terminal")
            self.assertEqual(result["snapshot"]["pr"]["state"], "CLOSED")

    def test_failed_fetch_preserves_observation_and_target_is_guarded(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "state.json"
            original = {"target": "github.com/o/r/1", "digest": "old"}
            watcher.save(path, original)
            with patch.object(watcher, "snapshot", side_effect=RuntimeError("rate limit")):
                with self.assertRaises(RuntimeError):
                    watcher.watch("github.com", "o/r", 1, path, 1, 1)
            self.assertEqual(json.loads(path.read_text()), original)
            with self.assertRaisesRegex(RuntimeError, "another PR"):
                watcher.watch("github.com", "o/r", 2, path, 1, 1)

    def test_quiet_watch_waits_then_returns_periodic_snapshot(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "state.json"
            value = {"pr": PR}
            watcher.save(path, {"target": "github.com/o/r/1", "digest": watcher.digest(value)})
            with patch.object(watcher, "snapshot", return_value=value), \
                    patch.object(watcher.time, "monotonic", side_effect=[0, 0, 0, 2]), \
                    patch.object(watcher.time, "sleep") as sleep:
                result = watcher.watch("github.com", "o/r", 1, path, 1, 1)
            sleep.assert_called_once_with(1)
            self.assertEqual(result["reason"], "unchanged")

    def test_missing_required_checks_reported_until_registered(self):
        rollup = [
            {"workflowName": "CI", "name": "lint", "status": "COMPLETED", "conclusion": "SUCCESS"},
        ]
        summary = watcher.summarize_checks(rollup, required=["lint", "build", "unit-tests"])
        self.assertEqual(summary["missing_required"], ["build", "unit-tests"])
        self.assertEqual(summary["actionable_failures"], [])

    def test_fetch_required_checks_combines_rulesets_and_protection(self):
        rules = [{"type": "required_status_checks",
                  "parameters": {"required_status_checks": [{"context": "build"}]}}]
        prot = {"contexts": ["lint"], "checks": [{"context": "build"}, {"context": "test"}]}
        with patch.object(watcher, "gh", side_effect=[rules, prot]) as mock_gh:
            self.assertEqual(watcher.fetch_required_checks("github.com", "o/r", "release/2.0"),
                             ["build", "lint", "test"])
        self.assertIn("repos/o/r/rules/branches/release%2F2.0", mock_gh.call_args_list[0].args)
        self.assertIn("repos/o/r/branches/release%2F2.0/protection/required_status_checks",
                      mock_gh.call_args_list[1].args)

    def test_fetch_base_overlap_intersects_pr_and_base_files(self):
        pr_files = [[{"filename": "a.py"}, {"filename": "b.py"}]]
        compare = {"files": [{"filename": "b.py"}, {"filename": "c.py"}]}
        with patch.object(watcher, "gh", side_effect=[pr_files, compare]):
            self.assertEqual(watcher.fetch_base_overlap("github.com", "o/r", 1, "b1", "b2"), ["b.py"])

    def test_gh_retries_transient_errors_and_fails_fast_on_permanent(self):
        transient = watcher.subprocess.CompletedProcess(["gh"], 1, "", "HTTP 502 Bad Gateway")
        ok = watcher.subprocess.CompletedProcess(["gh"], 0, '{"ok": true}', "")
        with patch.object(watcher.subprocess, "run", side_effect=[transient, ok]), \
                patch.object(watcher.time, "sleep") as sleep:
            self.assertEqual(watcher.gh("api", "test"), {"ok": True})
        sleep.assert_called_once_with(watcher.GH_BASE_DELAY)

        perm = watcher.subprocess.CompletedProcess(["gh"], 1, "", "HTTP 404 Not Found")
        with patch.object(watcher.subprocess, "run", return_value=perm), \
                patch.object(watcher.time, "sleep") as sleep:
            with self.assertRaisesRegex(RuntimeError, "404"):
                watcher.gh("api", "missing")
        sleep.assert_not_called()

    def test_check_gates_enriches_required_and_base_overlap(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "state.json"
            first = {"pr": dict(PR, baseRefOid="b1", statusCheckRollup=[]), "checks": {}}
            watcher.save(path, {"target": "github.com/o/r/1", "digest": "old", "snapshot": first})
            second = {"pr": dict(PR, baseRefOid="b2", statusCheckRollup=[]), "checks": {}}
            with patch.object(watcher, "snapshot", return_value=second), \
                    patch.object(watcher, "fetch_required_checks", return_value=["ci/test"]), \
                    patch.object(watcher, "fetch_base_overlap", return_value=["src/app.ts"]):
                result = watcher.watch("github.com", "o/r", 1, path, 1, 1, once=True, check_gates=True)
            self.assertEqual(result["snapshot"]["checks"]["missing_required"], ["ci/test"])
            self.assertEqual(result["snapshot"]["base_overlap"], ["src/app.ts"])


if __name__ == "__main__":
    unittest.main()
