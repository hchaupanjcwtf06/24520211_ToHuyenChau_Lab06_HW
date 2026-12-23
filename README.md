# Lab06 homework

Official directories: `hw1`, `hw2`, `hw3`, `bonus1`, `bonus2`, `bonus3`, `bonus4`, `mini_prj`. Actual directory names override examples in specifications. Only HW1 was implemented in this session; other exercises are untouched. Shared rules are in root `AGENTS.md` and actual AI failures in root `AI_FAILURE_AUDIT.md`.

## HW1 — Media Social Platform

Common Ground is a responsive photo feed with curated demo Stories, Firebase login/logout, signed direct Cloudinary uploads, persisted posts, optimistic publication and Pusher insert deltas. All application modules were written anew. Only existing local service configuration was reused from the ignored, read-only `Lab06_24520211/` reference; no reference source or credentials are committed.

React 19/createRoot and Vite render the browser app. Strict TypeScript and shared Zod request/response contracts cover both apps. Express 5 verifies Firebase ID tokens, signs uploads, validates Cloudinary metadata and writes URL-only posts using Mongoose 8. A single MongoDB connection and newest-first/author/idempotency indexes support feed reads and retries. `clientMutationId` is scoped to verified UID; pending cards reconcile with canonical responses or events, and failed requests preserve the draft for retry.

Browser file bytes travel directly to Cloudinary using native FormData/XHR, with progress, cancellation, network/provider errors and handler cleanup. The backend never proxies media. The server-selected author folder, random public ID, no-overwrite setting and allowed formats are signed; callers cannot select signing parameters.

### Setup and run

Use Node 24+ and npm on Windows. From the repository root:

```powershell
cd hw1
npm.cmd ci
Copy-Item .env.example .env
# Configure the local .env without committing it.
npm.cmd run dev
```

In a second terminal, from `hw1`, run `npm.cmd run server`. Browser: `http://127.0.0.1:5173`; API: `http://127.0.0.1:3007`. Vite proxies `/api` to the API. Start your MongoDB service and use a dedicated database (the verified local configuration uses `mongodb://127.0.0.1:27017/hw01`). Firebase Authentication Email/Password must be enabled and an existing account must be available for normal login. `GOOGLE_APPLICATION_CREDENTIALS` must point to a local Admin service-account file outside Git. `.env` and the reference tree are ignored.

| Environment variables | Purpose |
| --- | --- |
| `PORT`, `WEB_ORIGIN` | API port and exact allowed browser origin |
| `MONGODB_URI` | Dedicated MongoDB database |
| `FIREBASE_PROJECT_ID`, `GOOGLE_APPLICATION_CREDENTIALS` | Server Admin verification; private file path |
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` | Public modular Firebase browser configuration |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Server upload signing and resource validation; secret stays server-side |
| `PUSHER_APP_ID`, `PUSHER_KEY`, `PUSHER_SECRET`, `PUSHER_CLUSTER` | Server Pusher publication |
| `VITE_PUSHER_KEY`, `VITE_PUSHER_CLUSTER` | Public browser subscription configuration |

Only `VITE_` configuration enters the browser bundle. Never put a private key, Admin credential or API secret in a `VITE_` variable.

### Verification and evidence

Run from `hw1`:

```powershell
npm.cmd run verify
npm.cmd run verify:final
```

`verify` runs strict typecheck, zero-warning lint, Vitest, controlled Playwright tests and a production build. Browser tests use installed Microsoft Edge (`channel: msedge`), with screenshot/video/trace capture disabled. `verify:final` additionally scans source/bundle secrets and runs real Firebase authentication and real browser upload/post/reload/two-client Pusher checks. Live checks require the configured services, create temporary test accounts/assets/posts and clean up only those resources. Service verification is separate from controlled fixtures; no fixture outcome substitutes for live success.

Deterministic browser fixtures explicitly replace Firebase/Pusher modules and signing/provider/API responses in tests only. They cover keyboard dialog focus, mobile overflow, invalid/oversize files, failed feed/retry, failed signing, pending/rollback, retry identity and duplicate clicks. Axe checks WCAG A/AA rules at 1440px and 390px. Unit/API tests cover schemas, indexes, 400/401/403/413/429 statuses, error sanitization, progress/abort/cleanup and delta reconciliation/teardown.

Final verification on 2026-12-24: PASS — clean npm ci, all 8 final commands, 37 Vitest tests, 5 controlled Playwright tests, real Firebase login/logout, direct browser Cloudinary upload, MongoDB reload persistence and two-client Pusher checks. Typecheck/lint also passed after the evidence-harness readiness correction. Exact command output is stored in [`hw1/evidence/verification.txt`](hw1/evidence/verification.txt).

Exactly two real screenshots are required: [`01.png`](hw1/evidence/01.png), a real signed-in feed after direct upload and publication, and [`02.png`](hw1/evidence/02.png), actual browser DevTools displaying measured API statuses/live metrics and process exit codes. `scripts/capture-evidence.ts` reads actual final verification results, exercises real services, captures those two views, never overwrites an existing screenshot, and can resume only the missing second view after fresh live validation. Numeric live metrics are saved in `hw1/evidence/live-results.json`. No hosted deployment or GitHub Actions run is claimed; neither is required by this task specification.

### Security and limitations

- Mutations require verified Firebase Bearer identity. CORS allows only `WEB_ORIGIN`; Helmet/no-store headers, JSON size limits, strict input schemas and per-UID 20/minute mutation limits are active. Public feed data is intentionally public. Rate limits are in-memory per API process.
- JPEG/PNG/WebP up to 5 MiB are checked in the browser and signing API; provider metadata is checked again before a post is persisted. Cloudinary signatures have the documented 3600-second timestamp window, not a custom short-lived grant. Provider-level enforcement of the 5 MiB limit has **not** been verified; the signature does not bind uploaded bytes to the declared size. Over-policy assets cannot become persisted posts through this API.
- Realtime uses an explicit application event adapter after successful API inserts, rather than MongoDB Change Streams. Direct database writes do not publish. This is not a durable outbox: a failed Pusher publication leaves the post saved; reload recovers missed events. Each event updates local state without a full feed refetch. Cleanup unbinds listeners, unsubscribes and disconnects.
- Dependency audit reports **2 critical entries** through the MongoDB driver bundled with required Mongoose 8.24.15. npm proposes upgrading to Mongoose 9; that major-version change was not authorized or silently applied. The verified connection is local loopback, but no general production-security claim is made.
- Stories and photographic content are neutral demo material, not allegations about real people. Stories are curated examples, not a separate story-publishing feature.

Starting HEAD was unborn `main`; root Git initialization and origin setup were explicitly authorized. There is no separate initialization commit. The checklist records one commit per completed task with the exact required message. All 12 hashes are reported after the delivery commit so its own hash is not invented in advance.

Implementation references: [Firebase password auth](https://firebase.google.com/docs/auth/web/password-auth), [Firebase Admin verification](https://firebase.google.com/docs/auth/admin/verify-id-tokens), [Cloudinary signatures](https://cloudinary.com/documentation/authentication_signatures), [Pusher events](https://pusher.com/docs/channels/using_channels/events/).

Delivery evidence was visually inspected: Cloudinary HTTP 200, post HTTP 201, unauthorized 401, invalid MIME and oversize 400, three received deltas deduplicated to one observer card, zero additional feed reads, persisted after reload and zero successful-app console errors. Both screenshots are genuine browser captures; the first was retained after a later harness readiness failure, and only the missing DevTools view was captured on resume. Temporary live resources were cleaned up. No outstanding service-access blocker remains.

## HW2 � Custom MCP Server & QA Agent
Starting HEAD: c08c5b083b505074e78c6ace349ef88b67d61801. New independent TypeScript toolkit in hw2; no Exercise source copied. Setup: cd hw2, npm.cmd ci. Checks: npm.cmd run typecheck, npm.cmd run lint, npm.cmd test, npm.cmd run build. Server: npm.cmd start after build. Configuration names: GEMINI_API_KEY (or GOOGLE_GENERATIVE_AI_API_KEY), GEMINI_MODEL, HW02_WORKSPACE. Secrets remain in ignored local env. Status: all implementation and final verification passed.

HW2 architecture: MCP v2 stdio owns JSON-RPC stdout; diagnostics use stderr. Three Zod-validated tools share a symlink-safe workspace boundary. Secret scanning combines TypeScript AST and regex and returns only redacted findings. Playwright ARIA snapshots and axe audit only two loopback routes. Patches are validated unified diffs restricted to the known fixture, with before/after hashes, expiry, stale-file checks and one-use approval grants. AI SDK 7 ToolLoopAgent uses the MCP adapter, signed approval requests, toolApproval and isStepCount(15), with a cumulative budget across continuation calls. Live Gemini was exercised successfully (2 steps). The CLI denies apply in noninteractive mode. The grant directory is trusted local host state, not an untrusted multi-user authorization service.

HW2 run: npm.cmd run build; npm.cmd run fixture in one terminal; npm.cmd run agent in another. Full verification: npm.cmd run verify (strict build, lint, 11 source test files / 14 tests passed). Controlled approval tests are explicitly test fixtures; they do not claim unattended human consent. Real Edge baseline defects became zero axe violations after checked approval. No deploy or GitHub Actions job is required for HW2. Results: hw2/evidence/verification.txt and hw2/evidence/results.json. Exactly two genuine DevTools captures: [01](hw2/evidence/01.png), [02](hw2/evidence/02.png). No service-access blocker remains for HW2.

## HW3 — Man Dan FC tracker
Starting HEAD: 8dab713. New React 19 / strict TypeScript / Zod / Express 5 application. Setup from hw3: npm.cmd ci; npm.cmd run build; npm.cmd start. Dev UI: npm.cmd run dev with API on port 4183. Dataset is explicitly simulated. Local environment names: VITE_SENTRY_DSN (public ingest identifier), RENDER_API_KEY (local only), PORT, DATA_FILE. No MongoDB or third-party realtime dependency is required: SSE will provide one-server event delivery and a bounded simulated data store. No paid service will be created.

HW3 architecture and rules: React createRoot renders typed pure loss-streak and standings functions. Deduplicate matches by ID using newest date/canonical tie break; sort date then ID. Only final matches affect streak/standings. Win or draw resets the latest loss run. Ranking uses points, goal difference, goals scored, team ID; positive delta means improvement since the previous final match. Second-from-bottom is position n−1 only for n≥2. Express serves the static build and snapshot/reaction APIs. SSE sends revisioned snapshots on subscribe/reconnect and after serialized file-store updates; bounded reactions, IDs and revision checks prevent duplication/stale overwrites. One trusted proxy hop supports Render HTTPS origin checks. No Exercise or HW1 source was copied.

Live HW3: [public dashboard](https://hw03-man-dan-24520211.onrender.com). Render service srv-dcm19jegekts739sn4lg uses explicit free plan, one instance, no disk/database/add-on purchases, automatic deploys off. Standard build npm ci + npm run build; start npm start; health /api/health. Cold starts and free-hour quota suspension are possible. The simulated file store persists requests and reloads; free Render filesystem resets on redeploy/restart. It is a demonstration, not durable production storage. SSE deliberately uses one instance rather than adding an unnecessary paid/external realtime service.

HW3 observability: Sentry React 11 BrowserTracing + ErrorBoundary. Explicit dataCollection opt-outs remove user/cookie/header/body/query/local-variable data; breadcrumbs/request/user/extra fields are dropped, credential/email-like messages scrubbed, metric attributes allowlisted. No replay/log ingestion. A 100% trace sample is deliberate for this low-traffic staging verification; reduce before real traffic. LCP/INP are milliseconds, CLS unitless. The DSN is a public ingest identifier; Render API key stays local. Opt-in /?telemetry=verify exposes only a controlled test-error/flush probe. [Real local telemetry](hw3/evidence/telemetry.json) and [real staging telemetry](hw3/evidence/staging-telemetry.json) record HTTP 200 ingestion, event IDs and browser-measured vitals. This proves ingest acknowledgement, not independently queried dashboard indexing. No Sentry read token is configured.

HW3 verification: npm.cmd run verify runs typecheck, ESLint, Vitest, build, Playwright and Lighthouse. scripts/live-smoke.ts checks the actual HTTPS service and two-client SSE. scripts/check-telemetry.ts checks configured Sentry ingestion from a real browser. scripts/render.ts creates/reuses only the named free service and refuses paid plans; scripts/github-status.ts reads actual Actions status via existing Git credentials, never prints the credential. scripts/lighthouse.ts saves the actual measured accessibility report. GitHub Actions [first successful run](https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW/actions/runs/51408602069) ran npm ci, Chromium installation, strict types, lint, tests, build, E2E and Lighthouse. [Live smoke](hw3/evidence/live-smoke.json): health 200, reaction 201, two clients, dedup and reload persistence, zero browser errors.

Translation-only update: all eight Task Decomposition files are now English. Original filenames, directory examples, technical inline code, commit messages, checkbox states, requirement structure and recorded results are retained. Translation changes to HW1/bonus/mini project documentation are specifically authorized; their implementation files remain untouched.

HW3 final local pipeline after the HTTPS proxy correction: PASS — 6 Vitest files / 9 tests, 3 Playwright tests, strict types, ESLint, production build and measured Lighthouse accessibility 100. Raw output: [verification](hw3/evidence/verification.txt). The deployment commit 8bcc8d3 was then built by the restored standard Render command and reached live status. [Its GitHub Actions run](https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW/actions/runs/51410035069) completed successfully. [CI record](hw3/evidence/ci.json), [deploy record](hw3/evidence/deploy.json), [Lighthouse](hw3/evidence/lighthouse.json). The final documentation commit triggers another run, checked and reported after push.

HW3 evidence: exactly [01.png](hw3/evidence/01.png), the actual deployed dashboard including its public URL, and [02.png](hw3/evidence/02.png), genuine DevTools showing measured CI/test/Lighthouse/live-service/Sentry records. No third screenshot or manufactured result image is included. No outstanding implementation/access blocker remains; Sentry dashboard indexing is outside the verified ingest acknowledgement and free-host filesystem/cold-start limits remain as described above.

## Mini Project — S3T Pulse
Starting HEAD e1d46cf. Fresh child monorepo: apps/web, apps/api, packages/contracts and packages/mcp-audit. PDF slides 36, 39–45 read from the supplied Downloads PDF; no Exercise source copied. M1 days 1–3: shell/state/auth; M2 days 4–7: direct media, dual tracks and realtime; M3 days 8–11: browser/developer agents; M4 days 12–14: verification, CI/observability/deployment/evidence. These are the assignment milestones, not a claim that 14 days elapsed.

Setup from mini_prj: npm.cmd ci; npm.cmd run build; npm.cmd run api and npm.cmd run dev for local work. Isolated Mongo database s3t_pulse; existing Firebase/Cloudinary/Pusher config is reused from ignored local files. No secret values belong in Git. Deployment prerequisite currently missing: remotely reachable MongoDB Atlas URI in mini_prj/.env (the configured reference URI is loopback). This does not block local implementation/testing. PostgreSQL/Prisma remains optional and is not used.

Mini Project security exception (user approved 2026-12-24): latest Mongoose 8.24.15 retains critical MongoDB driver advisories; use exact Mongoose 9.13.6 for Mini Project and, when implemented, Bonus 1. Node.js 24.22 satisfies its >=20.19 engine. No unrelated dependency upgrade or audit fix --force. The task 03 version-approval blocker is resolved; the remote MongoDB configuration prerequisite remains. Audit after installation: 0 vulnerabilities.

Mini Project WebMCP compatibility: Edge 159.0.4402.78 exposes native document.modelContext, getTools and executeTool. The old navigator API and requestUserInteraction client method are absent. The current official API passes a per-execution AbortSignal. Native registration uses use-webmcp-tool with abort cleanup and webmcp-types; an explicitly application-owned requestUserInteraction bridge displays a native dialog and fails closed on deny/Escape/abort/30-second timeout. Native tools list/open/filter dossiers and prepare a local draft; they never silently publish. /llms.txt describes scope and untrusted text. Actual native browser tests discover and invoke tools and click controlled approve/deny fixtures. Process-scoped browser feature flags do not change Windows or the user's browser settings.

Mini media: verified Firebase session -> fixed-parameter signed upload grant -> browser native FormData/XHR directly to Cloudinary -> server queries provider metadata -> persists canonical HTTPS URL only for matching owner/MIME/exact bytes. Max 15 MiB accepted; 10 active grants per owner; overwrite disabled and random isolated public IDs. Never send binary media to Express. Cloudinary does not offer a per-preset size cap: browser checks and completion checks enforce application acceptance, not an invented provider-side hard limit. Grants expire for attachment after 10 minutes; provider signatures have provider-defined validity. Original/licensed public demo media only. Account sign-in uses existing Firebase users. Tests create and remove only their own temporary users/assets/databases.

Mini track A: feed snapshots are Zod-validated; signed-in contributors publish UUID-idempotent stories, open dossiers, upload original/licensed video and attach only their verified owned media. Browser reload rehydrates canonical stories and reels from Mongo. Bundled handcam.webm is newly authored procedural park POV (no borrowed footage), generated by scripts/generate-handcam.py using Pillow and an explicitly supplied FFmpeg executable: 360 frames, 6 seconds, 640x360, VP9, 60 fps container/source. The HUD measures actual rAF callbacks and decoded-frame deltas; decoder buffering can make a short sample exceed source rate. It pauses when hidden/offscreen and cleans up callbacks. No claim that every device plays at 60 fps. The browser test writes actual local measurements to ignored .local/handcam-metrics.json.

Mini track B: fresh typed football functions deduplicate IDs deterministically, ignore non-final fixtures for results, reset the newest-final losing run on win/draw, and rank by points/goal difference/goals scored/team name. Delta compares positions with the previous final removed; second-from-bottom requires at least two teams. All fixtures are explicitly simulated. Verified supporter reactions persist as football Post records and appear in the same community data flow. The table scrolls inside its labeled region on mobile.

Mini realtime: Post updates use per-document revisions. A one-document guarded $inc plus $addToSet counts one petition per verified account (10,000-account demonstration cap), even under concurrent retries. Signer identities stay out of public DTOs/events. Mongo Change Streams with fullDocument updateLookup publishes only validated public upsert/remove deltas to the isolated s3t-pulse-public-v1 Pusher channel. Client revisions and owner+clientRequestId reconciliation deduplicate HTTP/events; snapshot requests preserve intervening deltas/deletions. Successful subscription and online events refresh snapshots; all listeners/sockets/requests close on unmount. Petition counts render optimistically as max(canonical, prior+1), then reconcile or roll back on failure. Server delivery is bounded to 100 queued events; upstream outages/capacity errors are logged generically and require reconnect/reload for snapshot recovery. This is a single-server demo, not an exactly-once distributed event bus. Actual two-browser results: ignored .local/realtime-results.json.
