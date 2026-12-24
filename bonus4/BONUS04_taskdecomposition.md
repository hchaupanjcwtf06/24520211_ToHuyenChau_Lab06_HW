# BONUS04 — Security, Magic-Byte Sniffing & INP Hardening

**Source:** Lab 6 Web (1).pdf, slide 39; references 3, 28–29, 33.

**Directory:** `BONUS04/` in the shared repo; this file is located at `BONUS04/taskdecomposition.md`.

## Prompt to send to Codex (copy sentence unchanged)

Carefully read BONUS04/taskdecomposition.md (if you are currently in the BONUS04 directory, read taskdecomposition.md) and then execute EXCLUSIVELY the BONUS04 – Security, Magic-Byte Sniffing & INP Hardening assignment following the exact order of all 12 tasks; write all code completely from scratch, closely adhering to the slides and acceptance criteria, update checkboxes/results immediately upon completing each task, then create exactly 1 commit per corresponding message (totaling exactly 12), take only 2 real screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other assignments; perform practical testing and report blockers if lacking permissions/keys instead of simulating results, push normally to the correct branch of the https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW repo when safe (no force/merge), report the final hash, testing, and evidence.

## Scope and criteria of the assignment

Create a new demo app including secure upload-ingestion and UI streaming/a11y. Bonus requirements: check magic bytes on incoming buffers; use a small demo endpoint with size limits (different from mini/HW1 direct upload), do not store unverified media; cross-check JPEG/PNG/WebP MIME types and file limits (Multer >=2.3.0 if available per prompt). Implement CSP, HSTS, nosniff, CORS allowlist. Optimize token streaming using rAF or startTransition; 44x44 touch, contrast >=4.5:1, keyboard focus. Can use a synthetic token stream clearly marked as a demo, measure real INP with interactions.

## Mandatory execution rules (applies to all 12 tasks)

- Single repo: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and branch before starting; do not init other repos, do not create nested Git, do not clone or copy source code from old Labs, old Exercises, or other HW/Bonus assignments. Write all necessary modules for this assignment completely from scratch.
- Only modify the current assignment's directory and necessary shared files at the root. Preserve the user's and other assignments' work/commits. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documentation. Do not arbitrarily change the remote. If there are uncommitted user changes that conflict, stop and ask.
- Each exercise is independent, has an appropriate package/config, lockfile, and running instructions in the root README. Use React 19/createRoot, strict TS (no 'any' to bypass errors), Zod, Express 5/Mongoose 8 when applicable; check package versions and actual APIs before installing. Do not use deprecated/fake APIs; if the version listed in the slides is unavailable or conflicts, document the evidence and request approval for a compatible approach if it changes the grading requirements. Do not disable strict mode, do not omit tests, do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 exercises. Create them if they do not exist; if they do, add/update a dedicated section by exercise ID without overwriting other sections. The README must include architecture, setup/run/test operations, environment variables (no secret values), actual results, paths to 2 pieces of evidence, deploy URL when required, and limitations. The audit must only record actual AI errors: date, prompt, incorrect output, cause, fix, and verifying commit/test; do not invent errors to meet a quota. If no errors have been encountered, state clearly that no errors have been recorded, and do not consider that as fake audit evidence.
- Use a shared `AGENTS.md` at the root if required by the prompt/governance (create if not present; add rules per assignment); do not duplicate README/audit in subdirectories. Have a `.env.example` containing no secrets in individual app configs if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, URLs. Do not ask users to send keys via chat; use local env/secret store and only ask when configuration actions are needed. Limit upload, auth, schema, agent approval according to the prompt.
- Each task is a **true unit of work** and corresponds to **exactly one commit**, for a total of 12 commits (including docs/test/evidence, excluding history of other assignments). No empty or fake-split commits; no generated merge commits just to meet the count. Record the starting HEAD; if a task was previously executed, check the log and status, continue from the correct uncompleted commit without repeating. Only stage paths/files belonging to the task; check appropriate diffs and tests, immediately update the `[x]` checklist cell with real execution results (command + pass/fail/blocked, do not fill in the hash of that exact commit before committing), then commit with the specified message. After committing, check the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add the hash. **Do not mark as Done if acceptance is not met.**
- Need to confirm integration/QA criteria that require credentials by running live. Test fixtures/mocks are allowed for automated unit/E2E if clearly documented, not replacing real service demos when requested. Stop if credentials are missing or account/deploy actions require the user; do not invent live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, check clean build, typecheck, lint, and related tests; for the first task without a full pipeline, use appropriate testing.
- Only **2 actual screenshot evidences for this task**, saved as `evidence/01.png` and `evidence/02.png` inside the task folder. Capture actual UI/terminal/GitHub states, do not use staged images or modified results. Use a terminal/dashboard that can display multiple checks on a single screenshot without exposing secrets. Do not save additional test artifact screenshots to Git. Text logs/test reports or CI links can be saved if needed to prove remaining criteria.
- Work sequentially task by task; absolutely do not run all 8 exercises simultaneously. After task 12, verify 12 commits specific to the exercise, 2 PNGs, checklist with all 12, README/audit root retaining other exercises' content, clean working tree for the exercise scope. Report the 12 commit hashes + pass/fail, 2 image paths, live URL if any, and blockers. Do not push when remote/branch is unconfirmed or conflicted; if pushing is authorized from the prompt, push the current working branch normally (no force). GitHub Actions prioritize running via PR/real push; do not self-merge PRs. If CI needs to be checked before task 12, push existing commits to the correct safe branch, then verify the final commit after pushing; if failed, report a blocker instead of adding commits outside the 12 or modifying history.


## Checklist 12 task / 12 commit

Each task line is one commit; append actual results below the task before committing.

- [x] **BONUS04-01 — Initialize frontend/API demo**
  - Tasks: React 19 strict TS Zod, Express 5, test scripts, harmless fixture byte samples, env example, no legacy.
  - Acceptance / verify: Build/typecheck base pass.
  - Commit: `chore(bonus04): 01 bootstrap`
  - Actual result: PASS: Node 24.22 compatible; current Multer 2.5.0 >=2.3 and Sharp 0.35.6 installed, audit 0; strict typecheck/lint/build, harmless original image/invalid-fixture test 1/1 and real Edge dark-shell/keyboard/mobile test 1/1. Independent source/config, no credentials or legacy code; completed articles and blocked Mini changes excluded.



- [x] **BONUS04-02 — Ingestion guard**
  - Tasks: Authenticated endpoint if needed, multipart memory with hard max size/count/field; Multer compatible version guard, reject excess, validate declared MIME, timeout.
  - Acceptance / verify: Test oversized/count/invalid request rejected, no uncontrolled buffers.
  - Commit: `feat(bonus04): 02 upload-limits`
  - Actual result: PASS: strict typecheck/lint and real HTTP limits tests 2/2; valid PNG 202, oversized 413, unsupported MIME 415, excess count/fields 400, incomplete-body hard deadline 408. Multer 2.5 guard, bounded memory and two concurrent inspections.



- [x] **BONUS04-03 — Magic-byte sniffing**
  - Tasks: Check JPEG/PNG/WebP signatures from buffer, compare declared MIME, reject masked files and truncated data; if feasible image decode validation, no execution.
  - Acceptance / verify: Tests genuine image, spoofed text/executable-like synthetic bytes, truncated invalid.
  - Commit: `feat(bonus04): 03 magic-bytes`
  - Actual result: PASS: strict types/lint, signature/decode and HTTP ingestion tests 4/4. Genuine PNG/JPEG/WebP decode to original 12x12 pixels; inert text/MZ fixtures, MIME mismatches, corrupt pixels and truncated data rejected 415. Sharp pixel/time/cache limits, no persistence.



- [x] **BONUS04-04 — Secure handling and response**
  - Tasks: Safe normalized errors, no file stored before verification, no secrets, deterministic statuses, cleanup.
  - Acceptance / verify: Upload success and reject paths prove no side effects.
  - Commit: `feat(bonus04): 04 error-handling`
  - Actual result: PASS: strict types/lint; real HTTP response/filesystem and limits tests 4/4. Fully verified response 200 has retained=false and strict safe metadata; rejected/Multer/malformed input normalized, no original name/path/stack, no disk writes in isolated child cwd, owned pixel buffer zeroed/released.



- [x] **BONUS04-05 — HTTP headers and CORS**
  - Tasks: CSP explicit origins, HSTS/preload directive for HTTPS only (not claim browser preload enrolment), nosniff, CORS allowlist and credential-safe policy.
  - Acceptance / verify: HTTP integration asserts headers, allowed origin, forbidden origin, preflight.
  - Commit: `feat(bonus04): 05 headers`
  - Actual result: PASS: strict types/lint, real HTTP and real TLS headers tests 2/2. Exact-origin credential-free CORS/preflight, forbidden/null/spoof origin denied, strict self CSP/nosniff. HSTS includeSubDomains/preload only actual TLS with scoped trusted test CA; forwarded-proto spoof cannot enable HSTS. Audit 0.



- [x] **BONUS04-06 — Frontend secure upload UX**
  - Tasks: Native form label, progress/error status, keyboard, server result, no manual multipart boundary and no untrusted HTML.
  - Acceptance / verify: UI reports valid/invalid consistently.
  - Commit: `feat(bonus04): 06 upload-ui`
  - Actual result: PASS: strict types/lint/build; real Edge upload E2E 1/1 against production Express with actual CSP. Native FormData has browser boundary, genuine PNG accepted200, renamed text rejected415, keyboard labels/live progress/status/cancel and generic errors. Strict browser-safe response schema; no retained files.



- [x] **BONUS04-07 — Streaming UI baseline**
  - Tasks: Synthetic deterministic token stream or approved real provider; show loading/cancel/completion and baseline render measurement, bounded timer cleanup.
  - Acceptance / verify: Baseline interaction and stream test reproducible.
  - Commit: `feat(bonus04): 07 stream`
  - Actual result: PASS: strict types/lint/build, deterministic source unit1/1, real Edge stream/cancel interaction E2E1/1. All tokens complete in exact order, baseline requests exactly one update per token, actual text commits observed; input stays usable and cancellation prevents subsequent updates, timers cleaned.



- [x] **BONUS04-08 — INP performance batching**
  - Tasks: Buffer tokens in requestAnimationFrame/startTransition, abort cleanup, correct ordering, prevent per-token state update.
  - Acceptance / verify: Exact full text, lower update frequency, measure actual INP without guarantees.
  - Commit: `feat(bonus04): 08 batching`
  - Actual result: PASS: strict types/lint/build; actual Edge comparison/restart/cancel E2E1/1. Identical full text in order; baseline 484 requests/484 observed text commits, animation-frame buffering 150/150 on this run. Final flush retained, no subsequent updates after cancel. INP still to measure in task11, no speed guarantee.



- [x] **BONUS04-09 — WCAG AA hardening**
  - Tasks: 44x44 touch sizes, contrast >=4.5:1, focus-visible, labels/semantic buttons, modal keyboard no trap, responsive dark theme.
  - Acceptance / verify: Computed sizes/contrast and Playwright keyboard check.
  - Commit: `feat(bonus04): 09 accessibility`
  - Actual result: PASS: strict types/lint/build; real Edge desktop/mobile axe WCAG AA, all defined text contrast pairs >=4.5, computed 44px controls, keyboard skip/dialog focus/Tab/Escape restoration and 360px no-overflow E2E1/1. Native semantic dialog, visible focus and responsive dark theme.



- [x] **BONUS04-10 — Security regression tests**
  - Tasks: Vitest/API checks byte signatures, size/timeout, headers/CORS, malformed payload, no leak; typecheck/lint/build.
  - Acceptance / verify: Tests pass, no insecure bypass.
  - Commit: `test(bonus04): 10 security-tests`
  - Actual result: PASS: strict types/lint/build and all 7 Vitest files/12 tests. Regression covers inert signature spoofs, truncation/corrupt/pixel limit, real size/deadline/multipart, two concurrent sockets/429 and abort slot release, HTTPS HSTS/HTTP spoof/CSP/CORS, generic unknown500, no filesystem writes or leaked filename/stack. No bypass or disabled assertions.



- [x] **BONUS04-11 — Real browser performance/a11y**
  - Work: Playwright interactions, Chrome trace INP during streaming, compare baseline/optimized under same workload, Lighthouse/a11y test and no console warnings.
  - Acceptance / verify: Report actual measured values, limitations if unavailable.
  - Commit: `feat(bonus04): 11 performance-e2e`
  - Actual result: PASS: strict types/lint/build; real Playwright interactions and Chromium CDP traces with measured web-vitals INP152ms baseline vs24ms batched, updates/observed text commits484/484 vs159/159, identical output, zero browser warnings/errors. Actual Lighthouse13.9.1 accessibility100; raw traces ignored, measured JSON evidence committed; single-sample limitations explicit, no guarantee.



- [x] **BONUS04-12 — Evidence and root docs**
  - Work: 2 images, README/audit/AGENTS root, document measured performance/security and no unsupported claims.
  - Acceptance / verify: 12 tasks complete, 2 PNGs.
  - Commit: `docs(bonus04): 12 delivery`
  - Actual result: PASS full npm run verify: strict typecheck/lint/build,12 Vitest in7 files,5 real Edge E2E, actual CDP/web-vitals INP184ms baseline vs32ms batched (484 vs154 observed commits), Lighthouse100; npm audit0. Capture-helper types/lint pass and exactly two real visually inspected PNGs, no image editing. Shared root docs appended. Approved Mini follow-up includes only checklist/docs/evidence after real CI51474355026 success and matching Free staging b8abd4b; Mini source unchanged. Exactly12 prescribed Bonus4 commits after delivery, no extra commit.



## Two screenshot evidence (do not add a third image)

- BONUS04/evidence/01.png — Secure upload demo + terminal test: valid image accepted, fake MIME/oversize file rejected, headers/CORS verified.

- BONUS04/evidence/02.png — Accessible streaming interface, actual Lighthouse/contrast/keyboard and DevTools INP/interaction verification.

## Completion report

- Number of commits for this exercise: 12; provide a list of 12 hashes + messages.

- Checklist: 12/12 when actually achieved; list blockers if not achieved.

- Testing: exact commands, real results, and CI link / deployed URL if applicable.

- Evidence: exactly two PNGs as stated, no secrets exposed.

- README.md and AI_FAILURE_AUDIT.md: update the exercise section at the root (do not create a separate version).
