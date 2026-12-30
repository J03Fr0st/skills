# Security Surfaces

Choose the sections matching the actual trust boundaries. These questions guide investigation; their presence is not proof of a vulnerability or a requirement to scan unrelated systems.

## Identity and data

- Trace identity, role, tenant, and resource ownership to the sensitive operation. Test a permitted actor and a synthetic actor missing the required permission; authentication alone does not establish resource authorization.
- Follow sensitive data through logs, errors, exports, caches, background jobs, and deletion/retention behavior. Keep evidence redacted. Distinguish a technical privacy exposure from a legal compliance conclusion.
- Check whether parser boundaries, encoding, query construction, redirects, and outbound destinations preserve the intended input contract. Locate the actual interpreter or sink and the control before it.
- For SSRF defenses, treat pre-fetch DNS `lookup()` checks alone as incomplete (vulnerable to DNS-rebinding TOCTOU) unless the transport connects only to validated IPs, preserves `Host`/SNI/certificate verification, disables redirects, and enforces the same policy on retries and fallback connections.
- For file uploads and webhooks, verify file magic bytes from actual stored bytes (failing closed rather than trusting MIME fallbacks), bound decoded pixel dimensions and re-encode images that will be served back, serve them with `X-Content-Type-Options: nosniff`, and key webhook replay deduplication on an identifier inside the signed payload backed by a unique index.
- Check which fields a write accepts. Passing a request body straight to an ORM update lets a caller set `role`, `tenantId`, or a price; require an explicit allowlist of updatable fields. Row-level security limits rows, not columns, so it does not close this gap.
- For CSRF defenses built on Fetch Metadata, `Sec-Fetch-Site: same-site` admits every sibling subdomain. Accept it only when all of them are trusted.
- For web perimeters (passive leads only — never substitutes for application-layer auth/IDOR/injection review): verify `script-src 'unsafe-eval'` independently of nonces or hashes (which do not disable `eval()`), treat `HSTS` `includeSubDomains`/`preload` as conditional rather than universal defaults, and run live cache-poisoning probes (such as `X-Forwarded-Host`) only after proving query-key cache isolation (`HIT` then `MISS` on distinct cache-busters), aborting to staging if unproven.

## Execution and supply chain

- Identify the authoritative dependency boundary, resolved version, lockfile, install/build hooks, and CI behavior. Separate known advisory matching from trust in package execution. Inspect scripts before executing unfamiliar packages; keep audit remediation separate from review. Prefer pinned package-manager installs over pipe-to-shell (`curl | sh`) installers in CI.
- Trace who controls filenames, paths, command arguments, tool responses, and model output. Check canonical path containment (resolve both the target and the allowed root with `realpath`, and compare with a trailing separator so `/data-old` does not match `/data`), symlinks, argument handling, and effective execution privileges where these can reach a sensitive operation. When inspecting untrusted repositories locally, neutralize repo hooks and CWD shadowing (`git -c core.fsmonitor= -c core.hooksPath=/dev/null -c core.attributesFile=/dev/null`, `python3 -I`). For untrusted archives and headless document rendering, avoid symlink-restoring extraction (`zipfile` + `zip -y` over `unzip`) and strip non-`http(s)`/`mailto` external `.rels` targets before headless office conversion.
- For agents and external content, trace whether untrusted text can select tools, recipients, files, or permissions. Evaluate controls at the application or tool boundary; an instruction asking the model to ignore malicious text is not an access-control mechanism, and source-text regex allowlists do not converge adversarially for lifting security refusals.
- For policy-gated hooks and tools, distinguish an unset default (which may warn) from an explicitly configured policy file path that is missing (which must deny fail-closed so a typo cannot silently disable a gate).
- For secrets, inspect how values are sourced, scoped, rotated, and exposed. Record the affected `file:line` location or secret type without printing raw source lines or secret values into terminals or agent logs. A scanner that is missing or crashed is reported as `NOT RUN`, never as zero matches.
- For fuzzing-campaign crashes or sanitizer failures, confirm input reachability across a real trust boundary, deduplicate by root cause, and separate exploitable memory/parser failures from benign crashes on trusted internal fixtures.

## State and availability

- Follow retries, duplicate deliveries, concurrency, authorization changes, and partial failure through state transitions. Check atomicity and idempotency where duplicate effects or stale permissions cause harm.
- Check whether rate limits and quotas apply across the actual worker or instance topology. A process-local counter cannot establish a shared system limit. Behind a proxy, check how the client address is derived: trusting every forwarded header (Express `trust proxy: true`) lets a caller choose its own rate-limit key, so trust only the known hop count or proxy addresses.
- Bound attacker-controlled input sizes, expensive operations, retries, fan-out, and execution time at the responsible boundary. Validate the proposed abuse path safely before assigning impact.
- For destructive operations, inspect target selection and recovery constraints. Verify containment and rollback assumptions with a faithful local fixture or dry run rather than a live destructive probe.
