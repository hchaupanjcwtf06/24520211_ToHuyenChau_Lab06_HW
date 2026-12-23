# Shared homework rules

Work only on the requested exercise and necessary root documentation. Never copy reference source or credentials into Git. `Lab06_24520211/` is an ignored, read-only reference; use only its existing local service configuration when authorized.

HW01 follows `hw1/taskdecomposition.md`: tasks in dependency order, one meaningful commit each, exactly 12 commits, with the specified messages. Update results only after real checks. No sub-agents. Keep React 19, TypeScript strict, Zod, Express 5 and Mongoose 8. Identity comes from verified Firebase tokens. Upload media directly to Cloudinary, never through the API. Keep secrets out of browser bundles and logs.

Use `npm.cmd` on Windows. Run relevant checks per task and the full verification pipeline at completion. Report missing live credentials instead of substituting fixtures. Keep one root README and AI_FAILURE_AUDIT; capture only the two required evidence screenshots at delivery. Never amend, force-push, reset, or change other exercises.

Official directories: hw1, hw2, hw3, bonus1, bonus2, bonus3, bonus4, mini_prj. Actual names override specification path examples. Never rename these directories without explicit user authorization.

User workflow override for all 8 exercises (2026-12-24): external API key, service configuration, account, access and manual-action blockers block only dependent tasks. Record the blocked task, cause and exact user action; continue safe independent tasks, including out of numeric order. Do not stage blocked-task changes with another task, mark incomplete tasks done, or commit completion prematurely. Return to resolve blockers. Stop globally only when no task can safely progress. Keep exactly 12 task commits and 2 real screenshots per exercise. Current implementation scope remains HW1 only.

HW1 verification: from hw1 use npm.cmd run verify for deterministic checks, npm.cmd run verify:final for final deterministic + configured live-service checks, and npm.cmd run check:secrets after building. Evidence capture uses Playwright browser screenshots (including actual DevTools); never manufacture result graphics or include secrets. Exactly evidence/01.png and evidence/02.png are allowed. No hosted deployment is required by the HW1 specification.

Current user authorization (2026-12-24): implement HW2 then HW3, preserving HW1 at c08c5b0 and its files/history. Keep actual hw2/hw3 directory names and their existing specification filenames. Read reference configuration only; never write/install/stage anything inside Lab06_24520211/. Exactly 12 task commits and 2 real screenshots per new exercise; no extra commits. Continue independent work across external blockers and proceed to HW3 if HW2 has no unblocked task left.
