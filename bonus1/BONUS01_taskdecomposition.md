# BONUS01 — Optimistic UI, Idempotency & Offline Queue

**Source:** Lab 6 Web (1).pdf, slide 36.

**Directory:** `BONUS01/` in the shared repo; this file is placed at `BONUS01/taskdecomposition.md`.

## Prompt to send to Codex (copy unchanged)

Carefully read BONUS01/taskdecomposition.md (if you are inside the BONUS01 directory, read taskdecomposition.md) and then EXCLUSIVELY execute BONUS01 – Optimistic UI, Idempotency & Offline Queue in the exact order of all 12 tasks; write all code entirely from scratch, closely following the slides and acceptance criteria, update checkboxes/results immediately upon completing each task, then create exactly 1 commit per corresponding message (exactly 12 in total), take only exactly 2 real screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other exercises; perform practical testing and report blockers if lacking permissions/keys instead of simulating results, push normally to the correct branch of the repo https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW when safe (do not force/merge), and report the hash, testing, and final evidence.

## Scope and Criteria of the Assignment

Create a completely new social feed demo (React 19, Express 5, MongoDB/Mongoose, Pusher), focusing on races, idempotency, and offline capabilities. No need to redo all of HW1; use text posts with sufficient scope to prove functionality. clientRequestId UUID, unique index, canonical response, IndexedDB queue and Pending Sync; maintain the same ID across retries, avoid storing tokens in the queue.

Security version exception approved by the user (2026-12-24): use exact Mongoose 9.13.6 because latest Mongoose 8.24.15 still has the critical MongoDB driver advisories previously verified by npm audit. Node.js 24.22 satisfies >=20.19. Keep every other criterion unchanged; verify lockfile, audit, strict types, lint, build and relevant tests. No audit fix --force or unrelated upgrades.

## Mandatory Execution Rules (apply to all 12 tasks)

- Single repo: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and the branch before working; do not init other repos, do not create nested Git, do not clone or copy source code from old Labs, old Exercises, or other HW/Bonus assignments. Write all necessary modules for this assignment completely from scratch.
- Only modify the current assignment directory and necessary shared files at the root. Preserve the user's and other assignments' work/commits. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documents. Do not arbitrarily change the remote. If there are uncommitted conflicting changes by the user, stop and ask.
- Each assignment is independent, with proper packages/configs, lockfiles, and running instructions in the root README. Use React 19/createRoot, TS strict (no 'any' to bypass errors), Zod, Express 5/Mongoose 8 when applicable; check package versions and actual APIs before installing. Do not use deprecated/fake APIs; if the version listed in the slides is unavailable or conflicting, document the evidence and request approval for a compatible approach if it changes the grading requirements. Do not disable strict mode, do not skip tests, do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 assignments. Create them if they do not exist; if they do, add/update the specific section by assignment ID without overwriting other sections. The README must include architecture, setup/run/test operations, environment variables (no secret values), actual results, 2 evidence paths, deploy URL when requested by the prompt, and limitations. The audit must only record actual AI errors: date, prompt, incorrect output, cause, fix, and verification commit/test; do not invent errors to meet a quota. If no errors have been encountered, explicitly state that no errors have been recorded, and do not treat this as fake audit evidence.
- Use a shared `AGENTS.md` at the root if requested by the prompt/governance (create if not present; add assignment-specific rules); do not duplicate README/audit in subdirectories. Have a `.env.example` without secrets in individual app configurations if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, URLs. Do not require users to send keys via chat; use local env/secret stores and only ask when configuration is needed. Limit uploads, auth, schemas, and agent approval according to the prompt.
- Each task is a **true unit of work** and corresponds to **exactly one commit**, totaling 12 commits (including docs/test/evidence, excluding history of other tasks). No empty or fake splits; no generated merge commits just to pad the count. Record the starting HEAD; if a task was previously started, check logs and status, continue from the correct uncompleted commit without repeating. Only stage paths/files belonging to the task; review the diff and appropriate tests, immediately update checklist box `[x]` with the actual execution results (command + pass/fail/blocked, do not fill in the hash of the commit itself before committing), then commit with the specified message. After committing, verify the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add a hash. **Do not mark as Done if acceptance criteria are not met.**
- Integration/QA criteria requiring credentials must be confirmed via actual execution. Test fixtures/mocks are permitted for automated unit/E2E if explicitly noted, but do not replace live service demos when required. Stop if credentials are missing or account/deploy actions require the user; do not fabricate live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, check clean build, typecheck, lint, and related tests; for the first task where the pipeline is not yet fully set up, use appropriate testing.
- Only **2 actual screenshot evidence images for this exercise**, saved correctly as `evidence/01.png` and `evidence/02.png` inside the exercise folder. Capture the actual interface/terminal/GitHub state, do not use staged images or modified results. Use a terminal/dashboard that can display multiple checks on a single screenshot without exposing secrets. Do not save additional test artifact screenshots to Git. You can save logs/test reports as text or CI links if needed to prove the remaining criteria.
- Work sequentially task by task; absolutely do not run all 8 exercises at the same time. After task 12, verify the 12 commits specific to the exercise, 2 PNGs, checklist with all 12 items, root README/audit keeping other exercises' content, clean working tree regarding the exercise scope. Report the 12 commit hashes + pass/fail, 2 image paths, live URL if any, and blockers. Do not push when the remote/branch is unconfirmed or has conflicts; if pushing is authorized from the prompt, push the current working branch normally (no force). GitHub Actions prioritize running via real PR/push; do not auto-merge PRs. If CI must be checked before task 12, push the existing commits to the correct safe branch, then verify the final commit after pushing; if it fails, report a blocker instead of adding commits outside the 12 or rewriting history.


## Checklist 12 task / 12 commit

Each task line is a commit; append actual results under the task before committing.

- [x] **BONUS01-01 — Initialize independent demo**
  - Tasks: React 19/TS strict/Zod, Express 5, Mongo config, Pusher config, test scripts, env example.
  - Acceptance / verify: Build/typecheck passes.
  - Commit: `chore(bonus01): 01 bootstrap`
  - Actual result: PASS: Node 24.22 engine compatible; exact user-approved Mongoose 9.13.6 and lockfile, audit 0 vulnerabilities; strict typecheck, lint, production build and real Edge shell/keyboard/mobile browser test 1/1. Dedicated database and Pusher credentials configured in ignored env; Exercise and blocked Mini files unstaged.



- [x] **BONUS01-02 — Post contract and request ID**
  - Tasks: Zod UUID clientRequestId; Mongoose post timestamp/createdAt, unique index clientRequestId (or scoped owner+id with rationale), model schema.
  - Acceptance / verify: Test rejects invalid, index actually exists.
  - Commit: `feat(bonus01): 02 schema`
  - Actual result: PASS: strict typecheck/lint; live Mongo schema test 1/1 verifies actual unique UUID and createdAt indexes, real createdAt/updatedAt timestamps, canonical DTO, duplicate-key rejection and invalid UUID/content/unknown-field guards. Dedicated random test database cleaned; global UUID scope rationale documented for public account-free demo.



- [x] **BONUS01-03 — API idempotent**
  - Tasks: POST to create post; atomic write unique index; catch duplicate key, return canonical cached HTTP 200, validate request content conflict; GET feed.
  - Acceptance / verify: Concurrent requests with same ID -> exactly one row, HTTP 200 replay.
  - Commit: `feat(bonus01): 03 api`
  - Actual result: PASS: strict typecheck/lint; real Mongo API tests 2/2, 40 concurrent same-UUID requests -> one 201, thirty-nine canonical 200, exactly one row; replay identical DTO, content conflict 409, typed no-store feed, safe invalid UUID/extra token/malformed JSON 400 and size 413 without persistence. Temporary database cleaned.



- [x] **BONUS01-04 — Feed and status**
  - Tasks: UI for post input, list stable keys and accessible controls, pending/sent/failed state, load/error.
  - Acceptance / verify: Post list and keyboard work.
  - Commit: `feat(bonus01): 04 ui`
  - Actual result: PASS: strict typecheck/lint, production build, real Edge UI test 1/1 with explicitly controlled API fixtures: typed empty/sent/failure states, input preserved after HTTP error, stable canonical card and untrusted markup rendered as text. No live-service claim for this isolated UI fixture; task03 verified real API.



- [x] **BONUS01-05 — React useOptimistic**
  - Tasks: Generate crypto.randomUUID once upon submit; optimistic card, reconcile server response, avoid stale updater.
  - Acceptance / verify: Test pending -> canonical, success without duplication.
  - Commit: `feat(bonus01): 05 optimistic`
  - Actual result: PASS: strict types/lint/build; immutable reconciliation tests 2/2 include reordered pending/canonical/failure and late replay chronological order; real Edge controlled-response UI tests 2/2 show React useOptimistic temporary card -> one canonical card, UUID generated once, pending submit disabled, input clears only on success and failure remains explicit.



- [x] **BONUS01-06 — Change stream and dedup**
  - Tasks: Pusher event from Mongo Change Streams, Zod event, dedup by _id/clientRequestId/reconcile canonical, cleanup.
  - Acceptance / verify: Two clients, any local+event arrival order results in only 1 card.
  - Commit: `feat(bonus01): 06 pusher`
  - Actual result: PASS: strict typecheck/lint/build; live Mongo Change Streams -> Pusher -> two Edge clients test 1/1. HTTP response deliberately held while both clients render canonical Sent, then released; observer confirms all four actual events including three duplicates, still one DOM card and one DB row; cached retry 200. Isolated database cleaned; socket/listener/iterator cleanup implemented.



- [x] **BONUS01-07 — Rollback and retry**
  - Tasks: Timeout, network dropped, HTTP failures; visible failure/retry, keep ID on resend, do not retry auth validation errors infinitely.
  - Acceptance / verify: Test network/HTTP errors, no ghost pending.
  - Commit: `feat(bonus01): 07 rollback`
  - Actual result: PASS: strict typecheck/lint/build; delivery tests 2/2 cover timeout/network/408/429/5xx transient versus 400/401/403/409 permanent, exact credential-free body and canonical validation. Edge retry test 1/1: failed optimistic card retries the same UUID to one canonical card; permanent 401 has no retry button/loop. Realtime-confirmed cards survive a lost HTTP confirmation.



- [x] **BONUS01-08 — IndexedDB offline queue**
  - Tasks: Persist failed network requests, schema/version, stable ID, pending state restore after reload; do not store secrets.
  - Acceptance / verify: Queue survives reload; malformed records handled safely.
  - Commit: `feat(bonus01): 08 idb`
  - Actual result: PASS: strict types/lint/build; IndexedDB schema/version/reopen/UUID/secret-rejection/malformed-cleanup unit test 1/1; real Edge tests 3/3 for actual browser offline submit -> service-worker reload -> same native IndexedDB entry/Pending Sync, same-ID retry and live Pusher regression. Production app shell caches only public assets, never API; storage errors preserve text and cannot roll back canonical success.



- [x] **BONUS01-09 — Flush reconnect**
  - Tasks: window online listener cleanup, queue processing serialized, exponential bounded retry, remove after success, handle duplicate cached response.
  - Acceptance / verify: Offline -> online auto flush; concurrent triggers do not duplicate.
  - Commit: `feat(bonus01): 09 flush`
  - Actual result: PASS: strict types/lint/build; flusher tests 2/2 verify concurrent promise coalescing, serialized sends, persisted exponential backoff/five-attempt cap and permanent rejection without retry; Edge tests 2/2 include real Mongo offline/reload/reconnect, nine triggers -> one POST, one canonical DOM/DB row, native queue empty. Same UUID retained; cleanup aborts requests/timers/listeners.



- [x] **BONUS01-10 — Test concurrency and idempotency**
  - Tasks: Vitest/API integration race, retry, unique key, Pusher reorder, IndexedDB schema.
  - Acceptance / verify: Tests pass with real DB integration when configured.
  - Commit: `test(bonus01): 10 concurrency-tests`
  - Actual result: PASS: strict typecheck/lint; all 7 Vitest files/14 tests. New real-Mongo regressions cover committed-but-lost response followed by persisted-queue reopen and canonical HTTP200, two independent workers racing one UUID -> 201/200 and one row, all 24 optimistic/HTTP/Pusher/failure permutations, abort preserving durable entry. Native browser/Pusher checks remain separate and real; fake-indexeddb is explicitly unit-only.



- [x] **BONUS01-11 — Playwright offline end-to-end**
  - Tasks: Set offline, submit, reload, reconnect, double-submit, count canonical DOM/DB; typecheck/lint/build, a11y.
  - Acceptance / verify: E2E proves exactly 1 post and queue cleared.
  - Commit: `test(bonus01): 11 e2e`
  - Actual result: PASS full npm run verify: strict types/lint/build, 7 Vitest files/14 tests and 9 Edge E2E; real native offline double-submit/reload/reconnect, two canonical 200 retries, one DOM/DB row, queue cleared, zero unexpected JS errors. Actual axe WCAG AA, keyboard skip-focus and 44px/mobile checks passed. Pure shell empty-read fixture reran 1/1 after full run; original raw log/real JSON reports retained.



- [x] **BONUS01-12 — Evidence and documentation**
  - Tasks: Capture 2 offline/online images, root README/audit/AGENTS, test result.
  - Acceptance / verify: 12 tasks complete, 2 PNGs.
  - Commit: `docs(bonus01): 12 delivery`
  - Actual result: PASS: full verification 14 Vitest/9 Playwright, strict types/lint/build and final audit 0; exactly two genuine offline/online DevTools PNGs captured and visually inspected, actual capture JSON confirms 200/200 retries, four received deltas, one DOM/DB row and empty queue. Shared root docs/governance preserved. Eleven prior prescribed commits verified; this is the twelfth delivery commit. Only owned temporary capture resources cleaned; blocked Mini task11 remains unstaged.



## Two screenshot evidences (no third image added)

- BONUS01/evidence/01.png — Offline browser demo: pending card has Pending Sync, retry/rollback, and clear status.

- BONUS01/evidence/02.png — Back online: only 1 canonical card, double-submit/retry/Pusher duplicate and IndexedDB flush tests pass.

## Completion report

- Number of commits specific to the task: 12; provide a list of 12 hashes + messages.

- Checklist: 12/12 when truly achieved; list blockers if not achieved.

- Testing: exact commands, real results, and CI/deployed URL link if applicable.

- Evidence: exactly the two PNGs mentioned, no secrets exposed.

- README.md and AI_FAILURE_AUDIT.md: update the task section at the root (do not create separate versions).
