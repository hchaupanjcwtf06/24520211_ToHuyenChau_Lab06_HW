# Lab06 homework

## HW01 — Media Social Platform

New independent React 19/Vite application and Express 5 API in `hw1/`. TypeScript is strict. Shared Zod contracts live in `shared/`; server code is excluded from the browser entry graph.

Run from `HW01`: `npm.cmd ci`, `npm.cmd run dev` (web 5173), and `npm.cmd run server` (API 3007). Copy `.env.example` to ignored `.env` and configure local services; never commit credentials. `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` are verification commands.

Starting HEAD: unborn branch `main`; Git initialization and origin setup were explicitly authorized. No separate initialization commit. Implementation and integration results are recorded per task in `hw1/taskdecomposition.md`.

Environment: API port/origin, MongoDB URI, Firebase project and Admin credentials path; public Firebase browser config; Cloudinary cloud/key/secret; Pusher app/key/secret/cluster and public browser key/cluster. See the example for exact names. Only VITE_ values may enter the browser bundle.

Delivery evidence and live verification: pending; no screenshot or service success claimed.

Task 01: typecheck, lint, bootstrap HTTP test (1/1), production build passed on 2026-12-24. Gitignore checks confirm local env, reference directory, service-account JSON and private-key patterns are ignored. Official path is hw1/.

Dependency limitation (task 02): npm audit reports 2 critical entries through MongoDB driver bundled with required Mongoose 8.24.15; suggested major upgrade to Mongoose 9 is outside the specification and has not been applied. Local MongoDB uses a loopback mongodb:// URI; no claim of general production safety.

Task 03 is in progress, uncommitted: npm.cmd run typecheck and npm.cmd run lint passed; npm.cmd test -- tests/auth.test.ts passed 3/3 with controlled token verifiers. npm.cmd run test:auth:live reached real email/password sign-in and failed auth/operation-not-allowed; temporary Firebase account creation and cleanup succeeded. User must enable Firebase Authentication > Sign-in method > Email/Password in the configured project before sequential work can continue. No live login/logout success claimed. Completed commits: 45c4631 (01), 7587c1c (02); no screenshots or push yet.

Firebase implementation references: https://firebase.google.com/docs/auth/web/password-auth and https://firebase.google.com/docs/auth/admin/verify-id-tokens .

Task 03 blocker resolved after user enabled Email/Password: npm.cmd run test:auth:live PASS (real login, Admin verification, logout/listener cleanup; temporary account deleted). Shared AGENTS now records the user workflow override for all 8 exercises; only HW1 is being implemented.

Upload policy: signing accepts only JPEG/PNG/WebP and a positive integer size <= 5 MiB. Cloudinary signatures use server-selected folder/public ID, no overwrite, allowed_formats=jpg,png,webp, SHA-256 and provider timestamp validity 3600 seconds. This does not bind the file bytes or guarantee provider enforcement of the declared size. Provider-level 5 MiB enforcement remains unverified; persisted uploads will be checked against provider metadata. Source: https://cloudinary.com/documentation/authentication_signatures .

Task 06: real Edge browser Firebase login, native FormData/XHR upload directly to Cloudinary and logout passed (npm.cmd run test:upload:live). Test account and uploaded provider asset cleaned up. Deterministic upload tests cover size/MIME, HTTP failures, trusted URL, progress, network failure, abort and handler cleanup (7 tests).

Task 07: real browser signed upload + authenticated post + MongoDB persistence + reload passed (npm.cmd run test:upload:live). Server verifies Cloudinary metadata, size, format and exact canonical URL in the token UID folder before persisting URL-only post data. Newest-first limit 100; unique authorUid/clientMutationId index supports idempotent retries. Temporary account, provider asset and only that account's test posts are cleaned up.

Realtime uses an explicit application event adapter: after a new MongoDB insert through the API, the server publishes the canonical post to Pusher channel hw1-feed/event post:created. This does not watch direct database writes and is not a durable outbox. Publication failure does not roll back a saved post; reload recovers missed events. Browser validates deltas with Zod, reconciles pending IDs, deduplicates canonical IDs, and removes listeners/unsubscribes/disconnects on cleanup. Reference: https://pusher.com/docs/channels/using_channels/events/ .

Task 11: configured-origin CORS, Helmet headers, no-store API responses, sanitized malformed/oversize JSON and per-verified-UID 20/minute mutation limits implemented. Security/auth/sign/posts/realtime regression set: 19/19; axe WCAG A/AA desktop and mobile: zero violations. Build and npm.cmd run check:secrets passed. Dependency audit still reports the documented 2 critical Mongoose/MongoDB entries; provider-level 5 MiB upload cap remains unverified (client/API and persisted provider metadata enforce it).
