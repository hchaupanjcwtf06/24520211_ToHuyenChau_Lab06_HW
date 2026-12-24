# BONUS02 — Dual-Database Polyglot Bridge

**Source:** Lab 6 Web (1).pdf, slide 37.

**Directory:** `BONUS02/` in the shared repo; place this file at `BONUS02/taskdecomposition.md`.

## Prompt to send to Codex (copy unchanged)

Carefully read BONUS02/taskdecomposition.md (if currently inside the BONUS02 folder, read taskdecomposition.md) and then perform ONLY the BONUS02 – Dual-Database Polyglot Bridge task following all 12 tasks in order; write all code completely from scratch, adhering to the slides and acceptance criteria, update checkboxes/results immediately upon completing each task, then create exactly 1 commit per corresponding message (total of exactly 12), take only exactly 2 real screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other exercises; perform actual testing and report a blocker if permissions/keys are missing instead of mocking results, push normally to the correct branch of the repo https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW when safe (no force/merge), report the commit hash, test results, and final evidence.

## Scope and criteria of the assignment

Create an independent data platform demo: PostgreSQL + Prisma for users/roles/user_roles and an immutable append-only moderation audit; MongoDB/Mongoose for posts/reels/streaks, indexing createdAt and clientRequestId, Change Streams fullDocument via Pusher. Redis rate limit/quota is optional; to fulfill the tasks, you can implement it if feasible, otherwise clearly keep it optional and use task 10 for rate limiting/hardening without claiming Redis has been implemented. Use synthetic seed data, avoid personal data.

## Mandatory execution rules (applies to all 12 tasks)

- Single repo: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and the branch before working; do not init other repos, do not create nested Git, do not clone or copy source code from old Labs, old Exercises, or other HW/Bonus assignments. Write all necessary modules for this assignment completely from scratch.
- Only modify the current assignment directory and necessary shared files at the root. Preserve the user's and other assignments' work/commits. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documents. Do not arbitrarily change the remote. If there are uncommitted conflicting changes from the user, stop and ask.
- Each assignment is independent, with appropriate packages/configs, lockfiles, and running instructions in the root README. Use React 19/createRoot, strict TS (no 'any' to bypass errors), Zod, Express 5/Mongoose 8 when applicable; check package versions and actual APIs before installing. Do not use deprecated/mock APIs; if versions listed in slides are unavailable or conflict, document the evidence and request approval for a compatible approach if grading requirements change. Do not disable strict mode, do not skip tests, do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 assignments. Create if not present, or if present, add/update a dedicated section by assignment ID without overwriting other sections. The README must include the architecture, setup/run/test operations, environment variables (no secret values), actual results, paths to 2 pieces of evidence, deploy URL when requested by the prompt, and limitations. The audit must only record actual AI errors: date, prompt, incorrect output, cause, fix, and verifying commit/test; do not fabricate errors to meet a quota. If no errors have been encountered, state clearly that no errors have been recorded, and do not treat this as fake audit evidence.
- Use a common `AGENTS.md` at the root if required by the prompt/governance (create if not present; add assignment-specific rules); do not duplicate README/audit in subdirectories. Have a `.env.example` free of secrets in each app's configuration if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, or URLs. Do not ask users to send keys via chat; use local env/secret stores and only ask when configuration actions are needed. Limit upload, auth, schema, and agent approval as required by the prompt.
- Each task is a **real unit of work** and corresponds to **exactly one commit**, totaling 12 commits (including docs/test/evidence, excluding history of other tasks). No empty or artificial commits; no generated merge commits just to reach the count. Record the starting HEAD; if a task was previously worked on, check the log and status, resume from the exact unfinished commit, without repeating. Only stage paths/files belonging to the task; check appropriate diff and tests, immediately update the checklist cell `[x]` along with the actual run results (command + pass/fail/blocked, do not fill in the hash of that very commit before committing), then commit with the specified message. After committing, check the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add a hash. **Do not mark as Done if acceptance criteria are not met.**
- Integration/QA criteria requiring credentials must be confirmed via actual execution. Test fixtures/mocks are permitted for automated unit/E2E tests if clearly documented, but do not replace live service demos when required. Stop if credentials are missing or account/deploy actions require the user; do not fabricate live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, check clean build, typecheck, lint, and related tests; for the first task where the pipeline is not yet fully available, use appropriate testing.
- Only **2 actual screenshot evidence images for this assignment**, saved correctly as `evidence/01.png` and `evidence/02.png` inside the assignment folder. Capture the actual interface/terminal/GitHub state, do not use staged images or modified results. Use a terminal/dashboard that can display multiple checks on a single screenshot, without exposing secrets. Do not save additional test artifact screenshots to Git. Text-based logs/test reports or CI links can be saved if needed to prove the remaining criteria.
- Work sequentially task by task; absolutely do not run all 8 assignments at the same time. After task 12, verify 12 commits specific to the assignment, 2 PNGs, checklist with all 12 completed, root README/audit keeping other assignments' content, working tree clean regarding the assignment scope. Report back the 12 commit hashes + pass/fail, 2 image paths, live URL if any, blockers. Do not push when remote/branch is unconfirmed or has conflicts; if pushing is authorized from the prompt, push the current working branch normally (do not force). GitHub Actions prioritize running via actual PR/push; do not auto-merge PRs. If CI must be checked before task 12, push existing commits to the correct safe branch, then verify the final commit after pushing; if it fails, report a blocker instead of adding commits outside the 12 or altering history.


## Checklist 12 task / 12 commit

Each task line is a commit; append the actual results under the task before committing.

- [x] **BONUS02-01 — Initialize polyglot service**
  - Tasks: TS strict, Express 5, Prisma, Mongoose, Pusher, docker/dev config or real services, env example; scripts.
  - Acceptance / verify: Typecheck, two separate connections clean teardown.
  - Commit: `chore(bonus02): 01 bootstrap`
  - Actual result: PASS npm run typecheck, lint, test (1 configuration test), build and check:connections. Real dedicated PostgreSQL 18.6 on loopback:55432 and Mongo replica pulseLocal connected independently and closed cleanly. Prisma 7.10.1/config, Express 5, strict TS, Zod and Pusher installed; Actions uses postgres:18.6 service container plus an isolated Mongo replica. Mongoose 8.24.15 follows the required major; release remains BLOCKED by two critical driver advisories despite 6.22.0 override, pending user approval for 9.13.6 (not deployed). Shared root Mini CI launcher correction retains all checks and actual Lighthouse threshold; its remote result is pending, never claimed successful here.



- [x] **BONUS02-02 — PostgreSQL users/roles/RBAC**
  - Task: Prisma normalized user, role, user_roles join composite unique keys, FK constraints, indexed FKs, migrations.
  - Acceptance / verify: Real DB migration, invalid FK/repeated relation reject.
  - Commit: `feat(bonus02): 02 pg-schema`
  - Actual result: PASS prisma generate, migrate deploy, typecheck, lint and real PostgreSQL integration test: nonexistent FK rejects P2003, repeated membership rejects P2002, both FK indexes verified. UUID rows created only by this test were removed transactionally. Initial PowerShell BOM caused P3018 before DDL; removed BOM, marked only that failed own migration rolled back and redeployed successfully; no reset or old data changes.



- [x] **BONUS02-03 — Authorization layer**
  - Task: Seed test roles, auth boundary, server-enforced role lookup, deny least privilege; no trusting client role, tests allow/deny.
  - Acceptance / verify: Protected route 401/403 correct, allowed role permitted.
  - Commit: `feat(bonus02): 03 rbac`
  - Actual result: PASS strict types/lint and2 real-PostgreSQL RBAC integration tests: missing/invalid identity401, client X-Role ignored403, author allowed200, author admin403, moderator allowed200, immediate database-role revocation403. Firebase Admin verifies/revocation-checks actual tokens in production; deterministic test verifier injection is server-side only, no HTTP bypass. Trusted CLI seed restricted to dedicated database/fictional Bonus02 UIDs; local credentials reused without exposing values. Supertest7.2.0 had a missing should module; updated only that test package to7.3.2 and reran successfully.



- [x] **BONUS02-04 — Append-only moderation ledger**
  - Task: Table target_id, action_timestamp composite index, actor/action; parameterized SQL/Prisma; enforce DB permissions/trigger prevent update/delete at app role, transactions.
  - Acceptance / verify: Insert audit succeeds, ordinary app actor update/delete denied, indexed query.
  - Commit: `feat(bonus02): 04 audit-schema`
  - Actual result: PASS Prisma generate/migrate, types/lint and real ledger+RBAC+FK regression (4 tests); final isolated ledger rerun passed. Immutable ledger has parameterized insert/transaction, actor FK, request UUID uniqueness and target_id/action_timestamp composite index. Actual non-owner runtime login can append/read but UPDATE/DELETE/TRUNCATE/ALTER denied; trigger also denies ordinary owner DML. Main requires separate APP_DATABASE_URL, trusted CLI provisions runtime secret only locally. Test database/runtime login uniquely generated and dropped only by privileged guarded teardown; immutable production rows are not deleted.



- [x] **BONUS02-05 — MongoDB dynamic data models**
  - Task: Post/Reel/Streak Zod schemas, Mongoose model, createdAt descending, clientRequestId dedup/index, payload by type.
  - Acceptance / verify: Model/index validation and duplicate test.
  - Commit: `feat(bonus02): 05 mongo-models`
  - Actual result: PASS typecheck/lint and2 real Mongo replica integration tests. Mongoose discriminators store Post/Reel/Streak with type-specific strict payloads, server timestamps, descending createdAt plus owner/time indexes and global unique clientRequestId. Real cross-type duplicate insert rejects11000; Zod rejects foreign/unknown payload fields and ODM rejects malformed streak. Test namespace is independently generated and only that owned Mongo database is dropped at privileged teardown; unrelated data untouched. Mongoose security release blocker remains accurately documented.



- [x] **BONUS02-06 — CRUD and cross-store boundary**
  - Task: API reads/creates content, assigns role from PG, moderation audit transaction in PG; cross-db consistency explicit (retry/outbox or reconcile), no invented distributed atomicity.
  - Acceptance / verify: Test denied mutation no write, failure case recoverable audit/data consistency.
  - Commit: `feat(bonus02): 06 api`
  - Actual result: PASS Prisma generate/migrate, strict typecheck/lint and2 actual dual-database integration tests: denied moderation403 writes neither DB; author creation201/replay200 creates one owned document. Explicit test-only Mongo failure leaves one committed immutable audit plus pending SQL outbox; replay recovers without duplicate, newer revision is never reverted, reconciliation drains. Production API verifies roles before writes, validates bounded input, has no distributed-atomicity claim; audit/outbox commit in one PostgreSQL transaction, Mongo applies monotonically and retries. Runtime DB login has only required grants; worker drained on shutdown.



- [x] **BONUS02-07 — MongoDB Change Streams + Pusher**
  - Task: Replica set/Atlas, watch fullDocument/updateLookup relevant events, safe broadcast and teardown, dedup clients.
  - Acceptance / verify: Real change event to subscriber, no duplicate/no leaked data.
  - Commit: `feat(bonus02): 07 streams`
  - Actual result: PASS strict types/lint and2 tests: actual Mongo insert AND updateLookup update reached an actual authenticated private Pusher subscriber; events contain only validated metadata, no body/owner/Firebase UID. Bounded500-entry client revision gate rejects duplicate/stale/malformed hints. Mongoose8 wrapper lacked tryNext at runtime; corrected to native driver ChangeStream from the same Mongoose connection, reran real subscription successfully. Stream/client close cleanly; interrupted stream reports failure, authoritative HTTP refresh required (no durable exactly-once claim). Production private-channel auth is server-role gated, channel/socket validated. Encrypted Bonus02 service secret configured only for trusted main/manual CI.



- [x] **BONUS02-08 — Create dashboard demo**
  - Tasks: UI list roles, content types, moderation actions, and append-only audit view; accessibility/validation.
  - Acceptance / verify: Demo reads data from two DBs, permitted moderation displayed.
  - Commit: `feat(bonus02): 08 demo-ui`
  - Actual result: PASS strict server/browser types, lint, production React19/Vite/API build and actual live-services browser UI smoke. Real Firebase moderator sign-in sees PostgreSQL role directory plus all3 Mongo content types; private Pusher connects, moderation appends a real ledger row, reader sign-in hides composer/ledger. Fictional fixture accounts provisioned only in dedicated stores; credentials confined to ignored local metadata. Browser contracts separated from server code; no screenshots captured before final delivery. Shared root architecture/run/governance/actual-error audit appended.



- [x] **BONUS02-09 — Integration tests for two databases**
  - Tasks: DB constraints/migrations role/audit, parameterization, Mongo indexes, duplicate write, Cross-store failure/resolution.
  - Acceptance / verify: Vitest integration with real DB or container, separated results.
  - Commit: `test(bonus02): 09 integration`
  - Actual result: PASS strict server/browser types, lint and10 actual database integration tests across5 files: migrated FK/unique/index constraints, append-only runtime restrictions, Mongo discriminator/index/dedup, cross-owner/payload UUID conflicts, hostile operator input rejected, failed Mongo recovery, concurrent same-request audit dedup and stale pending outbox ordering. Added moderator membership check inside the SQL transaction as well as HTTP middleware; denied core call leaves no state/audit/outbox. All test resources use guarded dedicated namespaces and teardown.



- [x] **BONUS02-10 — Rate limit/hardening**
  - Tasks: If Redis exists: atomic INCR/EXPIRE quota for signing route, sliding/window semantics and tests; if not: write optional not exercised, review access isolation/query pagination/failure recovery.
  - Acceptance / verify: Real quota test if Redis; if absent verify other hardening, no faking.
  - Commit: `feat(bonus02): 10 quota`
  - Actual result: PASS strict types/lint,9 related hardening/cross-store/RBAC tests, stronger4-test hardening rerun and actual Firebase/PG/Mongo/Pusher UI smoke with CSP. Real HTTP429 per-IP despite spoofed forwarding, actor write31 denied, bounded quota expiry/capacity, Origin403, malformed400/oversize413/no-store/nosniff, stable keyset pagination/equal-time UUID ties and hidden filtering verified. Redis optional and not implemented; process-local quotas have explicit limits. SQL/Mongo/socket timeouts and separate runtime permissions retained. CI now has a real npm audit security gate; known2 critical Mongoose8 findings block delivery pending user-approved major upgrade, never reported audit-clean.



- [x] **BONUS02-11 — Cross-system flow testing**
  - Tasks: Playwright/API verify role -> post -> realtime -> moderate -> audit; failure cases; typecheck lint build.
  - Acceptance / verify: E2E passes on dual real DB environment, safe seeding.
  - Commit: `test(bonus02): 11 e2e`
  - Actual result: PASS full functional verification: strict server/browser types, lint,19 Vitest in9 files, production build, real PostgreSQL18.6/Mongo replica connections and2 actual Edge E2E. Three real Firebase users exercise author create, directly observed private Pusher WebSocket insert/moderation hints, reader403, hide/restore and immutable audit. Desktop/mobile axe0,360px no page overflow,44px controls, keyboard skip and clean browser console. Fixed actual scroll-region keyboard access/favicon404, no ignored failures. CI isolates per-run Pusher channel and cleans owned Firebase fixtures. Full verify exits1 solely on real npm audit2 critical Mongoose8 findings; task12 security/delivery remains blocked pending approval, not falsely Done.



- [x] **BONUS02-12 — Evidence and root docs**
  - Tasks: Take 2 screenshots, update README/audit/AGENTS, describe migration/seed, optional Redis.
  - Acceptance / verify: 12 tasks complete, 2 PNGs.
  - Commit: `docs(bonus02): 12 delivery`
  - Actual result: PASS actual full verification after user-approved Mongoose9.13.6 security exception: Node24.22 satisfies >=20.19, strict types/lint/build,19 real database tests,2 actual Edge E2E and npm audit0. Mongoose8.24.15 remains latest8 and had2 critical findings even with driver6.22.0. Only the Mongoose dependency family changed; query literal typing adapted without behavior change. Exactly two fresh genuine dashboard/DevTools PNGs inspected. Prior CI51481048760 passed all functional/E2E steps but failed its audit; patched delivery CI will run after this commit, no pre-push green claim. Redis optional/not implemented.


## Two screenshot evidence (no third image added)

- BONUS02/evidence/01.png — Dashboard/demo API showing user role/RBAC, moderation audit entry, and updating post/reel/streak.

- BONUS02/evidence/02.png — Terminal integration test PostgreSQL constraints + append-only audit + MongoDB dedup/change stream (and Redis if implemented), all with real results.

## Completion report

- Number of commits for this task: 12; provides a list of 12 hashes + messages.

- Checklist: 12/12 when actually achieved; list blockers if not achieved.

- Testing: exact commands, real results, and CI/deployed URL links if applicable.

- Evidence: exactly the two PNGs mentioned, no secrets exposed.

- README.md and AI_FAILURE_AUDIT.md: updated the task section at the root (no separate copies created).
