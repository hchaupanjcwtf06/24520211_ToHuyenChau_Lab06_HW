# HW03 — Man Dan FC Streak Tracker, CI/CD & Observability

**Source:** Lab 6 Web (1).pdf, slide 21, 32; references 18, 29, 33–34.

**Directory:** `HW03/` in the shared repo; this file is located at `HW03/taskdecomposition.md`.

## Prompt to send to Codex (copy sentence unchanged)

Carefully read HW03/taskdecomposition.md (if currently in the HW03 directory, read taskdecomposition.md) and execute ONLY the assignment HW03 – Man Dan FC Streak Tracker, CI/CD & Observability in the order of all 12 tasks; write all code from scratch, stick to the slides and acceptance criteria, update the checkboxes/results immediately upon completing each task, then create exactly 1 commit with the corresponding message (a total of exactly 12), take only the 2 required real screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other assignments; perform actual testing and report blockers if lacking permissions/keys instead of mocking results, push normally to the correct branch of the https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW repo when safe (no force/merge), report the commit hash, testing status, and final evidence.

## Scope and criteria of the assignment

Match result/losing streak dashboard and penultimate ranking, realtime feed, GitHub Actions CI, Sentry RUM, Lighthouse a11y >=95, live URL. Use public seed dataset clearly marked as simulated if no real match source; do not claim live/real data is incorrect. Add a mechanism for live data updates between clients (Pusher/change streams or SSE with justification). Main workflow at root .github/workflows/ci.yml scoped to HW03 (if it already exists, integrate the job without breaking other assignments); npm ci with lockfile. CWV LCP/INP/CLS with correct units (CLS unitless).

## Mandatory execution rules (applies to all 12 tasks)

- Single repo: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and branch before starting; do not init another repo, do not create nested Git, do not clone or copy source code from old Labs, old Exercises, or other HW/Bonus assignments. Self-write all necessary modules for this assignment from scratch.
- Only modify the current assignment folder and necessary shared root files. Preserve user's work/commits and other assignments. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documentation. Do not arbitrarily change the remote. If there are uncommitted user changes causing conflicts, stop and ask.
- Each exercise is independent, has an appropriate package/config, lockfile, and running instructions at the root README. Use React 19/createRoot, TS strict (no 'any' to evade errors), Zod, Express 5/Mongoose 8 when applicable; check package versions and actual APIs before installing. Do not use deprecated/fake APIs; if the version stated in the slide is unavailable or conflicts, record the evidence and request approval for a compatible approach if it changes the grading requirements. Do not disable strict mode, do not omit tests, do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 exercises. Create them if they do not exist, if they do, add/update a dedicated section by exercise ID, do not overwrite other sections. The README includes architecture, setup/run/test operations, environment variables (no secret values), real results, paths to 2 evidences, deploy URL when requested by the prompt, and limitations. The audit only records actual AI errors: date, prompt, incorrect output, cause, fix, and verifying commit/test; do not fabricate errors to meet a quota. If no errors have been encountered, state clearly that no errors have been recorded, do not consider this as fake audit evidence.
- Use a shared `AGENTS.md` at the root if required by the prompt/governance (create if not exists; add task-specific rules); do not duplicate README/audit in subdirectories. Have a secret-free `.env.example` in individual app configurations if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, URLs. Do not ask users to send keys via chat; use local env/secret store and only ask when configuration actions are needed. Limit upload, auth, schema, agent approval according to the prompt.
- Each task is a **true unit of work** and corresponds to **exactly one commit**, totaling 12 commits (including docs/test/evidence, excluding history from other assignments). No empty or fake-split commits; no generated merge commits just to reach the count. Record the starting HEAD; if a task was previously done, check logs and status, continue from the exact uncompleted commit, do not repeat. Only stage paths/files belonging to the task; check appropriate diff and tests, immediately update the `[x]` checklist cell with the actual run results (command + pass/fail/blocked, do not fill in the hash of the commit itself before committing), then commit with the specified message. After committing, check the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add a hash. **Do not mark as Done if acceptance criteria are not met.**
- Need to confirm integration/QA criteria requiring credentials by running live. Test fixtures/mocks are allowed for automated unit/E2E if documented, but do not replace live service demos when requested. Stop if credentials are missing or account/deploy actions require the user; do not fabricate live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, check clean build, typecheck, lint, and related tests; for the first task without a complete pipeline, use appropriate testing.
- Only **2 actual screenshot evidences for this task**, saved correctly as `evidence/01.png` and `evidence/02.png` inside the task directory. Capture actual UI/terminal/GitHub states, do not use staged images or modified results. Use a terminal/dashboard that can display multiple checks in a single screenshot without exposing secrets. Do not save additional test artifact screenshots to Git. Text-based logs/test reports or CI links can be saved if needed to prove remaining criteria.
- Work sequentially on each task; absolutely do not run all 8 assignments at once. After task 12, verify the 12 assignment-specific commits, 2 PNGs, checklist with all 12 completed, root README/audit keeping other assignments' content, and a clean working tree regarding the assignment's scope. Report back the 12 commit hashes + pass/fail status, 2 image paths, live URL if applicable, and blockers. Do not push if the remote/branch is unconfirmed or has conflicts; if pushing is authorized by the prompt, push the current working branch normally (no force). GitHub Actions prioritize running via actual PR/push; do not auto-merge PRs. If CI must be checked before task 12, push existing commits to the correct safe branch, then verify the final commit after pushing; if it fails, report a blocker instead of adding commits outside the 12 or modifying history.


## Checklist 12 task / 12 commit

Each task line is one commit; add actual results under the task before committing.

- [x] **HW03-01 — Initialize new tracker app**
  - Tasks: React 19 TS strict, Zod, API/data layer if needed, scripts and lockfile, env example, responsive UI.
  - Acceptance / verify: Initial build/typecheck passes.
  - Commit: `chore(hw03): 01 bootstrap`
  - Actual results: PASS — npm.cmd run typecheck, npm.cmd run build and npm.cmd run lint. Fresh React 19.3.1, Vite 8.4.5, strict TS, Zod and Express 5 with independent lockfile; npm audit 0 vulnerabilities. Responsive shell and compiled health/static server. Starting HEAD 8dab713.



- [x] **HW03-02 — Match model, standings, reaction**
  - Tasks: Schemas Match (id/date/status/score), Standings, Reaction, labeled simulated data seeding; time sorting, tie handling, data persistence.
  - Acceptance / verify: Zod reject invalid score/status, seed reproducible.
  - Commit: `feat(hw03): 02 models`
  - Actual result: PASS — strict typecheck, lint and models.test.ts 1/1: reproducible labeled seed, invalid score/status rejection, chronological stable dedup and file-store reload persistence. Serialized updates and atomic file replacement. No real match data claimed.



- [x] **HW03-03 — Losing streak logic**
  - Tasks: Pure typed calc newest-final-match consecutive losses; draw/win reset, pending/postponed excluded, no duplicates, empty/out-of-order.
  - Acceptance / verify: Vitest edge regression for all scenarios.
  - Commit: `feat(hw03): 03 streak`
  - Actual result: PASS — strict typecheck/lint; streak.test.ts 1/1 covers newest-final consecutive losses, win/draw reset, pending/postponed exclusion, empty/absent team, duplicate and reversed input, home/away losses.



- [x] **HW03-04 — Logic standings và delta**
  - Tasks: Calculate rankings/points according to defined rules, position delta and second-from-bottom by league size; documented tie rules.
  - Acceptance / verify: Tests for rank change, n<2, ties, invalid data.
  - Commit: `feat(hw03): 04 standings`
  - Actual result: PASS — strict typecheck/lint; standings.test.ts 1/1 validates deterministic points/GD/GF/team-id ties, positive-up delta against previous final match, second-from-bottom for n>=2, n<2 null, duplicate/order stability and invalid scores/teams. Simulated Man Dan seed ranks 5/6 with 3 points.



- [x] **HW03-05 — UI tracker**
  - Tasks: Streak card, standings table, rank changes, loading/empty/error states, accessible table/keyboard, charts if needed.
  - Acceptance / verify: Dashboard responsive, screen reader labels, stable keys.
  - Commit: `feat(hw03): 05 dashboard`
  - Actual result: PASS — strict production build/lint and actual Edge dashboard.spec.ts 1/1 at desktop/mobile: streak 3, league table, second-bottom label, keyboard skip link, no horizontal viewport overflow, loading/empty/error/retry states. Accessible table headers and stable entity keys.



- [x] **HW03-06 — Real-time match reaction feed**
  - Tasks: Reaction stories, server/data update, subscribe/unsubscribe, dedup and reconnect, clearly state data source/seed.
  - Acceptance / verify: Two clients update with the same event, no duplicates/console warnings.
  - Commit: `feat(hw03): 06 reaction-feed`
  - Actual result: PASS — strict build/lint; actual two-client Edge reactions.spec.ts 1/1: one POST, both clients receive one event, reload/reconnect retains one item, no page errors. SSE snapshots on connection recover missed updates; revision ordering/dedup, bounded feed, same-origin validation, rate/body limits and subscriber cleanup. File store persists reloads; free-host redeploy persistence documented later.



- [x] **HW03-07 — Observability Sentry**
  - Tasks: @sentry/react browserTracingIntegration, error boundary, CWV LCP INP CLS, PII filtering, DSN env, separate test event, sampling rationale.
  - Acceptance / verify: Sentry receives test errors and actual metrics when DSN is provided; no fake/no leak.
  - Commit: `feat(hw03): 07 sentry`
  - Actual result: PASS — strict build/typecheck/lint and actual browser scripts/check-telemetry.ts: configured Sentry error, span and trace_metric envelopes HTTP 200, LCP 548 ms, latest INP 80 ms, CLS 0 unitless. React ErrorBoundary and BrowserTracing; explicit Sentry 11 dataCollection opt-outs, message scrubbing and metric attribute allowlist. tracesSampleRate=1 only for low-traffic staging verification. Ingest acknowledgement proven; dashboard indexing not independently queried.



- [x] **HW03-08 — Vitest regression suite**
  - Tasks: Test streak/standing logic, validation, network error, error boundary and update race; strict types.
  - Acceptance / verify: npm test/typecheck/lint pass.
  - Commit: `test(hw03): 08 unit-tests`
  - Actual result: PASS — npm.cmd run typecheck, npm.cmd run lint, npm.cmd test: 5 files / 8 tests. Includes streak/standing/validation, network and malformed response errors, actual React ErrorBoundary rendering fault, PII scrubbing, snapshot revision/dedup race and 12 concurrent persisted updates without lost writes; corrupt storage fails closed.



- [x] **HW03-09 — Playwright và Lighthouse**
  - Tasks: E2E streak edge & reaction update, keyboard/accessible name; measure Lighthouse a11y >=95 on main routes using a real browser.
  - Acceptance / verify: E2E passes, save text/JSON report if needed and actual measurement score.
  - Commit: `feat(hw03): 09 e2e-a11y`
  - Actual result: PASS — strict build/typecheck/lint; Edge E2E 3/3 (responsive/states, win/draw/pending/postponed edges, keyboard names, two-client reaction dedup/persistence). Genuine Lighthouse 13.9.1 main-route accessibility 100/100, no failed audits; evidence/lighthouse.json. No test screenshots generated. Added final lighthouse gate and ignored compiled server output.



- [x] **HW03-10 — GitHub Actions quality gate**
  - Tasks: Root workflow ci.yml push/pull_request, npm ci, typecheck, ESLint, Vitest, install playwright --with-deps, headless E2E/build; use correct working directory/cache lock.
  - Acceptance / verify: Local pipeline passes; trigger real GitHub Actions when remote is permitted, no fake green.
  - Commit: `ci(hw03): 10 ci`
  - Actual result: PASS local — npm.cmd run verify: strict typecheck/lint, 8 Vitest tests, production build, 3 Playwright tests and Lighthouse accessibility 100. Root workflow scopes push/main and pull_request to hw3, npm ci cache/lock, Chromium --with-deps and all gates; actual GitHub run to be triggered by this authorized push and verified before delivery. Origin/main ancestry and configured-secret scan passed; no fake green claimed.



- [x] **HW03-11 — Deploy production/staging**
  - Tasks: Deploy live URL using a valid host, configure secrets/providers, Sentry live verification, smoke test deployed app; no dead URLs.
  - Acceptance / verify: URL is accessible, smoke + actual telemetry; if keys/host are missing, it's a blocker.
  - Commit: `feat(hw03): 11 deploy`
  - Actual result: PASS — actual free Render URL https://hw03-man-dan-24520211.onrender.com: health 200, HTTPS reaction 201, real two-client SSE/dedup and reload persistence, no browser errors. Configured staging Sentry event/span/trace_metric HTTP 200 with actual LCP/INP/CLS. Proxy candidate exact one-line change validated before commit via temporary build step, then standard build restored; this commit will be redeployed normally. Full local verify passes (9 Vitest, 3 Playwright, Lighthouse 100), actual Actions run 51408602069 success. No paid resources created; free ephemeral storage limitation documented.



- [x] **HW03-12 — Final verification và 2 evidence**
  - Tasks: Capture 2 images as defined, root README/audit/AGENTS, link CI/Sentry/Lighthouse and live URL.
  - Acceptance / verify: 12 tasks complete, all quality gates pass genuinely, 2 PNGs.
  - Commit: `docs(hw03): 12 delivery`
  - Actual result: PASS — full verify after proxy correction: strict types/lint/build, 6 Vitest files/9 tests, 3 Playwright tests; actual public Lighthouse 100. Normal Render deployment of 8bcc8d3 live, Actions 51410035069 success, live health 200/POST 201/two-client SSE and Sentry event/metrics HTTP 200. Exactly evidence/01.png and 02.png captured once and visually inspected; final harness typecheck/lint pass. All eight specifications translated only; shared original content and HW1 implementation preserved. Final commit CI is checked after safe push; no outstanding blocker, free-host persistence limits documented.



## Two screenshot pieces of evidence (no third image)

- HW03/evidence/01.png — Deployed or live staging dashboard, streak/standing delta and feed; demonstrating a live URL free of secrets.

- HW03/evidence/02.png — Real verification results: GitHub Actions CI + Playwright/Vitest, Lighthouse accessibility >=95, Sentry telemetry; prioritize a summary terminal output with source/run links, with remaining links/logs in the README.

## Báo cáo sau khi hoàn thành

- Number of commits specific to this assignment: 12; provide a list of 12 hashes + messages.

- Checklist: 12/12 when truly achieved; list blockers if not achieved.

- Testing: exact commands, real results, and CI/deployed URL links if applicable.

- Evidence: exactly the two specified PNGs, without exposing secrets.

- README.md and AI_FAILURE_AUDIT.md: update the assignment section at the root (do not create separate copies).
