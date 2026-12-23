# HW02 — Custom MCP Server & QA Agent

**Source:** Lab 6 Web (1).pdf, slides 20, 31; references 3, 17–18, 26–29, 33.

**Directory:** `HW02/` in the common repo; this file is placed at `HW02/taskdecomposition.md`.

## Prompt to send to Codex (copy verbatim)

Read HW02/taskdecomposition.md carefully (if you are currently in the HW02 directory, read taskdecomposition.md) and then execute ONLY the HW02 assignment – Custom MCP Server & QA Agent in the order of all 12 tasks; write all code completely from scratch, stick to the slides and acceptance criteria, update checkboxes/results immediately upon completing each task, then create exactly 1 commit per corresponding message (exactly 12 in total), take only exactly 2 real screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other assignments; perform actual testing and report blockers if permissions/keys are missing instead of mocking results, push normally to the correct branch of the repo https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW when safe (no force/merge), report the hash, testing, and final evidence.

## Scope and Assignment Criteria

Build a custom MCP dev toolkit with exactly three tools: scan_env_secrets, audit_wcag_route, propose_a11y_patch; ToolLoopAgent limited to 15 steps, human approval for all write operations. Choose stdio for simplicity, logs to stderr, JSON-RPC to stdout; no need for Streamable HTTP if using stdio. Create a new small web fixture with intentional a11y errors, separate from the main source, and test with a real browser. Do not copy EX2. If the slide SDK does not support APIs like the template, cross-reference documentation/existing types and note the differences; do not replace with a fake loop.

## Mandatory execution rules (applies to all 12 tasks)

- Single repo: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and branch before starting; do not init another repo, do not create nested Git, do not clone or copy source from old Labs, old Exercises, or other HW/Bonus. Write all necessary modules for this assignment completely from scratch.
- Only modify the current assignment directory and necessary shared root files. Preserve the user's and other assignments' work/commits. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documentation. Do not arbitrarily change remote. If there are conflicting uncommitted changes from the user, stop and ask.
- Each assignment is independent, with proper package/config, lockfile, and running instructions in the root README. Use React 19/createRoot, TS strict (no 'any' to bypass errors), Zod, Express 5/Mongoose 8 when applicable; check package versions and actual APIs before installing. Do not use deprecated/fake APIs; if the version stated in the slide is unavailable or conflicts, document the proof and request approval for a compatible approach if it changes grading requirements. Do not disable strict mode, do not skip tests, do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 assignments. Create if not present; if present, add/update a dedicated section by assignment ID without overwriting other sections. The README must include architecture, setup/run/test instructions, environment variables (no secret values), real results, paths to 2 pieces of evidence, deploy URL when required by the prompt, and limitations. The audit log must record only actual AI errors: date, prompt, incorrect output, cause, fix, and verifying commit/test; do not invent errors to meet a quota. If no errors have been encountered, state clearly that no errors have been recorded, and do not consider this as fake audit evidence.
- Use a common `AGENTS.md` at the root if required by the prompt/governance (create if not present; add assignment-specific rules); do not duplicate README/audit in subdirectories. Have a `.env.example` free of secrets in each app's configuration if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, URLs. Do not require users to send keys via chat; use local env/secret store and only ask when configuration action is needed. Limit uploads, auth, schema, and agent approval according to the prompt.
- Each task is a **true unit of work** and corresponds to **exactly one commit**, totaling 12 commits (including docs/test/evidence, excluding other lesson histories). No empty or artificially split commits; no generated merge commits just to reach the count. Record the starting HEAD; if a task was previously performed, check the log and status, continue from the correct unfinished commit, without repeating. Only stage paths/files belonging to the task; check appropriate diff and tests, immediately update the checklist box `[x]` along with the actual run result (command + pass/fail/blocked, do not fill in the hash of that commit itself before committing), then commit with the specified message. After committing, check the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add a hash. **Do not mark as Done if acceptance is not met.**
- Integration/QA criteria requiring credentials must be confirmed via actual execution. Test fixtures/mocks are allowed for automated unit/E2E if clearly documented, and do not replace real service demos when requested. Stop if credentials are missing or account/deploy actions require the user; do not fabricate live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, verify clean build, typecheck, lint, and related tests; for the first task where the pipeline is not yet fully available, use appropriate testing.
- Only **2 actual screenshot evidence images for this assignment**, saved correctly as `evidence/01.png` and `evidence/02.png` inside the assignment folder. Capture the actual interface/terminal/GitHub state, do not use staged images or modified results. Use a terminal/dashboard that can display multiple checks on a single screenshot, without exposing secrets. Do not save extra test artifact screenshots to Git. You can save logs/test reports as text or CI links if needed to prove the remaining criteria.
- Work sequentially task by task; absolutely do not run all 8 assignments at the same time. After task 12, verify the 12 commits specific to the assignment, 2 PNGs, checklist with all 12 items, root README/audit keeping other assignments' content, working tree clean for the assignment scope. Report back the 12 commit hashes + pass/fail, 2 image paths, live URL if any, blockers. Do not push when the remote/branch is unconfirmed or has conflicts; if pushing is authorized from the prompt, push the current branch normally (no force). GitHub Actions prioritize running via real PR/push; do not merge PRs yourself. If you must check CI before task 12, push the existing commits to the correct safe branch, then verify the final commit after pushing; if it fails, report a blocker instead of adding commits outside the 12 or modifying history.


## Checklist 12 task / 12 commit

Each task line is a commit; append actual results under the task before committing.

- [x] **HW02-01 — Initialize MCP TypeScript project**
  - Tasks: Node/TS strict, scripts, MCP server v2 per compatibility proposal, Zod, Playwright, AI SDK; env example for provider; independent fixture.
  - Acceptance / verify: Build/typecheck and smoke test process runnable.
  - Commit: `chore(hw02): 01 bootstrap`
  - Actual results: PASS — npm.cmd run build (strict TS), npm.cmd run lint, npm.cmd test -- tests/bootstrap.test.ts (1/1), from hw2. MCP server/client 2.6.0 and AI SDK 7 installed; npm audit 0 vulnerabilities. Starting HEAD c08c5b0. Actual directory/spec filename retained per user override.



- [x] **HW02-02 — MCP server/stdio protocol**
  - Tasks: registerTool, StdioServerTransport, log stderr, clean JSON-RPC stdout; input/output schemas, structuredContent, isError, tool annotations.
  - Acceptance / verify: MCP client performs initialize/list tools, parses envelope without errors.
  - Commit: `feat(hw02): 02 server`
  - Actual results: PASS — npm.cmd run build; npm.cmd run lint; npm.cmd test -- tests/server.test.ts tests/bootstrap.test.ts (2/2). Real MCP v2 client initialized stdio, parsed structured recoverable error and listed exactly three schema/annotation-bearing tools. Diagnostic output stderr only; unimplemented tool behavior explicitly reports unavailable.



- [x] **HW02-03 — Tool scan_env_secrets**
  - Tasks: Read-only AST + regex, scan source/config/env in allowed root; block traversal/symlink escapes, exclude node_modules/git; detect unignored .env, mask dummy tokens.
  - Acceptance / verify: Test detects synthetic key, clean case, traversal denied; does not print real secret.
  - Commit: `feat(hw02): 03 secret-scan`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/scan.test.ts (1 integration case covering clean, AST/regex synthetic key masking, exposed env, excluded dependencies, traversal and actual junction escape denial). Outputs contain only paths/line/kind and redacted values.



- [x] **HW02-04 — Create web fixture for a11y testing**
  - Tasks: New page including unlabeled button, form missing label, broken heading and clean page; local route, test fixture is marked.
  - Acceptance / verify: Playwright runs broken page and clean page; fixture is not deployed as a real app.
  - Commit: `feat(hw02): 04 fixture`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/fixture.test.ts (actual Edge rendered broken unlabeled button/input/heading and clean control route). Independent local-only test fixture; not a deployed application.



- [x] **HW02-05 — Tool audit_wcag_route**
  - Tasks: Headless Playwright accessibility tree/ARIA snapshot version-compatible, checks label/button/heading and a11y checks; local/test URL allowlist, timeout, browser close finally, count+violations.
  - Acceptance / verify: Real route audit tool correctly detects errors, invalid URL/timeout has isError.
  - Commit: `feat(hw02): 05 wcag-tool`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/audit.test.ts (2/2). Real Edge+axe finds button-name, label and heading-order defects; clean route has zero violations. ARIA snapshot returned; nonallowlisted URL and timeout produce recoverable isError; browser closes finally.



- [x] **HW02-06 — Tool propose_a11y_patch**
  - Task: Generate unified diff for identified error; do not auto-write when preview-only; controlled apply to allowlist path, check diff/hashes, prevent traversal, mark mutating.
  - Acceptance / verify: Preview test does not change disk, approved apply fixes correct fixture, outside path is blocked.
  - Commit: `feat(hw02): 06 patch-tool`
  - Actual result: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/patch.test.ts (2/2). Preview is read-only unified diff; default apply denied; controlled approved fixture applies exact checked bytes once. Unknown/stale proposal and outside path denied. File identity and before/after hashes checked.



- [x] **HW02-07 — Human approval end-to-end**
  - Task: Connect approval via AI SDK correct API; deny/cancel does not write; approval attached to specific patch, no bypass via MCP entrypoint, timeout fail closed.
  - Acceptance / verify: Deny test does not change file, approved patch changes correct file, stale/invalid approval is blocked.
  - Commit: `feat(hw02): 07 approval`
  - Actual results: PASS — strict typecheck, lint and approval.test.ts 2/2. Actual AI SDK ToolLoopAgent interrupts apply; absent/denied/mismatched/expired or consumed grants fail closed, exact one-use host grant applies fixture; timeout denies. No approval-issuing MCP tool.



- [x] **HW02-08 — ToolLoopAgent bounded**
  - Tasks: MCP client/adapter registers 3 tools, stopWhen isStepCount(15) or equivalent verified, approval tool mutating, provider key from env.
  - Acceptance / verify: Actually run agent with real configured model when needed; deterministic 15-step cap test, no automatic writing.
  - Commit: `feat(hw02): 08 agent`
  - Actual results: PASS — strict build and lint; agent.test.ts 1/1 executes actual ToolLoopAgent against deterministic provider, exactly 15 MCP calls/model steps then refuses continuation. Configured live Gemini completed real MCP scan in 2/15 steps. Exactly three tools; signed approval requests, bounded calls, trusted-host one-use grants, noninteractive default deny.



- [x] **HW02-09 — Repo administration**
  - Tasks: Root AGENTS.md: setup, strict, allowed paths, no secret, approval/transport, verify commands; describe permissions and security boundaries.
  - Acceptance / verify: AGENTS has rules per assignment, no duplicate docs; security tests.
  - Commit: `feat(hw02): 09 governance`
  - Actual result: PASS — strict typecheck/lint; governance and secret-scan tests 2/2 verify ignored credentials/reference/control state, no forbidden tracked paths, bounded cleanup and real junction denial. Root AGENTS documents host approval trust boundary, 15-step budget and reproducible commands.



- [x] **HW02-10 — Test MCP contract and errors**
  - Tasks: Integration via stdio client, list/call all 3 tools, Zod bad input, structured outputs, recoverable isError, stderr/stdout separation.
  - Acceptance / verify: Vitest protocol/tests pass, process teardown.
  - Commit: `test(hw02): 10 protocol-tests`
  - Actual result: PASS — strict build/lint; protocol.test.ts 1/1 real stdio initialize/list/call all three tools, schema rejection, structuredContent/isError, subsequent recovery, stderr diagnostics and finally client/server teardown.



- [x] **HW02-11 — Test agent and self-healing QA**
  - Tasks: Playwright baseline fixture -> audit -> approve patch -> re-audit, deny path; test cap, failure/timeout, typecheck lint build.
  - Acceptance / verify: Regression suite pass, distinguish live provider from mock test.
  - Commit: `test(hw02): 11 qa-tests`
  - Actual result: PASS — strict typecheck/lint; QA, approval and agent regressions 4/4. Actual Edge+axe baseline defects, denied hash unchanged, controlled exact approval apply then zero-violation reaudit; cancellation/expiry and actual 15-step agent cap. Browser tests serialized because fixture intentionally binds one allowlisted port. Live Gemini separately exercised in task 08.



- [x] **HW02-12 — Evidence and general documentation**
  - Task: Take exactly 2 photos, root README/audit/AGENTS, check end-to-end.
  - Acceptance / verify: 12 tasks complete, 2 real photos, no leak.
  - Commit: `docs(hw02): 12 delivery`
  - Actual result: PASS — npm.cmd run verify: strict build + ESLint + 11 source test files / 14 tests. Exactly two genuine browser DevTools screenshots captured and visually inspected; measured stdio/approval/audit results and verification log saved. Local env/reference/control state ignored, no secrets staged. Live Gemini completed real MCP scan. No HW2 deployment or CI required.



## Two screenshot evidences (no third image added)

- HW02/evidence/01.png — MCP client/terminal showing 2 read-only tools detecting synthetic secret (masked) and real accessibility error on fixture, JSON structured output.

- HW02/evidence/02.png — Agent approval flow (deny does not change file, approve creates/applies checked patch), bounded-loop and regression test pass.

## Post-completion report

- Number of assignment-specific commits: 12; provide a list of 12 hashes + messages.

- Checklist: 12/12 when truly achieved; list blockers if not achieved.

- Testing: exact commands, real results, and CI/deployed URL link if applicable.

- Evidence: exactly the two specified PNGs, no secret leaked.

- README.md and AI_FAILURE_AUDIT.md: update the assignment section at root (do not create a separate copy).
