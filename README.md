# Lab06 homework

## HW01 — Media Social Platform

New independent React 19/Vite application and Express 5 API in `hw1/`. TypeScript is strict. Shared Zod contracts live in `shared/`; server code is excluded from the browser entry graph.

Run from `HW01`: `npm.cmd ci`, `npm.cmd run dev` (web 5173), and `npm.cmd run server` (API 3007). Copy `.env.example` to ignored `.env` and configure local services; never commit credentials. `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` are verification commands.

Starting HEAD: unborn branch `main`; Git initialization and origin setup were explicitly authorized. No separate initialization commit. Implementation and integration results are recorded per task in `hw1/taskdecomposition.md`.

Environment: API port/origin, MongoDB URI, Firebase project and Admin credentials path; public Firebase browser config; Cloudinary cloud/key/secret; Pusher app/key/secret/cluster and public browser key/cluster. See the example for exact names. Only VITE_ values may enter the browser bundle.

Delivery evidence and live verification: pending; no screenshot or service success claimed.

Task 01: typecheck, lint, bootstrap HTTP test (1/1), production build passed on 2026-12-24. Gitignore checks confirm local env, reference directory, service-account JSON and private-key patterns are ignored. Official path is hw1/.

Dependency limitation (task 02): npm audit reports 2 critical entries through MongoDB driver bundled with required Mongoose 8.24.15; suggested major upgrade to Mongoose 9 is outside the specification and has not been applied. Local MongoDB uses a loopback mongodb:// URI; no claim of general production safety.
