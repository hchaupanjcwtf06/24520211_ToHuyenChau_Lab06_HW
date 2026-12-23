# HW01 — Media Social Platform

**Nguồn:** Lab 6 Web (1).pdf, slide 19, 30; tham chiếu 3, 9, 12, 23–25, 29, 33–34.

**Thư mục:** `hw1/` trong repo chung; file này đặt tại `hw1/taskdecomposition.md`.

## Prompt gửi Codex (copy nguyên câu)

Đọc kỹ hw1/taskdecomposition.md (nếu đang ở trong thư mục hw1 thì đọc taskdecomposition.md) rồi thực hiện DUY NHẤT bài HW01 – Media Social Platform theo thứ tự cả 12 task; tự viết mới toàn bộ code, bám slide và acceptance, cập nhật checkbox/kết quả ngay khi hoàn thành mỗi task rồi tạo đúng 1 commit theo message tương ứng (tổng đúng 12), chỉ chụp đúng 2 screenshot thật, dùng README.md/AI_FAILURE_AUDIT.md/AGENTS.md chung ở repo root, không sửa bài khác; kiểm thử thực tế và báo blocker nếu thiếu quyền/key thay vì giả lập kết quả, push bình thường đúng nhánh của repo https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW khi an toàn (không force/merge), báo hash, kiểm thử và bằng chứng cuối.

> User-authorized path override (2026-12-24): use actual directory `hw1/` throughout; never rename user directories. Git root initialization on main and origin setup were explicitly authorized; no separate init commit.

> User workflow override (2026-12-24): external blockers do not stop independent tasks; dependency order may override numeric order. Record blockers and user actions; never commit incomplete tasks or stage blocked changes with another task.

## Phạm vi và tiêu chí của đề

Website social evidence feed với Stories, post cards, auth, upload trực tiếp, Pusher delta. Chọn Cloudinary signed upload (đề cho phép R2/S3/Cloudinary); backend Express 5 + MongoDB/Mongoose. Dùng nội dung minh họa trung tính/giả lập, không gán cáo buộc chưa kiểm chứng cho người thật. Không đưa media binary qua backend; Cloudinary nhận FormData native từ browser. API /api/v2/media/sign là contract chính; /sign-cloudinary chỉ cần nếu alias hợp lý. TTL theo contract Cloudinary 3600s; không giả claim provider đã enforce nếu chưa xác minh. Tối đa 5 MB, jpeg/png/webp; enforce ở client, signing API và chính sách upload provider nếu khả thi. Bảo vệ mọi mutation bằng Firebase v10+ Bearer, xác minh UID từ token, không lấy UID tự khai.

## Quy tắc thực thi bắt buộc (áp dụng cho cả 12 task)

- Repo duy nhất: `https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW`. Root local theo tên người dùng: `lab06 24520211 hw`. Kiểm tra `git rev-parse --show-toplevel`, `git remote -v`, `git status --short` và nhánh trước khi làm; không init repo khác, không tạo nested Git, không clone hoặc sao chép source Lab cũ, Exercise cũ hay bài HW/Bonus khác. Tự viết mới toàn bộ module cần thiết trong bài này.
- Chỉ sửa thư mục bài hiện tại và các file dùng chung ở root cần thiết. Giữ nguyên công việc/commit của người dùng và bài khác. Không reset, rebase, force-push, amend, squash, xóa dữ liệu hoặc ghi đè tài liệu dùng chung. Không tự ý đổi remote. Nếu có thay đổi chưa commit của người dùng xung đột, dừng và hỏi.
- Mỗi bài độc lập, có package/config, lockfile thích hợp và hướng dẫn chạy ở root README. Dùng React 19/createRoot, TS strict (không any để né lỗi), Zod, Express 5/Mongoose 8 khi thuộc phạm vi; kiểm tra phiên bản package và API thực tế trước khi cài. Không dùng API deprecated/giả; nếu phiên bản ghi trong slide không khả dụng hoặc xung đột, ghi bằng chứng và xin chấp thuận phương án tương thích nếu thay đổi yêu cầu chấm. Không tắt strict, không bỏ test, không giả kết quả.
- Chỉ **một `README.md` và một `AI_FAILURE_AUDIT.md` ở root** cho cả 8 bài. Tạo nếu chưa có, nếu có thì thêm/cập nhật mục riêng theo ID bài, không ghi đè mục khác. README gồm kiến trúc, thao tác setup/run/test, biến môi trường (không giá trị bí mật), kết quả thật, đường dẫn 2 evidence, deploy URL khi đề yêu cầu, và hạn chế. Audit chỉ ghi lỗi AI thực tế: ngày, prompt, output sai, nguyên nhân, cách sửa và commit/test xác minh; không bịa lỗi để đủ số lượng. Nếu chưa gặp lỗi, ghi rõ chưa ghi nhận lỗi, không coi đó là bằng chứng audit giả.
- Dùng `AGENTS.md` chung tại root nếu đề/governance yêu cầu (tạo nếu chưa có; bổ sung quy tắc theo bài); không nhân bản README/audit trong thư mục con. Có `.env.example` không chứa bí mật tại cấu hình từng app nếu cần; gitignore `.env`, credentials, node_modules, build/cache. Không dùng secret trong bundle, ảnh, log, commit, URL. Không yêu cầu user gửi key qua chat; dùng local env/secret store và chỉ hỏi khi cần thao tác cấu hình. Giới hạn upload, auth, schema, agent approval theo đề.
- Từng task là một **đơn vị công việc thực sự** và tương ứng **chính xác một commit**, tổng 12 commit (bao gồm docs/test/evidence, không tính lịch sử bài khác). Không commit rỗng hoặc chia giả; không merge commit phát sinh để đạt số lượng. Ghi lại HEAD xuất phát; nếu task đã được thực hiện trước đó, kiểm tra log và trạng thái, tiếp tục đúng commit chưa hoàn tất, không lặp. Chỉ stage path/file thuộc task; kiểm tra diff và test phù hợp, cập nhật ngay ô checklist `[x]` cùng kết quả chạy thật (lệnh + pass/fail/blocked, không điền hash của chính commit đó trước khi commit), rồi commit với message đã chỉ định. Sau commit, kiểm tra số commit và ghi hash ở báo cáo cuối hoặc ở task kế tiếp, không tạo commit thứ 13 chỉ để thêm hash. **Không đánh dấu Done nếu acceptance chưa đạt.**
- Cần xác nhận những tiêu chí tích hợp/QA cần credentials bằng chạy thật. Test fixture/mocks được phép cho unit/E2E tự động nếu được ghi rõ, không thay thế demo dịch vụ thật khi yêu cầu. Dừng nếu thiếu credential hoặc thao tác account/deploy cần user; không tự bịa live URL, Lighthouse, Sentry, CI run, approval, ảnh hay log. Tối thiểu kiểm tra clean build, typecheck, lint, tests liên quan; với task đầu tiên chưa có đủ pipeline dùng kiểm thử phù hợp.
- Chỉ **2 ảnh screenshot evidence thực tế cho bài này**, lưu đúng `evidence/01.png` và `evidence/02.png` bên trong thư mục bài. Chụp giao diện/terminal/GitHub trạng thái thực sự, không dùng ảnh dựng hoặc sửa kết quả. Dùng terminal/dashboard có thể hiển thị nhiều kiểm tra trên một screenshot, không lộ bí mật. Không lưu thêm screenshot test artifact vào Git. Có thể lưu log/test report dạng text hoặc link CI nếu cần chứng minh tiêu chí còn lại.
- Work tuần tự từng task; tuyệt đối không chạy cả 8 bài cùng lúc. Sau task 12, xác minh 12 commit của riêng bài, 2 PNG, checklist đủ 12, README/audit root giữ nội dung bài khác, working tree sạch đối với phạm vi bài. Báo lại hash 12 commit + pass/fail, 2 đường dẫn ảnh, live URL nếu có, blocker. Không push khi remote/branch chưa xác nhận hoặc bị conflict; nếu push được ủy quyền từ prompt, push nhánh đang làm bình thường (không force). GitHub Actions ưu tiên chạy qua PR/push thật; không tự merge PR. Nếu phải kiểm tra CI trước task 12, push các commit đã có lên đúng nhánh an toàn, rồi xác minh commit cuối sau khi push; nếu fail, báo blocker thay vì thêm commit ngoài 12 hoặc sửa lịch sử.


## Checklist 12 task / 12 commit

Mỗi dòng task là một commit; bổ sung kết quả thực tế dưới task trước khi commit.

- [x] **HW01-01 — Khởi tạo app web/API mới**
  - Công việc: Vite React 19 createRoot, TS strict, Express 5, package scripts, Zod, env example, gitignore; layout repo riêng.
  - Acceptance / verify: Build/typecheck cơ bản chạy được, không legacy dependency.
  - Commit: `chore(hw01): 01 bootstrap`
  - Kết quả thực tế: PASS — npm.cmd --prefix hw1 run typecheck; npm.cmd --prefix hw1 run lint; npm.cmd --prefix hw1 test -- tests/bootstrap.test.ts (1/1); npm.cmd --prefix hw1 run build. npm install: 0 vulnerabilities. No starting HEAD (unborn main).



- [x] **HW01-02 — Xây dựng schema và model dữ liệu**
  - Công việc: Zod request/response Post, Story, SignRequest; Mongoose Post timestamps/index {createdAt:-1}, authorUid index; một connection; xử lý lỗi async.
  - Acceptance / verify: Schema reject payload sai, model index kiểm tra được, test hợp đồng.
  - Commit: `feat(hw01): 02 contracts`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/contracts.test.ts tests/bootstrap.test.ts (9/9), from hw1. Indexes and rejection cases verified. npm audit: 2 critical dependency entries; required Mongoose 8 retained, limitation in root README. Previous commit: 45c4631.



- [x] **HW01-03 — Xác thực Firebase**
  - Công việc: Modular Firebase client login/logout; Firebase Admin middleware verify ID token, UID trusted, 401 thiếu/sai token; bảo vệ mutation, auth listener cleanup.
  - Acceptance / verify: Test token thiếu/sai 401, login/logout với cấu hình thật khi sẵn sàng.
  - Commit: `feat(hw01): 03 auth`
  - Kết quả thực tế: PASS — npm.cmd --prefix hw1 run typecheck; npm.cmd --prefix hw1 run lint; npm.cmd --prefix hw1 test -- tests/auth.test.ts (3/3 controlled verifier tests). npm.cmd run test:auth:live from hw1 PASS real email/password login, Admin token verification, logout/listener cleanup; temporary account deleted. User enabled provider; blocker resolved.



- [x] **HW01-04 — Giao diện Newsfeed và Stories**
  - Công việc: StoriesStrip, EvidenceUploadForm, PostStream, EvidencePostCard; responsive, stable _id keys, lazy image alt, label, native button, aria-pressed/aria-label, keyboard focus.
  - Acceptance / verify: Không console warnings, keyboard thao tác được, Stories và post hiện đúng.
  - Commit: `feat(hw01): 04 feed-ui`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd run test:e2e -- tests/e2e/feed.spec.ts (1/1, real Edge). Verified 3 stories, preview post, Enter/Escape focus restoration, 390px overflow and zero browser console/page errors. Preview post explicitly labeled fictional; no screenshots saved.



- [x] **HW01-05 — API cấp signed upload**
  - Công việc: POST /api/v2/media/sign, kiểm tra MIME/size/positive integer, Firebase guard, private secret ở server; Cloudinary signed params folder/timestamp/key; TTL phù hợp provider, restrict upload.
  - Acceptance / verify: Test valid sign, 400 sai size/MIME, 401 unauth, bundle không có secret.
  - Commit: `feat(hw01): 05 sign-api`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/sign.test.ts (7/7); npm.cmd run build. Built bundle scanned against configured private secrets and Admin markers: PASS. Contract validates MIME/size and auth; provider timestamp TTL 3600s. Provider format restriction signed; provider 5MiB cap unverified and documented.



- [x] **HW01-06 — Upload trực tiếp từ browser**
  - Công việc: Native FormData + XHR progress; không tự gán multipart boundary; validate file, progress/abort/error/cleanup, ký trước upload, kiểm tra response.ok, URL HTTPS trusted.
  - Acceptance / verify: Ảnh upload trực tiếp provider thật; progress, lỗi mạng/size hiển thị.
  - Commit: `feat(hw01): 06 direct-upload`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/upload.test.ts (7/7); npm.cmd run test:upload:live (1/1 real Edge/Firebase/Cloudinary). Progress/network/provider/abort/cleanup covered by explicit controlled XHR fixture; live photo sent directly browser-to-provider. Account and asset cleaned up. No screenshots.



- [x] **HW01-07 — API đăng và đọc bài**
  - Công việc: GET/POST /api/v2/posts, sort newest, Zod data và URL provider, authorUid từ token; secure mutation và persisted URL only; valid error statuses.
  - Acceptance / verify: Đăng bài thật và reload vẫn có; invalid 400, unauthorized 401.
  - Commit: `feat(hw01): 07 posts-api`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/posts.test.ts (4/4); npm.cmd run test:upload:live (1/1 real Firebase/Cloudinary/MongoDB). Browser posted photo and reloaded persisted card; test resources cleaned up. Invalid/spoofed 400 and unauthenticated 401 verified; newest sort and idempotency implemented.



- [x] **HW01-08 — Optimistic UI**
  - Công việc: Thêm pending post, confirm bằng canonical _id, rollback/retry khi thất bại, chống click đôi ở UI; không refetch toàn bộ feed mỗi event.
  - Acceptance / verify: Test success/failure/duplicate click, không ghost card.
  - Commit: `feat(hw01): 08 optimistic`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/optimistic.test.ts (2/2); npm.cmd run test:e2e -- tests/e2e/optimistic.spec.ts (1/1 controlled Firebase/provider/API fixture). Verified pending, rollback, retry reuses mutation ID, double click sends once, canonical dedup and no publish-time full-feed GET.



- [x] **HW01-09 — Realtime delta sync**
  - Công việc: MongoDB Change Streams (replica set/Atlas) hoặc event adapter hiện rõ; Pusher broadcast insert; hook parse Zod, prepend dedup _id, reconcile pending, unbind/unsubscribe/disconnect.
  - Acceptance / verify: Hai client nhận một post, reload/teardown không listener leak.
  - Commit: `feat(hw01): 09 pusher`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/realtime.test.ts tests/optimistic.test.ts tests/posts.test.ts (7/7); npm.cmd run test:upload:live (1/1 real Firebase/Cloudinary/Mongo/Pusher, rerun with WebSocket frame counting). Two independent clients received post; 3 identical insert events yielded 1 card with no extra feed GET. Reload persisted; unit verifies every listener removed, unsubscribe/disconnect. Explicit API event adapter documented.



- [x] **HW01-10 — Kiểm thử end-to-end**
  - Công việc: Vitest schema/auth/upload/feed, Playwright login + upload/post/keyboard/error hoặc controlled fixture; chạy typecheck, lint, tests, build.
  - Acceptance / verify: Lệnh và kết quả thật; ghi rõ fixture và live test riêng.
  - Commit: `test(hw01): 10 integration-tests`
  - Kết quả thực tế: PASS — npm.cmd run verify: strict typecheck, zero-warning lint, 34 Vitest tests (8 files), 4 Playwright controlled-fixture browser tests, production build. Explicit fixture isolation for Firebase/Pusher/provider/API; separate real login/upload/post/reload/two-client tests passed in tasks 03/06/07/09. No skipped tests or screenshots.



- [x] **HW01-11 — Rà bảo mật và accessibility**
  - Công việc: Rà secret leak, CORS, legacy APIs, malformed requests, failed fetch, auth status, upload guard và a11y; Multer >=2.3.0 nếu thực sự có proxy avatar (không thêm proxy media để làm số).
  - Acceptance / verify: Rà build output và console sạch; không leak, test regression pass.
  - Commit: `feat(hw01): 11 hardening`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/security.test.ts tests/auth.test.ts tests/sign.test.ts tests/posts.test.ts tests/realtime.test.ts (19/19); npm.cmd run test:e2e -- tests/e2e/accessibility.spec.ts (desktop/mobile axe A/AA zero violations after contrast fix); npm.cmd run build; npm.cmd run check:secrets PASS. CORS, 400/401/403/413/429, headers, upload guard and sanitized errors verified. Mongoose 8 dependency risk and provider-size limitation documented, not claimed fixed.



- [x] **HW01-12 — Hoàn thiện evidence và tài liệu**
  - Công việc: Chụp đúng 2 ảnh, cập nhật root README/audit/AGENTS, checklist, lệnh và caveat; chạy verify cuối.
  - Acceptance / verify: 12 task đủ, 2 ảnh thật, không file README/audit con.
  - Commit: `docs(hw01): 12 delivery`
  - Kết quả thực tế: PASS — npm.cmd ci; npm.cmd run verify:final (8/8 commands, 37 Vitest tests, 5 controlled Playwright tests, real auth and real Cloudinary/Mongo/Pusher two-client test); npm.cmd run typecheck + lint after evidence harness fix; npm.cmd run evidence PASS, exactly 01.png/02.png captured and visually inspected. Actual probes: 200/201/401/400/400; 3 deltas -> 1 card, 0 extra reads, persisted reload, clean success console. npm.cmd run check:secrets PASS (61 scoped paths + bundle). Root docs updated, no child README/audit. Pusher StrictMode console fix and real regression included. Commit count 11 before this delivery commit; no extra initialization commit.



## Hai screenshot evidence (không thêm ảnh thứ ba)

- hw1/evidence/01.png — Newsfeed thật sau login: Stories, post card, ảnh đã upload; minh họa realtime/dedup hoặc trạng thái đăng bài.

- hw1/evidence/02.png — Terminal/browser DevTools không lộ key: kiểm thử sign/upload/auth (401, invalid/oversize 400), realtime/dedup, typecheck/test pass.

## Báo cáo sau khi hoàn thành

- Số commit riêng bài: 12; cung cấp danh sách 12 hash + message.

- Checklist: 12/12 khi thật sự đạt; liệt kê blocker nếu chưa đạt.

- Kiểm thử: lệnh chính xác, kết quả thật và link CI/deployed URL nếu áp dụng.

- Evidence: đúng hai PNG đã nêu, không lộ secret.

- README.md và AI_FAILURE_AUDIT.md: cập nhật mục bài tại root (không tạo bản riêng).
