# BONUS03 — Remote MCP PR Reviewer

**Source:** Lab 6 Web (1).pdf, slide 38.

**Folder:** `BONUS03/` in the shared repo; this file is placed at `BONUS03/taskdecomposition.md`.

## Prompt to send to Codex (copy verbatim)

Carefully read BONUS03/taskdecomposition.md (if you are currently inside the BONUS03 folder, read taskdecomposition.md) and then execute EXCLUSIVELY exercise BONUS03 – Remote MCP PR Reviewer in the exact order of all 12 tasks; write all code completely from scratch, adhere to the slides and acceptance criteria, update the checkboxes/results immediately upon completing each task, then create exactly 1 commit with the corresponding message (total of exactly 12), take only exactly 2 actual screenshots, use the shared README.md/AI_FAILURE_AUDIT.md/AGENTS.md at the repo root, do not modify other exercises; perform practical testing and report blockers if permissions/keys are missing instead of mocking results, push normally to the correct branch of the https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW repo when safe (do not force/merge), report the commit hash, testing, and final evidence.

## Scope and criteria of the assignment

Create an independent reviewer using MCP Streamable HTTP stateless, GitHub Actions preview container, Playwright accessibility and Chrome DevTools LCP/INP, Gemini @google/genai Interactions API (verify current package/API upon implementation), Markdown PR findings; no autonomous merge/write main. Workflow root .github/workflows/bonus03-review.yml, do not modify other workflow permissions. Do not expose production secrets to untrusted forks; separate untrusted execution from privileged PR comment, avoid pull_request_target checkout untrusted. Reviewer is read-only source and only comments reviews via narrow-permission job/human review. Use authorized user PR test repo, do not spontaneously open PRs/push if lacking permissions.

## Mandatory Execution Rules (applicable to all 12 tasks)

- Single repo: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Local root by username: `lab06 24520211 hw`. Check `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` and branch before proceeding; do not init other repos, do not create nested Git, do not clone or copy source from old Labs, old Exercises, or other HW/Bonus assignments. Self-write all necessary modules from scratch for this assignment.
- Only modify the current assignment directory and necessary shared root files. Preserve user's and other assignments' work/commits. Do not reset, rebase, force-push, amend, squash, delete data, or overwrite shared documentation. Do not arbitrarily change remotes. If there are conflicting uncommitted user changes, stop and ask.
- Each exercise is independent, with a package/config, appropriate lockfile, and running instructions at the root README. Use React 19/createRoot, TS strict (no 'any' to avoid errors), Zod, Express 5/Mongoose 8 when applicable; check package versions and actual APIs before installing. Do not use deprecated/fake APIs; if the version listed in the slide is unavailable or conflicts, document the evidence and request approval for a compatible approach if it changes the grading requirements. Do not disable strict mode, do not omit tests, and do not fake results.
- Only **one `README.md` and one `AI_FAILURE_AUDIT.md` at the root** for all 8 exercises. Create them if they do not exist; if they do, add/update a dedicated section by exercise ID without overwriting other sections. The README must include architecture, setup/run/test instructions, environment variables (no secret values), actual results, paths to 2 pieces of evidence, deploy URL when required, and limitations. The audit log must only record actual AI errors: date, prompt, incorrect output, cause, fix, and verification commit/test; do not invent errors to meet a quota. If no errors have been encountered, state clearly that no errors have been recorded, and do not treat that as fake audit evidence.
- Use a common `AGENTS.md` at the root if required by the prompt/governance (create if not exists; add rules according to the exercise); do not duplicate README/audit in subdirectories. Have a `.env.example` without secrets in individual app configurations if needed; gitignore `.env`, credentials, node_modules, build/cache. Do not use secrets in bundles, images, logs, commits, URLs. Do not ask users to send keys via chat; use local env/secret store and only ask when configuration actions are needed. Limit upload, auth, schema, agent approval according to the prompt.
- Each task is a **true unit of work** and corresponds to **exactly one commit**, totaling 12 commits (including docs/test/evidence, excluding other assignment history). No empty or artificially split commits; no generated merge commits just to meet the count. Record the starting HEAD; if a task was previously performed, check the log and status, continue from the correct uncompleted commit, without repetition. Only stage paths/files belonging to the task; check appropriate diffs and tests, immediately update the checklist box `[x]` along with real execution results (command + pass/fail/blocked, do not fill in the hash of the commit itself before committing), then commit with the specified message. After committing, check the commit count and record the hash in the final report or the next task, do not create a 13th commit just to add a hash. **Do not mark as Done if acceptance is not met.**
- Need to confirm integration/QA criteria that require credentials by real execution. Test fixtures/mocks are allowed for automated unit/E2E if clearly documented, not replacing real service demos when requested. Stop if credentials are missing or account/deploy operations require the user; do not fabricate live URLs, Lighthouse, Sentry, CI runs, approvals, images, or logs. At a minimum, verify clean build, typecheck, lint, and related tests; for the first task without a complete pipeline, use appropriate testing.
- Only **2 actual screenshot evidences for this task**, saved correctly as `evidence/01.png` and `evidence/02.png` inside the task folder. Capture the actual interface/terminal/GitHub state, do not use staged images or modified results. Use a terminal/dashboard that can display multiple checks on a single screenshot, without exposing secrets. Do not save additional test artifact screenshots to Git. Text-based logs/test reports or CI links can be saved if needed to prove remaining criteria.
- Work on tasks sequentially; absolutely do not run all 8 assignments at once. After task 12, verify the 12 assignment-specific commits, 2 PNGs, a checklist of all 12, keep the root README/audit content of other assignments, and ensure a clean working tree regarding the assignment's scope. Report back the 12 commit hashes + pass/fail, 2 image paths, live URL if any, and blockers. Do not push when the remote/branch is unconfirmed or has conflicts; if pushing is authorized by the prompt, push the current working branch normally (no force). GitHub Actions prioritize running via PR/real push; do not auto-merge PRs. If you need to check CI before task 12, push the existing commits to the correct safe branch, then verify the final commit after pushing; if it fails, report a blocker instead of adding commits outside the 12 or modifying history.


## Checklist 12 task / 12 commit

Each task line corresponds to a commit; append the actual results under the task before committing.

- [x] **BONUS03-01 — Service initialization and fixture preview**
  - Tasks: Strict TS, MCP HTTP SDK, Express/runtime compatible, Gemini SDK, Playwright/DevTools, Dockerfile fixture, env example.
  - Acceptance / verify: Typecheck/build and preview container start.
  - Commit: `chore(bonus03): 01 bootstrap`
  - Actual result: PASS bootstrap acceptance now verified by real corrected Docker CI51518084756 at c5a2a5d: types/lint/tests/build, image build, actual inspected non-root/internal-network/resource-limited container health through bounded loopback proxy and scoped cleanup all pass. Earlier failed host probes retained in audit; approved Pending Verification exception resolved here without extra commit.


- [x] **BONUS03-02 — Stateless POST /mcp**
  - Tasks: Streamable HTTP stateless, JSON-RPC schemas/version/Mcp-Method contract per SDK, no shared session leakage, status codes, structured output.
  - Acceptance / verify: HTTP client initializes/lists/calls following the protocol correctly.
  - Commit: `feat(bonus03): 02 transport`
  - Actual result: PASS actual modern SDK HTTP discovery/list/call, protocol/method/name headers, fresh per-request instances and no session leakage. Includes explicit Docker listener entrypoint and failure diagnostics after real bootstrap CI51517029161 built image but health failed. Task01 remains Pending Verification until corrected actual Docker CI passes; no container success claimed.


- [x] **BONUS03-03 — Zero-trust Origin gate**
  - Task: Explicit Origin allowlist (missing/invalid 403 as requested), local binding 127.0.0.1, verify protocol headers, bounded request + timeout; no secrets logs.
  - Acceptance / verify: Integration 403 missing/wrong Origin and invalid version/method, valid works.
  - Commit: `feat(bonus03): 03 origin`
  - Actual result: PASS actual missing/wrong Origin403, invalid bearer401, invalid protocol/method400, spoofed Host403, oversize413, and valid modern client. Strict loopback binding and bounded requests/deadline retained.


- [x] **BONUS03-04 — Preview container pipeline**
  - Task: Build/start isolated preview for PR with health check, ephemeral no production data/network privileges, deterministic URL, cleanup.
  - Acceptance / verify: Container preview opens, teardown reliably.
  - Commit: `feat(bonus03): 04 preview`
  - Actual result: PASS actual corrected Docker CI51518084756 at c5a2a5d: inspected non-root1000:1000/read-only/cap-drop/no-new-privileges/internal network/memory128MiB/CPU1/PIDs64, host-only bounded loopback proxy health and scoped cleanup. Prior internal health200 but failed published-port runs are retained in the audit.


- [x] **BONUS03-05 — Playwright and DevTools telemetry**
  - Task: Real headless accessibility-tree snapshot; Chrome DevTools trace LCP/INP measured with interaction, handle absent metric honestly; bounded browser cleanup.
  - Acceptance / verify: Audit fixture detects seeded flaw and measures available metrics.
  - Commit: `feat(bonus03): 05 browser-audits`
  - Actual result: PASS real sandboxed Edge accessibility snapshot/axe detects the seeded unnamed button, actual Chrome tracing/LCP/available INP measured. Missing INP stays null. Fixed Node fixture local, actual Docker proof separately in CI; no provider success implied.


- [x] **BONUS03-06 — Expose read-only audit tools**
  - Task: Register snake_case tools for PR/preview a11y/perf, Zod in/out and structuredContent; path/url allowlist, no write/merge tools.
  - Acceptance / verify: List/call via MCP HTTP and invalid input tests.
  - Commit: `feat(bonus03): 06 mcp-tools`
  - Actual result: PASS real authenticated modern MCP HTTP lists/calls read-only PR/accessibility/performance tools with Zod structured output. Invalid arbitrary routes/URLs and missing merge tool rejected; provider failures return isError. PR context is host-selected and explicitly fixture-labeled when local.


- [x] **BONUS03-07 — Gemini reviewer integration**
  - Task: @google/genai Interactions API with actual supported snake_case MCP tool bindings over Streamable HTTP; bounded calls, prompt injection isolation PR data, env key.
  - Acceptance / verify: Run live Gemini audit when key available; deterministic tests separately, no fake claims.
  - Commit: `feat(bonus03): 07 gemini`
  - Actual result: PASS approved separate official SDK stateless2025 Gemini endpoint after actual strict2026 provider HTTP400. Origin/bearer/read-only/body/version/budget/timeout limits remain; strict /mcp unchanged. Native2026 success is not claimed. Real official Interactions call and audit result recorded in gemini-live.json.


- [x] **BONUS03-08 — Generate Markdown review**
  - Task: Structured findings table severity, evidence, route/file reference, regression vs baseline, recommended remediation; sanitize untrusted markdown, human final sign-off, no autonomous merge.
  - Acceptance / verify: Output deterministic test on sample findings, no hidden write.
  - Commit: `feat(bonus03): 08 review-format`
  - Actual result: PASS deterministic structured Markdown finding table: severity/evidence/reference/baseline/remediation, escaped untrusted text, null metrics unavailable, unchecked owner Human Maintainer sign-off. Baseline is a declared fixed reference route, not a historical Git revision.


- [x] **BONUS03-09 — GitHub Actions PR automation**
  - Work: Run isolated preview/tests unprivileged pull_request; read-only reviewer, no secrets forks; privileged comment job only consumes validated safe output, least privilege, human merge gate.
  - Acceptance / verify: Review YAML and permission tests; no pull_request_target checkout untrusted.
  - Commit: `ci(bonus03): 09 workflow`
  - Actual result: PASS workflow/permission/artifact policy tests: trusted-main reviewer, six fixed untrusted preview files fetched without executing PR tools, isolated Docker preview, separate least-privilege workflow_run comment publisher. No fork production secrets, source-write or automatic merge. Owner confirmation/manual merge procedure replaces independent approval by explicit user instruction.


- [x] **BONUS03-10 — Security and behavior regression**
  - Work: Verify Origin, version, read-only, max requests, SSRF/path restrictions, no fork secrets, malformed tool output, timeout; build/typecheck/lint.
  - Acceptance / verify: Suite pass and permission review documented.
  - Commit: `test(bonus03): 10 security-tests`
  - Actual result: PASS security regressions for actual429/deadline abort, malformed provider output, strict Origin/version/tool/SSRF/provenance, whitelisted browser environment and no fork secrets; full types/lint/build/audit0 and related tests recorded. No false AI/human approvals.


- [x] **BONUS03-11 — End-to-end real PR proof**
  - Work: With user permission push/test PR or use existing test PR, real Actions run preview and publish safe review comment; confirm branch protection/human sign-off if permission exists.
  - Acceptance / verify: Actual PR comment and workflow URL; if no scope, report blocker, no fake.
  - Commit: `feat(bonus03): 11 live-pr`
  - Actual result: PASS actual authorized PR#1 into main at20d9079, real isolated-preview CI51518844473 and actual GitHub Actions bot Gemini review comment8022189450 from successful trusted publisher51519014674. Verified downloaded artifact/run/PR/SHA and real official Gemini completed/tool-result provenance. Main requires PR+preview-audit with admins enforced; independent approvals0 by explicit solo-coursework approval. Owner confirmation comment/manual merge remain PENDING, never simulated. Delivery continues on bonus03-human-review; no extra integration commit or AI merge.


- [x] **BONUS03-12 — Evidence and root docs**
  - Work: Capture 2 real screenshots, root README/audit/AGENTS; document transport, threat model, run links, proof.
  - Acceptance / verify: 12 tasks complete, 2 PNGs.
  - Commit: `docs(bonus03): 12 delivery`
  - Actual result: PASS full automated verification: strict types/lint/build,17 tests across13 files and npm audit0, actual Docker CI and official Gemini compatibility, real PR#1/workflow/bot review, actual PR+CI protection and exactly two genuine inspected PNGs. Root docs/audit/governance updated; native2026 success and human approval are not claimed. Owner confirmation comment and manual merge remain pending under the approved solo-coursework procedure. Final delivery uses the twelfth prescribed commit only; post-push CI is checked separately, no extra commit or AI merge.


## Two evidence screenshots (no third image added)

- BONUS03/evidence/01.png — MCP HTTP smoke/security: success valid origin/version, 403 invalid origin; audit preview with real a11y/LCP/INP.

- BONUS03/evidence/02.png — GitHub Actions/real PR showing Markdown review and human review required; run/PR link + security/regression results in root README.

## Completion report

- Number of commits for the assignment: 12; provide a list of 12 hashes + messages.

- Checklist: 12/12 when actually achieved; list blockers if not achieved.

- Testing: exact command, actual results, and CI/deployed URL link if applicable.

- Evidence: exactly the two PNGs mentioned, no secrets exposed.

- README.md and AI_FAILURE_AUDIT.md: update the section at the root (do not create a separate copy).
