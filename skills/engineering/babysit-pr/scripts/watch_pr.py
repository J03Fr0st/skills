"""Read-only GitHub PR change detector. No third-party Python dependencies."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time
from urllib.parse import quote


FIELDS = (
    "url,number,state,mergedAt,isDraft,headRefName,headRefOid,baseRefName,"
    "baseRefOid,mergeable,mergeStateStatus,reviewDecision,statusCheckRollup,"
    "autoMergeRequest"
)
THREADS = """
query($owner:String!,$name:String!,$number:Int!,$endCursor:String) {
  repository(owner:$owner,name:$name) {
    pullRequest(number:$number) {
      reviewThreads(first:100,after:$endCursor) {
        nodes { id isResolved isOutdated
          comments(first:1) { nodes { databaseId } }
        }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
}
"""


TRANSIENT_RE = re.compile(
    r"HTTP (5\d\d|429)|rate limit|timed? ?out|connection (reset|refused)|EOF|"
    r"temporar|could not resolve host|TLS handshake|Something went wrong",
    re.IGNORECASE,
)
GH_MAX_ATTEMPTS = 4
GH_BASE_DELAY = 2


def gh(*args, max_attempts=GH_MAX_ATTEMPTS):
    delay = GH_BASE_DELAY
    for attempt in range(max_attempts):
        result = subprocess.run(
            ["gh", *args], capture_output=True, text=True, encoding="utf-8",
            timeout=90, check=False,
        )
        if result.returncode == 0:
            return json.loads(result.stdout)
        stderr = result.stderr.strip() or "GitHub CLI request failed"
        if not TRANSIENT_RE.search(stderr) or attempt == max_attempts - 1:
            raise RuntimeError(stderr)
        time.sleep(delay)
        delay *= 2
    raise AssertionError("unreachable")


def fetch_required_checks(host, repo, base):
    """Best-effort required check names from branch rulesets and classic protection."""
    names = set()
    encoded_base = quote(base, safe="")
    rules_path = f"repos/{repo}/rules/branches/{encoded_base}"
    try:
        rules = gh("api", "--hostname", host, "--method", "GET", rules_path)
        if isinstance(rules, list):
            for rule in rules:
                if rule.get("type") == "required_status_checks":
                    for item in (rule.get("parameters") or {}).get("required_status_checks") or []:
                        if item.get("context"):
                            names.add(item["context"])
    except RuntimeError:
        pass
    prot_path = f"repos/{repo}/branches/{encoded_base}/protection/required_status_checks"
    try:
        prot = gh("api", "--hostname", host, "--method", "GET", prot_path)
        if isinstance(prot, dict):
            for ctx in prot.get("contexts") or []:
                if ctx:
                    names.add(ctx)
            for item in prot.get("checks") or []:
                if item.get("context"):
                    names.add(item["context"])
    except RuntimeError:
        pass
    return sorted(names)


def fetch_base_overlap(host, repo, number, old_base, new_base):
    """Return sorted PR files also modified between old_base and new_base."""
    if not old_base or not new_base or old_base == new_base:
        return []
    try:
        pr_pages = gh(
            "api", "--hostname", host, "--method", "GET",
            f"repos/{repo}/pulls/{number}/files?per_page=100",
            "--paginate", "--slurp",
        )
        pr_files = {
            item["filename"]
            for page in pr_pages if isinstance(page, list)
            for item in page if item.get("filename")
        }
        compare = gh(
            "api", "--hostname", host, "--method", "GET",
            f"repos/{repo}/compare/{old_base}...{new_base}",
        )
        moved = {
            item["filename"]
            for item in (compare.get("files") or [])
            if item.get("filename")
        }
        return sorted(pr_files.intersection(moved))
    except RuntimeError:
        return []


FAILING_CONCLUSIONS = {"FAILURE", "TIMED_OUT", "STARTUP_FAILURE", "ACTION_REQUIRED", "CANCELLED"}
FAILING_STATES = {"FAILURE", "ERROR"}
PENDING_STATES = {"PENDING", "EXPECTED"}


def _check_key(item):
    if "context" in item:
        return ("status", item.get("context") or "")
    return ("check", item.get("workflowName") or "", item.get("name") or "")


def summarize_checks(rollup, required=None):
    items = rollup or []
    in_progress_keys = set()
    seen_names = set()
    for item in items:
        name = item.get("name") or item.get("context") or ""
        if name:
            seen_names.add(name)
        status = (item.get("status") or "").upper()
        state = (item.get("state") or "").upper()
        if (status and status != "COMPLETED") or state in PENDING_STATES:
            in_progress_keys.add(_check_key(item))

    in_progress = []
    held_failures = []
    actionable_failures = []
    for item in items:
        key = _check_key(item)
        status = (item.get("status") or "").upper()
        state = (item.get("state") or "").upper()
        conclusion = (item.get("conclusion") or "").upper()
        name = item.get("name") or item.get("context") or ""
        if (status and status != "COMPLETED") or state in PENDING_STATES:
            in_progress.append(name)
        elif conclusion in FAILING_CONCLUSIONS or state in FAILING_STATES:
            if key in in_progress_keys:
                held_failures.append(name)
            else:
                actionable_failures.append(name)
    missing_required = sorted(name for name in (required or []) if name not in seen_names)
    return {
        "in_progress": in_progress,
        "held_failures": held_failures,
        "actionable_failures": actionable_failures,
        "missing_required": missing_required,
    }


def summarize_eyes_reactions(reactions):
    logins = []
    for item in reactions or []:
        if item.get("content") == "eyes":
            login = (item.get("user") or {}).get("login")
            if login and login not in logins:
                logins.append(login)
    return logins


def snapshot(host, repo, number):
    target = f"{host}/{repo}"

    def view():
        return gh("pr", "view", str(number), "--repo", target, "--json", FIELDS)

    before = view()
    if before["state"] in ("MERGED", "CLOSED"):
        return {"pr": before}
    feedback = {}
    for kind, endpoint in (
        ("comments", f"issues/{number}/comments"),
        ("inline_comments", f"pulls/{number}/comments"),
        ("reviews", f"pulls/{number}/reviews"),
        ("reactions", f"issues/{number}/reactions"),
    ):
        pages = gh("api", "--hostname", host, "--method", "GET",
                   f"repos/{repo}/{endpoint}?per_page=100", "--paginate", "--slurp")
        if not isinstance(pages, list) or any(not isinstance(p, list) for p in pages):
            raise RuntimeError(f"Unexpected {kind} pagination response")
        feedback[kind] = [item for page in pages for item in page]
    pending = {r.get("id") for r in feedback["reviews"] if r.get("state") == "PENDING"}
    feedback["reviews"] = [r for r in feedback["reviews"] if r.get("id") not in pending]
    feedback["inline_comments"] = [c for c in feedback["inline_comments"]
                                   if c.get("pull_request_review_id") not in pending]
    owner, name = repo.split("/")
    pages = gh("api", "graphql", "--hostname", host, "--paginate", "--slurp",
               "-f", f"query={THREADS}", "-f", f"owner={owner}",
               "-f", f"name={name}", "-F", f"number={number}")
    threads = []
    for page in pages:
        if page.get("errors"):
            raise RuntimeError("GraphQL returned incomplete thread data")
        connection = page["data"]["repository"]["pullRequest"]["reviewThreads"]
        threads.extend(connection["nodes"])
    if not pages or connection["pageInfo"]["hasNextPage"]:
        raise RuntimeError("Thread pagination incomplete")
    after = view()
    for key in ("headRefOid", "baseRefOid", "headRefName", "baseRefName"):
        if before[key] != after[key]:
            raise RuntimeError("PR head/base moved during collection; take a fresh snapshot")
    return {
        "pr": after,
        "feedback": feedback,
        "threads": threads,
        "checks": summarize_checks(after.get("statusCheckRollup")),
        "eyes_reactions": summarize_eyes_reactions(feedback["reactions"]),
    }


def digest(value):
    raw = json.dumps(value, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(raw).hexdigest()


def save(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    descriptor, temporary = tempfile.mkstemp(dir=path.parent, prefix=".observation-")
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8") as stream:
            json.dump(value, stream, ensure_ascii=False, indent=2)
            stream.write("\n")
        os.replace(temporary, path)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)


def watch(host, repo, number, path, interval, timeout, once=False, check_gates=False):
    target = f"{host}/{repo}/{number}"
    previous = None
    if path.exists():
        previous = json.loads(path.read_text(encoding="utf-8"))
        if previous.get("target") != target:
            raise RuntimeError("Observation file belongs to another PR; use a separate path")
    prev_base = ((previous or {}).get("snapshot") or {}).get("pr", {}).get("baseRefOid")
    required_cache = {}
    deadline = time.monotonic() + timeout
    while True:
        current = snapshot(host, repo, number)
        if check_gates and current["pr"]["state"] == "OPEN":
            base_ref = current["pr"].get("baseRefName")
            if base_ref and base_ref not in required_cache:
                required_cache[base_ref] = fetch_required_checks(host, repo, base_ref)
            req = required_cache.get(base_ref, [])
            current["required_checks"] = req
            current["checks"] = summarize_checks(current["pr"].get("statusCheckRollup"), required=req)
            new_base = current["pr"].get("baseRefOid")
            if prev_base and new_base and prev_base != new_base:
                current["base_overlap"] = fetch_base_overlap(host, repo, number, prev_base, new_base)
            else:
                current["base_overlap"] = []
        fingerprint = digest(current)
        terminal = current["pr"]["state"] in ("MERGED", "CLOSED")
        changed = previous is None or previous.get("digest") != fingerprint
        if terminal or changed or once or time.monotonic() >= deadline:
            reason = "terminal" if terminal else "changed" if changed else "unchanged"
            result = {"target": target, "reason": reason, "digest": fingerprint,
                      "observed_at": time.time(), "snapshot": current}
            save(path, result)
            return result
        time.sleep(min(interval, max(0, deadline - time.monotonic())))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="github.com")
    parser.add_argument("--repo", required=True, help="Base repository: owner/name")
    parser.add_argument("--pr", type=int, required=True)
    parser.add_argument("--state", type=Path, required=True, help="Private observation JSON path")
    parser.add_argument("--interval", type=float, default=30, help="Seconds between reads")
    parser.add_argument("--timeout", type=float, default=300, help="Seconds before periodic wake")
    parser.add_argument("--once", action="store_true")
    parser.add_argument("--check-gates", action="store_true",
                        help="Query branch rulesets/protection for missing required checks and detect base-file overlap")
    args = parser.parse_args()
    if (not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9.-]*", args.host)
            or not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", args.repo)
            or args.pr <= 0 or not 1 <= args.interval <= 3600
            or not 1 <= args.timeout <= 3600):
        parser.error("Use a hostname, owner/repo, positive PR, and 1-3600 second intervals")
    try:
        print(json.dumps(watch(args.host, args.repo, args.pr, args.state,
                               args.interval, args.timeout, args.once,
                               check_gates=args.check_gates), ensure_ascii=False))
    except (OSError, ValueError, KeyError, TypeError, RuntimeError, subprocess.TimeoutExpired) as exc:
        print(json.dumps({"error": str(exc), "monitoring": "stopped"}), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
