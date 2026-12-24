# MINIPROJECT — S3T Pulse — Verified Civic & Media Hub

**Source:** Lab 6 Web (1).pdf, slides 40–45; references 3, 18–21, 29–34.

**Directory:** `MINIPROJECT/` in the common repo; this file is located at `MINIPROJECT/taskdecomposition.md`.

## Prompt to send to Codex (copy sentence unchanged)

Carefully read MINIPROJECT/taskdecomposition.md (if currently in the MINIPROJECT directory, read taskdecomposition.md) and execute ONLY the MINIPROJECT – S3T Pulse — Verified Civic & Media Hub task in the exact order of all 12 tasks; write all code from scratch, closely following the slides and acceptance criteria, update the checkboxes/results immediately upon completing each task, then create exactly 1 commit per the corresponding message (exactly 12 in total), take only exactly 2 real screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other projects; perform practical testing and report blockers if permissions/keys are missing instead of mocking results, push normally to the correct branch of the repo https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW when safe (no force/merge), report the hash, testing, and final evidence.

## Scope and Project Criteria

A new child monorepo in MINIPROJECT/, do not copy code from other Labs/HW/Bonus. Integrate track A social evidence + Handcam Reels/telemetry/petition and track B FC streak/standing/reactions; web/API/Mongo/Pusher/direct upload, WebMCP browser + MCP developer agent, CI/Sentry/deploy. PostgreSQL/Prisma optional per slide 42; Redis/bonus remote reviewer not mandatory. Neutral demonstration content, fictional/seed with labels; no accusations against real people, no unlicensed copyrighted clips. Choose Cloudinary; do not send binary media via API RAM; verify auth, schema/limits, URL. Root repo contains shared README/audit/AGENTS and workflow .github/workflows/miniproject-ci.yml; child monorepo has npm workspaces if appropriate, lockfile, tests/e2e. Establish M1 days 1–3, M2 days 4–7, M3 days 8–11, M4 days 12–14 per slide 43 but 12 commits grouped by actual tasks.

Security version exception approved by the user (2026-12-24): Mongoose 9.13.6 replaces specified Mongoose 8 because latest 8.24.15 still has critical transitive MongoDB driver advisories. Node.js 24.22 meets >=20.19. Preserve every other criterion; verify audit, strict types, lint, build and related tests in task 03. No audit fix --force or unrelated upgrade.

## Mandatory Execution Rules (applicable to all 12 tasks)

- Single repo: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and branch before working; do not init another repo, do not create nested Git, do not clone or copy old Lab source, old Exercise or other HW/Bonus. Write all necessary modules for this assignment completely from scratch.
- Only modify the current lesson directory and necessary shared files at the root. Preserve the user's and other lessons' work/commits. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documents. Do not change the remote on your own. If there are conflicting uncommitted changes from the user, stop and ask.
- Each lesson is independent, with its own package/config, appropriate lockfile, and running instructions in the root README. Use React 19/createRoot, strict TS (no 'any' to bypass errors), Zod, Express 5/Mongoose 8 when in scope; check package versions and actual APIs before installing. Do not use deprecated/fake APIs; if the version listed in the slides is unavailable or conflicts, document the evidence and request approval for a compatible approach if it changes grading requirements. Do not disable strict mode, do not skip tests, do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 lessons. Create them if they do not exist, or add/update a dedicated section by lesson ID if they do, without overwriting other sections. The README must include architecture, setup/run/test procedures, environment variables (no secret values), actual results, paths to 2 pieces of evidence, deploy URL when required, and limitations. The audit log must only record actual AI errors: date, prompt, incorrect output, cause, fix, and verifying commit/test; do not invent errors to meet quotas. If no errors have been encountered, explicitly state that no errors have been recorded; do not treat this as fake audit evidence.
- Use a shared `AGENTS.md` at the root if required by the prompt/governance (create if missing; add task-specific rules); do not duplicate README/audit in subfolders. Have a `.env.example` without secrets in individual app configs if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, URLs. Do not ask users to send keys via chat; use local env/secret stores and only ask when configuration actions are needed. Limit uploads, auth, schemas, agent approvals according to the prompt.
- Each task is a **true unit of work** and corresponds to **exactly one commit**, totaling 12 commits (including docs/test/evidence, excluding history of other assignments). Do not make empty or fake split commits; do not create merge commits just to reach the count. Record the starting HEAD; if a task was previously done, check logs and status, continue from the correct uncompleted commit without repeating. Only stage paths/files belonging to the task; check appropriate diffs and tests, immediately update the `[x]` checklist box along with actual execution results (command + pass/fail/blocked, do not fill in the hash of the commit itself before committing), then commit with the specified message. After committing, check the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add a hash. **Do not mark as Done if acceptance criteria are not met.**
- Need to confirm integration/QA criteria that require credentials by running live. Test fixtures/mocks are allowed for automated unit/E2E if clearly documented, not replacing real service demos when requested. Stop if credentials are missing or account/deploy operations require the user; do not fabricate live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, verify clean build, typecheck, lint, and related tests; for the first task without a complete pipeline, use appropriate testing.
- Only **2 actual screenshot evidence images for this task**, saved correctly as `evidence/01.png` and `evidence/02.png` inside the task directory. Capture the actual interface/terminal/GitHub state, do not use staged images or modified results. Use a terminal/dashboard that can display multiple checks on a single screenshot without exposing secrets. Do not save additional test artifact screenshots to Git. Text logs/test reports or CI links can be saved if needed to prove remaining criteria.
- Work sequentially task by task; absolutely do not run all 8 exercises simultaneously. After task 12, verify 12 commits specific to the exercise, 2 PNGs, checklist with all 12 items, root README/audit keeping other exercises' content, clean working tree regarding the exercise scope. Report the hash of the 12 commits + pass/fail, 2 image paths, live URL if any, blockers. Do not push when remote/branch is unconfirmed or has conflicts; if push is authorized from the prompt, push the current working branch normally (no force). GitHub Actions prioritize running via PR/real push; do not self-merge PRs. If CI must be checked before task 12, push existing commits to the correct safe branch, then verify the final commit after pushing; if it fails, report a blocker instead of adding commits outside the 12 or modifying history.


## Checklist 12 task / 12 commit

Each task line is one commit; append actual results under the task before committing.

- [x] **MINIPROJECT-01 — M1: monorepo and app shell**
  - Tasks: apps/web, apps/api, packages/mcp-audit, tests/e2e; Vite React 19/createRoot TS strict no any, Zod, responsive landmarks, CSS grid/flex/container queries, 44px controls, theme tokens.
  - Acceptance / verify: Workspace build/typecheck, accessible shell, root governance baseline.
  - Commit: `chore(miniproject): 01 foundation`
  - Actual result: PASS — npm.cmd run build (strict web/API/workspaces), lint, audit (0 vulnerabilities after removing blocked unused Mongo dependency), actual Edge shell.spec.ts 1/1 desktop/mobile landmarks and keyboard skip link. Fresh npm workspaces and root governance; local service config remains ignored. No Exercise or completed source changed.



- [x] **MINIPROJECT-02 — M1: router, Split Context and forms**
  - Tasks: React Router v7 /dossier/:id, /tracker, feed; Split Context pure useReducer, FormContext synchronized fields, derived filters, request AbortController cleanup, keyboard navigation, native dialog.
  - Acceptance / verify: Routing/forms/filter/state isolation, no stale response, keyboard tests.
  - Commit: `feat(miniproject): 02 routing-state`
  - Actual result: PASS — strict typecheck/lint; state.test.tsx 2/2 (pure reducer, dispatch context isolation, stale-response rejection and abort cleanup); actual Edge routing.spec.ts 1/1 routes/dossier, derived filters, synchronized FormContext fields, native dialog Escape and labeled local preview. Backend publication is intentionally gated until verified auth exists.



- [x] **MINIPROJECT-03 — M1: backend/data/auth boundaries**
  - Tasks: Express 5, Mongo Post/Reel/Streak schemas, timestamps/index createdAt/clientRequestId, CRUD typed/Zod all network boundaries, Firebase v10+ Bearer all mutations, safe 401/400 errors.
  - Acceptance / verify: Real DB, model/index tests, unauthorized mutation denied.
  - Commit: `feat(miniproject): 03 api-data-auth`
  - Actual result: PASS: exact approved Mongoose 9.13.6, Node 24.22 engine compatible; audit 0 vulnerabilities; strict typecheck, lint and production build; live Mongo/Firebase test 1/1, real unique indexes/timestamps, six simultaneous UUID requests one row, ownership CRUD/401/400/409, manager-only streak. Separate local replica set and temporary test resources cleaned.



- [x] **MINIPROJECT-04 — M2: direct signed media**
  - Tasks: Authenticated POST /api/v2/media/sign, Cloudinary upload direct from browser native FormData with progress/abort/error, no media through backend RAM; validate size/MIME/HTTPS provider URL, no secrets.
  - Acceptance / verify: Actual provider upload then URL persistence; auth/invalid guard verified.
  - Commit: `feat(miniproject): 04 signed-media`
  - Actual result: PASS: strict types/lint; live Edge/Firebase/Cloudinary direct-upload browser test 1/1, provider-queried canonical URL and exact byte count persisted; 401, invalid MIME/size/extra signing parameter and unknown grant denied. Controlled pending-network cancellation leaves no second verified attachment. Temporary test assets/users/database cleaned.



- [x] **MINIPROJECT-05 — M2: Social Evidence + Reels**
  - Tasks: Stories, evidence dossiers, post cards semantic buttons/accessibility, 60fps Handcam POV video using own/allowed clip, requestAnimationFrame telemetry HUD, adaptive media cleanup, no fake FPS claims.
  - Acceptance / verify: Reels playback and HUD actual frame measurement on test device; dossier and feed interactive.
  - Commit: `feat(miniproject): 05 track-a`
  - Actual result: PASS: strict types/lint; real Firebase story publication, direct Cloudinary video upload, verified owner reel attachment, Mongo reload and provider playback browser test; playback/HUD test 1/1 and routing test passed. Original VP9 360-frame/6-second 60 fps source verified by container reader. Actual rAF/decoded samples recorded locally; pause/visibility/offscreen/unmount cleanup, mobile no overflow. No playback-rate guarantee.



- [x] **MINIPROJECT-06 — M2: FC tracker and reactions**
  - Tasks: Consecutive losing streak pure calculation, second-from-bottom standings delta, post-match stories/reaction feed; synthetic match seed labeled, tests win/draw/pending/ties.
  - Acceptance / verify: Tracker correct on edge cases, route responsive.
  - Commit: `feat(miniproject): 06 track-b`
  - Actual result: PASS: strict types/lint; pure football tests 2/2 for latest finals, win/draw reset, pending, duplicates, deterministic ties, second-bottom and delta; responsive Edge tracker/reaction-auth guard test 1/1; real Mongo/Firebase API tests 2/2 include persisted authenticated football reaction. Fixtures explicitly simulated.



- [x] **MINIPROJECT-07 — M2: atomic petition and realtime**
  - Tasks: Mongo atomic $inc petition counter with guarded idempotency, Change Streams fullDocument -> Pusher, update both track feeds, delta dedup/reconnect cleanup and optimistic reconcile.
  - Acceptance / verify: Concurrent petition increments correct, two clients update exactly once.
  - Commit: `feat(miniproject): 07 realtime`
  - Actual result: PASS: strict types/lint; real Mongo/Firebase API tests 3/3 include 30 concurrent petition requests -> exactly two signatures for two accounts; reconciliation unit test 1/1 for duplicate/reversed/stale HTTP/delta/snapshot orders; live Edge two-browser Mongo Change Streams fullDocument -> Pusher test 1/1, both tracks, petition replay 200 unchanged, offline edit/reconnect/reload convergence. All temporary test users/databases cleaned.



- [x] **MINIPROJECT-08 — M3: browser WebMCP**
  - Work: Browser tools for user-guided dossier/filter/interaction, requestUserInteraction consent for mutations, public/llms.txt discoverability; validate typed input/output, user approval denied no changes; real supported WebMCP environment or documented blocker.
  - Acceptance / verify: Browser WebMCP client discovers and calls tools, explicit deny/approve tests.
  - Commit: `feat(miniproject): 08 webmcp`
  - Actual result: PASS — strict typecheck/lint; real native Edge 159 WebMCP discovery/execute browser test 1/1, schemas and llms.txt, deny unchanged and approved exact filter/draft. Uses current document.modelContext via lifecycle hook; legacy requestUserInteraction was removed from native callback, so a documented application-owned native-dialog consent bridge enforces deny/Escape/abort/timeout. No fake native API or silent publication.



- [x] **MINIPROJECT-09 — M3: custom MCP + bounded ToolLoopAgent**
  - Work: Fresh MCP dev QA server v2, scan secrets, Playwright audit route, propose a11y patch gated human approval, structuredContent/isError, stopWhen cap 15 and stdio safe logs, root AGENTS scopes.
  - Acceptance / verify: MCP integration actual tools, read-only scan, denied no writes, approved controlled patch, cap tests.
  - Commit: `feat(miniproject): 09 dev-agent`
  - Actual result: PASS: strict typecheck/lint and compiled QA package; actual MCP v2 integration tests 3/3, redacted bounded scan, fixed-route Playwright/axe before/after, denied/no-write, controlled host-approved patch, stale/expired/replay/junction denial; SDK model loop exactly 15 steps and continuation refused. Real configured Gemini -> actual MCP scan completed 2 steps, stop, no tool errors. Interactive CLI approval fails closed unattended; no fabricated human consent.



- [x] **MINIPROJECT-10 — M4: testing and accessibility**
  - Work: Vitest strict contracts, E2E route/auth/upload/counter/realtime/tracker/agents, WCAG AA 44px, keyboard, contrast, Lighthouse >=95 measured; verify frame perf real.
  - Acceptance / verify: Full local typecheck lint build Vitest Playwright pass; actual Lighthouse score.
  - Commit: `test(miniproject): 10 testing`
  - Actual result: PASS full local npm run verify: strict types, lint, 6 Vitest files/12 tests, production web/API/MCP builds, 8 Edge E2E and actual Lighthouse 13.9.1 accessibility 100; WCAG AA axe/keyboard/44px/mobile checks. Actual video and two-browser realtime JSON reports preserved. Three isolated UI read-fixture tests then reran 3/3 with types/lint; live-service tests unchanged. No PNG captured prematurely.



- [x] **MINIPROJECT-11 — M4: CI/Sentry/live deployment**
  - Work: Root miniproject-ci.yml with workspace typecheck, lint, Vitest, Playwright headless, build; Sentry errors/CWV LCP INP CLS; deploy live staging and verify telemetry.
  - Acceptance / verify: Actual CI run, accessible URL, observed Sentry event/CWV; blockers explicit.
  - Commit: `feat(miniproject): 11 ci-deploy`
  - Actual result: PASS actual GitHub Actions run51474355026 on b8abd4b: strict typecheck/lint,12 Vitest, production build,8 headless E2E, actual Lighthouse13.9.1 accessibility100. Shared root launcher correction is in Bonus2 bootstrap, no extra commit or Mini source change. Matching Free Render deploy dep-dcm6i0qjnfac73cksdp0 is live at https://miniproject-s3t-pulse-24520211.onrender.com; actual Atlas/Firebase/API/Pusher browser smoke401/201/201/200/204 passes and owned temporary data was cleaned. Fresh staging Sentry event552e2768fcd34ec49c64cb8157df82bc/event and CWV acknowledgements200, measured LCP836ms/INP96ms/CLS0 under explicit controlled80ms click; privacy fixture redacted. Protected HW3 Render configuration unchanged.



- [x] **MINIPROJECT-12 — M4: evidence and final documentation**
  - Work: Capture exactly 2 images; root README architecture, six Lab traceability, CI/run URL, setup, optional PG status; AI_FAILURE_AUDIT and AGENTS shared; final verify.
  - Acceptance / verify: All 12 tasks complete, 2 real PNG images, no leak/legacy, rubric 4x25 and security gates covered.
  - Commit: `docs(miniproject): 12 delivery`
  - Actual result: PASS exactly12 prescribed Mini commits retained; local full verification12 unit/8 Edge E2E/Lighthouse100 plus actual green CI/live matching deploy. Exactly two genuine visually inspected staging/DevTools PNGs captured, no image editing. Root six-Lab/rubric/setup/security/agent/audit docs preserved and acceptance results appended. User-approved remaining docs/checklist/evidence follow-up is in Bonus4 delivery only; Mini source frozen after b54602a.



## Two screenshot evidence (no third image added)

- MINIPROJECT/evidence/01.png — Real staging app, dashboard displays both track A and B (Reels/telemetry/petition + streak/standings/reactions), real URL.

- MINIPROJECT/evidence/02.png — Real consolidated verification: two agents and approval/CI/E2E, Lighthouse accessibility >=95, Sentry CWV; additional links/reports in root README.

## Completion report

- Number of commits for the assignment: 12; provides a list of 12 hashes + messages.

- Checklist: 12/12 when genuinely achieved; list blockers if not achieved.

- Testing: exact commands, real results and CI link/deployed URL if applicable.

- Evidence: exactly the two PNGs mentioned, no secrets exposed.

- README.md and AI_FAILURE_AUDIT.md: update the assignment section at the root (do not create a separate version).
