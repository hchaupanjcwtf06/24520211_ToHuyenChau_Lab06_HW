# HW03 — Man Dan FC Streak Tracker, CI/CD & Observability

**Nguồn:** Lab 6 Web (1).pdf, slide 21, 32; tham chiếu 18, 29, 33–34.

**Thư mục:** `HW03/` trong repo chung; file này đặt tại `HW03/taskdecomposition.md`.

## Prompt gửi Codex (copy nguyên câu)

Đọc kỹ HW03/taskdecomposition.md (nếu đang ở trong thư mục HW03 thì đọc taskdecomposition.md) rồi thực hiện DUY NHẤT bài HW03 – Man Dan FC Streak Tracker, CI/CD & Observability theo thứ tự cả 12 task; tự viết mới toàn bộ code, bám slide và acceptance, cập nhật checkbox/kết quả ngay khi hoàn thành mỗi task rồi tạo đúng 1 commit theo message tương ứng (tổng đúng 12), chỉ chụp đúng 2 screenshot thật, dùng README.md/AI_FAILURE_AUDIT.md/AGENTS.md chung ở repo root, không sửa bài khác; kiểm thử thực tế và báo blocker nếu thiếu quyền/key thay vì giả lập kết quả, push bình thường đúng nhánh của repo https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW khi an toàn (không force/merge), báo hash, kiểm thử và bằng chứng cuối.

## Phạm vi và tiêu chí của đề

Dashboard kết quả trận/chuỗi thua và thứ hạng áp chót, feed realtime, CI GitHub Actions, Sentry RUM, Lighthouse a11y >=95, live URL. Dùng dataset seed công khai ghi rõ mô phỏng nếu không có nguồn trận thật; không khẳng định số liệu live/thật sai. Thêm cơ chế dữ liệu cập nhật trực tiếp giữa clients (Pusher/change streams hoặc SSE có lý do). Workflow chính root .github/workflows/ci.yml scope HW03 (nếu đã có thì tích hợp job không phá bài khác); npm ci với lockfile. CWV LCP/INP/CLS với đơn vị đúng (CLS unitless).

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

- [x] **HW03-01 — Khởi tạo app tracker mới**
  - Công việc: React 19 TS strict, Zod, API/data layer nếu cần, scripts và lockfile, env example, giao diện responsive.
  - Acceptance / verify: Build/typecheck ban đầu pass.
  - Commit: `chore(hw03): 01 bootstrap`
  - Kết quả thực tế: PASS — npm.cmd run typecheck, npm.cmd run build and npm.cmd run lint. Fresh React 19.3.1, Vite 8.4.5, strict TS, Zod and Express 5 with independent lockfile; npm audit 0 vulnerabilities. Responsive shell and compiled health/static server. Starting HEAD 8dab713.



- [ ] **HW03-02 — Model trận đấu, thứ hạng, reaction**
  - Công việc: Schemas Match (id/date/status/score), Standings, Reaction, seed dữ liệu mô phỏng có nhãn; sort thời gian, tie handling, data persistence.
  - Acceptance / verify: Zod reject invalid score/status, seed reproducible.
  - Commit: `feat(hw03): 02 models`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-03 — Logic chuỗi thua**
  - Công việc: Pure typed calc newest-final-match consecutive losses; draw/win reset, pending/postponed excluded, no duplicates, empty/out-of-order.
  - Acceptance / verify: Vitest edge regression tất cả tình huống.
  - Commit: `feat(hw03): 03 streak`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-04 — Logic standings và delta**
  - Công việc: Tính thứ hạng/điểm theo quy tắc xác định, position delta và second-from-bottom theo league size; tie quy tắc có tài liệu.
  - Acceptance / verify: Tests thay đổi rank, n<2, tie, invalid data.
  - Commit: `feat(hw03): 04 standings`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-05 — UI tracker**
  - Công việc: Streak card, bảng xếp hạng, rank changes, trạng thái loading/empty/error, accessible table/keyboard, biểu đồ nếu cần.
  - Acceptance / verify: Dashboard responsive, screen reader labels, stable keys.
  - Commit: `feat(hw03): 05 dashboard`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-06 — Feed phản ứng trận đấu realtime**
  - Công việc: Reaction stories, server/data update, subscribe/unsubscribe, dedup và reconnect, ghi rõ data source/seed.
  - Acceptance / verify: Hai client cập nhật cùng event, không trùng/console warnings.
  - Commit: `feat(hw03): 06 reaction-feed`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-07 — Observability Sentry**
  - Công việc: @sentry/react browserTracingIntegration, error boundary, CWV LCP INP CLS, lọc PII, DSN env, test event riêng, sampling rationale.
  - Acceptance / verify: Sentry nhận lỗi test và metric thực tế khi có DSN; không fake/không leak.
  - Commit: `feat(hw03): 07 sentry`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-08 — Vitest regression suite**
  - Công việc: Test logic streak/standing, validation, network error, error boundary và update race; strict types.
  - Acceptance / verify: npm test/typecheck/lint pass.
  - Commit: `test(hw03): 08 unit-tests`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-09 — Playwright và Lighthouse**
  - Công việc: E2E streak edge & reaction update, keyboard/accessible name; đo Lighthouse a11y >=95 trên route chính bằng browser thật.
  - Acceptance / verify: E2E pass, lưu report text/JSON nếu cần và điểm đo thật.
  - Commit: `feat(hw03): 09 e2e-a11y`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-10 — GitHub Actions quality gate**
  - Công việc: Workflow root ci.yml push/pull_request, npm ci, typecheck, ESLint, Vitest, install playwright --with-deps, headless E2E/build; dùng working directory/cache lock đúng.
  - Acceptance / verify: Local pipeline pass; trigger GitHub Actions thật khi remote được phép, không tạo green giả.
  - Commit: `ci(hw03): 10 ci`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-11 — Deploy production/staging**
  - Công việc: Triển khai live URL bằng host hợp lệ, cấu hình secret/provider, Sentry live verification, smoke test deployed app; không dead URL.
  - Acceptance / verify: URL truy cập được, smoke + actual telemetry; nếu chưa có key/host thì blocker.
  - Commit: `feat(hw03): 11 deploy`
  - Kết quả thực tế: Chưa thực hiện.



- [ ] **HW03-12 — Final verification và 2 evidence**
  - Công việc: Chụp 2 ảnh như định nghĩa, root README/audit/AGENTS, link CI/Sentry/Lighthouse và live URL.
  - Acceptance / verify: 12 task đủ, tất cả quality gates pass thật, 2 PNG.
  - Commit: `docs(hw03): 12 delivery`
  - Kết quả thực tế: Chưa thực hiện.



## Hai screenshot evidence (không thêm ảnh thứ ba)

- HW03/evidence/01.png — Dashboard đã deploy hoặc live staging, streak/standing delta và feed; thể hiện live URL không chứa secret.

- HW03/evidence/02.png — Kết quả verification thật: CI GitHub Actions + Playwright/Vitest, Lighthouse accessibility >=95, Sentry telemetry; ưu tiên terminal tổng hợp kết quả có nguồn/run link, các link/log còn lại trong README.

## Báo cáo sau khi hoàn thành

- Số commit riêng bài: 12; cung cấp danh sách 12 hash + message.

- Checklist: 12/12 khi thật sự đạt; liệt kê blocker nếu chưa đạt.

- Kiểm thử: lệnh chính xác, kết quả thật và link CI/deployed URL nếu áp dụng.

- Evidence: đúng hai PNG đã nêu, không lộ secret.

- README.md và AI_FAILURE_AUDIT.md: cập nhật mục bài tại root (không tạo bản riêng).
