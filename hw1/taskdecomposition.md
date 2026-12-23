# HW01 — Media Social Platform

**Source:** Lab 6 Web (1).pdf, slides 19, 30; references 3, 9, 12, 23–25, 29, 33–34.

**Directory:** `hw1/` in the common repo; this file is located at `hw1/taskdecomposition.md`.

## Prompt to send Codex (copy verbatim)

Carefully read hw1/taskdecomposition.md (if currently inside the hw1 directory, read taskdecomposition.md) and execute EXCLUSIVELY assignment HW01 – Media Social Platform in the exact order of all 12 tasks; write all code completely from scratch, adhere to the slides and acceptance criteria, update checkboxes/results immediately upon completing each task, then create exactly 1 commit per corresponding message (exactly 12 in total), take only exactly 2 real screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other assignments; perform practical testing and report blockers if permissions/keys are missing instead of mocking results, push normally to the correct branch of the https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW repo when safe (no force/merge), report the commit hash, testing, and final evidence.

> User-authorized path override (2026-12-24): use actual directory `hw1/` throughout; never rename user directories. Git root initialization on main and origin setup were explicitly authorized; no separate init commit.

> User workflow override (2026-12-24): external blockers do not stop independent tasks; dependency order may override numeric order. Record blockers and user actions; never commit incomplete tasks or stage blocked changes with another task.

## Scope and criteria of the assignment

Social evidence feed website with Stories, post cards, auth, direct upload, Pusher delta. Choose Cloudinary signed upload (allowing R2/S3/Cloudinary); Express 5 + MongoDB/Mongoose backend. Use neutral/mock placeholder content, do not assign unverified allegations to real people. Do not route binary media through the backend; Cloudinary receives native FormData from the browser. The /api/v2/media/sign API is the main contract; /sign-cloudinary is only needed if it's a logical alias. TTL according to Cloudinary contract is 3600s; do not fake claims that the provider has enforced it if unverified. Maximum 5 MB, jpeg/png/webp; enforce on the client, signing API, and upload provider policy if feasible. Protect all mutations with Firebase v10+ Bearer, verify UID from token, do not use self-declared UID.

## Mandatory Execution Rules (applies to all 12 tasks)

- Single repository: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and branch before starting; do not init another repo, do not create nested Git, do not clone or copy source code from old Labs, Exercises, or other HW/Bonus assignments. Self-write all necessary modules from scratch for this assignment.
- Only edit the current lesson's folder and necessary shared files at the root. Preserve the user's and other lessons' work/commits. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documents. Do not change the remote arbitrarily. If there are conflicting uncommitted changes from the user, stop and ask.
- Each lesson is independent, with appropriate packages/configs, lockfiles, and running instructions at the root README. Use React 19/createRoot, TS strict (no 'any' to bypass errors), Zod, Express 5/Mongoose 8 when in scope; check package versions and actual APIs before installing. Do not use deprecated/fake APIs; if the version stated in the slides is unavailable or conflicting, document the evidence and request approval for a compatible approach if it changes grading requirements. Do not disable strict mode, do not skip tests, do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 lessons. Create them if they do not exist; if they do, add/update dedicated sections by lesson ID without overwriting other sections. The README must include architecture, setup/run/test operations, environment variables (no secret values), real results, paths to 2 types of evidence, deploy URL when requested, and limitations. The audit log must only record actual AI errors: date, prompt, incorrect output, cause, fix, and verifying commit/test; do not invent errors to meet quotas. If no errors have been encountered, state clearly that no errors have been recorded, and do not treat this as fake audit evidence.
- Use a common `AGENTS.md` at the root if required by the prompt/governance (create if not exists; add rules according to the task); do not duplicate README/audit in subdirectories. Have a `.env.example` containing no secrets in individual app configurations if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, URLs. Do not ask users to send keys via chat; use local env/secret store and only ask when configuration actions are needed. Limit upload, auth, schema, agent approval according to the prompt.
- Each task is a **true unit of work** and corresponds to **exactly one commit**, for a total of 12 commits (including docs/test/evidence, excluding other task histories). Do not make empty or artificially split commits; do not merge arising commits just to reach the count. Record the starting HEAD; if a task was previously performed, check the log and status, continue at the exact uncompleted commit, without repeating. Only stage paths/files belonging to the task; check appropriate diffs and tests, immediately update the `[x]` checklist cell along with the actual run results (command + pass/fail/blocked, do not fill in the hash of that exact commit before committing), then commit with the specified message. After committing, check the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add the hash. **Do not mark as Done if acceptance is not met.**
- Need to confirm integration/QA criteria requiring credentials by running live. Test fixtures/mocks are allowed for automated unit/E2E if clearly documented, not replacing real service demos when requested. Stop if credentials are missing or account/deploy actions require the user; do not invent live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, check clean build, typecheck, lint, and related tests; for the first task without a complete pipeline, use appropriate testing.
- Only **2 actual screenshot evidences for this task**, saved correctly as `evidence/01.png` and `evidence/02.png` inside the task directory. Capture the actual interface/terminal/GitHub state, do not use staged images or edited results. Use a terminal/dashboard that can display multiple checks on a single screenshot without exposing secrets. Do not save additional test artifact screenshots to Git. Text-based logs/test reports or CI links can be saved if needed to prove remaining criteria.
- Work sequentially on each task; absolutely do not run all 8 exercises at the same time. After task 12, verify the 12 task-specific commits, 2 PNGs, checklist with all 12 items, root README/audit keeping other exercises' content intact, and a clean working tree for the exercise scope. Report the 12-commit hash + pass/fail, 2 image paths, live URL if any, and blockers. Do not push when the remote/branch is unconfirmed or has conflicts; if pushing is authorized from the prompt, push the current working branch normally (no force). GitHub Actions prioritize running via PR/real push; do not self-merge PRs. If CI must be checked before task 12, push existing commits to the correct safe branch, then verify the final commit after pushing; if it fails, report a blocker instead of adding commits outside the 12 or modifying history.


## Checklist 12 task / 12 commit

Each task line corresponds to one commit; append actual results beneath the task before committing.

- [x] **HW01-01 — Initialize new web app/API**
  - Tasks: Vite React 19 createRoot, TS strict, Express 5, package scripts, Zod, env example, gitignore; separate repo layout.
  - Acceptance / verify: Basic build/typecheck runs successfully, no legacy dependencies.
  - Commit: `chore(hw01): 01 bootstrap`
  - Actual results: PASS — npm.cmd --prefix hw1 run typecheck; npm.cmd --prefix hw1 run lint; npm.cmd --prefix hw1 test -- tests/bootstrap.test.ts (1/1); npm.cmd --prefix hw1 run build. npm install: 0 vulnerabilities. No starting HEAD (unborn main).



- [x] **HW01-02 — Build data schema and models**
  - Tasks: Zod request/response for Post, Story, SignRequest; Mongoose Post timestamps/index {createdAt:-1}, authorUid index; single connection; async error handling.
  - Acceptance / verify: Schema rejects invalid payload, model indexes can be inspected, contract testing.
  - Commit: `feat(hw01): 02 contracts`
  - Actual results: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/contracts.test.ts tests/bootstrap.test.ts (9/9), from hw1. Indexes and rejection cases verified. npm audit: 2 critical dependency entries; required Mongoose 8 retained, limitation in root README. Previous commit: 45c4631.



- [x] **HW01-03 — Firebase Authentication**
  - Tasks: Modular Firebase client login/logout; Firebase Admin middleware verifies ID token, trusted UID, 401 on missing/invalid token; protects mutations, auth listener cleanup.
  - Acceptance / verify: Test missing/invalid token returns 401, login/logout with real config when ready.
  - Commit: `feat(hw01): 03 auth`
  - Actual results: PASS — npm.cmd --prefix hw1 run typecheck; npm.cmd --prefix hw1 run lint; npm.cmd --prefix hw1 test -- tests/auth.test.ts (3/3 controlled verifier tests). npm.cmd run test:auth:live from hw1 PASS real email/password login, Admin token verification, logout/listener cleanup; temporary account deleted. User enabled provider; blocker resolved.



- [x] **HW01-04 — Newsfeed and Stories UI**
  - Tasks: StoriesStrip, EvidenceUploadForm, PostStream, EvidencePostCard; responsive, stable _id keys, lazy image alt, label, native button, aria-pressed/aria-label, keyboard focus.
  - Acceptance / verify: No console warnings, keyboard operable, Stories and posts display correctly.
  - Commit: `feat(hw01): 04 feed-ui`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd run test:e2e -- tests/e2e/feed.spec.ts (1/1, real Edge). Verified 3 stories, preview post, Enter/Escape focus restoration, 390px overflow and zero browser console/page errors. Preview post explicitly labeled fictional; no screenshots saved.



- [x] **HW01-05 — Signed upload provision API**
  - Tasks: POST /api/v2/media/sign, validate MIME/size/positive integer, Firebase guard, server-side private secret; Cloudinary signed params folder/timestamp/key; appropriate TTL for provider, restrict upload.
  - Acceptance / verify: Test valid sign, 400 invalid size/MIME, 401 unauth, bundle contains no secrets.
  - Commit: `feat(hw01): 05 sign-api`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/sign.test.ts (7/7); npm.cmd run build. Built bundle scanned against configured private secrets and Admin markers: PASS. Contract validates MIME/size and auth; provider timestamp TTL 3600s. Provider format restriction signed; provider 5MiB cap unverified and documented.



- [x] **HW01-06 — Direct upload from browser**
  - Tasks: Native FormData + XHR progress; do not manually set multipart boundary; file validation, progress/abort/error/cleanup, pre-sign upload, check response.ok, trusted HTTPS URL.
  - Acceptance / verify: Image uploaded directly to real provider; progress, network/size errors displayed.
  - Commit: `feat(hw01): 06 direct-upload`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/upload.test.ts (7/7); npm.cmd run test:upload:live (1/1 real Edge/Firebase/Cloudinary). Progress/network/provider/abort/cleanup covered by explicit controlled XHR fixture; live photo sent directly browser-to-provider. Account and asset cleaned up. No screenshots.



- [x] **HW01-07 — Post creation and reading API**
  - Tasks: GET/POST /api/v2/posts, sort newest, Zod data and provider URL, authorUid from token; secure mutation and persisted URL only; valid error statuses.
  - Acceptance / verify: Real post creation and reload retains post; invalid 400, unauthorized 401.
  - Commit: `feat(hw01): 07 posts-api`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/posts.test.ts (4/4); npm.cmd run test:upload:live (1/1 real Firebase/Cloudinary/MongoDB). Browser posted photo and reloaded persisted card; test resources cleaned up. Invalid/spoofed 400 and unauthenticated 401 verified; newest sort and idempotency implemented.



- [x] **HW01-08 — Optimistic UI**
  - Tasks: Add pending post, confirm with canonical _id, rollback/retry on failure, prevent double-click on UI; do not refetch the entire feed on every event.
  - Acceptance / verify: Test success/failure/duplicate click, no ghost cards.
  - Commit: `feat(hw01): 08 optimistic`
  - Actual results: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/optimistic.test.ts (2/2); npm.cmd run test:e2e -- tests/e2e/optimistic.spec.ts (1/1 controlled Firebase/provider/API fixture). Verified pending, rollback, retry reuses mutation ID, double click sends once, canonical dedup and no publish-time full-feed GET.



- [x] **HW01-09 — Realtime delta sync**
  - Tasks: MongoDB Change Streams (replica set/Atlas) or explicit event adapter; Pusher broadcast insert; hook parses Zod, prepends dedup _id, reconciles pending, unbinds/unsubscribes/disconnects.
  - Acceptance / verify: Two clients receive a post, reload/teardown with no listener leaks.
  - Commit: `feat(hw01): 09 pusher`
  - Actual results: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/realtime.test.ts tests/optimistic.test.ts tests/posts.test.ts (7/7); npm.cmd run test:upload:live (1/1 real Firebase/Cloudinary/Mongo/Pusher, rerun with WebSocket frame counting). Two independent clients received post; 3 identical insert events yielded 1 card with no extra feed GET. Reload persisted; unit verifies every listener removed, unsubscribe/disconnect. Explicit API event adapter documented.



- [x] **HW01-10 — End-to-end testing**
  - Tasks: Vitest schema/auth/upload/feed, Playwright login + upload/post/keyboard/error or controlled fixture; run typecheck, lint, tests, build.
  - Acceptance / verify: Real commands and output; clearly separate fixtures and live tests.
  - Commit: `test(hw01): 10 integration-tests`
  - Actual results: PASS — npm.cmd run verify: strict typecheck, zero-warning lint, 34 Vitest tests (8 files), 4 Playwright controlled-fixture browser tests, production build. Explicit fixture isolation for Firebase/Pusher/provider/API; separate real login/upload/post/reload/two-client tests passed in tasks 03/06/07/09. No skipped tests or screenshots.



- [x] **HW01-11 — Security and accessibility review**
  - Tasks: Review secret leaks, CORS, legacy APIs, malformed requests, failed fetch, auth status, upload guard and a11y; Multer >=2.3.0 if actually having avatar proxy (do not add media proxy just to pad numbers).
  - Acceptance / verify: Review build output and clean console; no leaks, regression tests pass.
  - Commit: `feat(hw01): 11 hardening`
  - Actual results: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/security.test.ts tests/auth.test.ts tests/sign.test.ts tests/posts.test.ts tests/realtime.test.ts (19/19); npm.cmd run test:e2e -- tests/e2e/accessibility.spec.ts (desktop/mobile axe A/AA zero violations after contrast fix); npm.cmd run build; npm.cmd run check:secrets PASS. CORS, 400/401/403/413/429, headers, upload guard and sanitized errors verified. Mongoose 8 dependency risk and provider-size limitation documented, not claimed fixed.



- [x] **HW01-12 — Complete evidence and documentation**
  - Tasks: Take exactly 2 photos, update root README/audit/AGENTS, checklist, commands and caveats; run final verification.
  - Acceptance / verify: 12 tasks complete, 2 real photos, no sub-README/audit files.
  - Commit: `docs(hw01): 12 delivery`
  - Actual result: PASS — npm.cmd ci; npm.cmd run verify:final (8/8 commands, 37 Vitest tests, 5 controlled Playwright tests, real auth and real Cloudinary/Mongo/Pusher two-client test); npm.cmd run typecheck + lint after evidence harness fix; npm.cmd run evidence PASS, exactly 01.png/02.png captured and visually inspected. Actual probes: 200/201/401/400/400; 3 deltas -> 1 card, 0 extra reads, persisted reload, clean success console. npm.cmd run check:secrets PASS (61 scoped paths + bundle). Root docs updated, no child README/audit. Pusher StrictMode console fix and real regression included. Commit count 11 before this delivery commit; no extra initialization commit.



## Two screenshot evidences (no third image added)

- hw1/evidence/01.png — Real newsfeed after login: Stories, post card, uploaded image; illustrating realtime/dedup or posting state.

- hw1/evidence/02.png — Terminal/browser DevTools revealing no keys: testing sign/upload/auth (401, invalid/oversize 400), realtime/dedup, typecheck/test pass.

## Báo cáo sau khi hoàn thành

- Number of assignment-specific commits: 12; providing the list of 12 hashes + messages.

- Checklist: 12/12 when genuinely achieved; list blockers if not achieved.

- Testing: exact commands, real results, and CI/deployed URL links if applicable.

- Evidence: exactly two PNGs as stated, no secrets exposed.

- README.md and AI_FAILURE_AUDIT.md: updated assignment section at root (no separate copies created).
