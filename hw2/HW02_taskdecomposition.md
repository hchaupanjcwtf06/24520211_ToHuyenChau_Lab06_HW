# HW02 — Custom MCP Server & QA Agent

**Nguồn:** Lab 6 Web (1).pdf, slide 20, 31; tham chiếu 3, 17–18, 26–29, 33.

**Thư mục:** `HW02/` trong repo chung; file này đặt tại `HW02/taskdecomposition.md`.

## Prompt gửi Codex (copy nguyên câu)

Đọc kỹ HW02/taskdecomposition.md (nếu đang ở trong thư mục HW02 thì đọc taskdecomposition.md) rồi thực hiện DUY NHẤT bài HW02 – Custom MCP Server & QA Agent theo thứ tự cả 12 task; tự viết mới toàn bộ code, bám slide và acceptance, cập nhật checkbox/kết quả ngay khi hoàn thành mỗi task rồi tạo đúng 1 commit theo message tương ứng (tổng đúng 12), chỉ chụp đúng 2 screenshot thật, dùng README.md/AI_FAILURE_AUDIT.md/AGENTS.md chung ở repo root, không sửa bài khác; kiểm thử thực tế và báo blocker nếu thiếu quyền/key thay vì giả lập kết quả, push bình thường đúng nhánh của repo https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW khi an toàn (không force/merge), báo hash, kiểm thử và bằng chứng cuối.

## Phạm vi và tiêu chí của đề

Tự xây MCP dev toolkit với đúng ba tool scan_env_secrets, audit_wcag_route, propose_a11y_patch; ToolLoopAgent giới hạn 15 steps, human approval cho mọi thao tác ghi. Chọn stdio để đơn giản, logs stderr, JSON-RPC stdout; không cần Streamable HTTP nếu dùng stdio. Tạo một web fixture nhỏ mới có lỗi a11y cố ý, riêng với source chính, kiểm thử bằng browser thật. Không sao chép EX2. Nếu SDK slide không hỗ trợ API như mẫu, đối chiếu tài liệu/kiểu hiện có và ghi khác biệt; không thay bằng loop giả.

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

- [x] **HW02-01 — Khởi tạo MCP TypeScript project**
  - Công việc: Node/TS strict, scripts, MCP server v2 theo khả dụng tương thích đề, Zod, Playwright, AI SDK; env example cho provider; fixture độc lập.
  - Acceptance / verify: Build/typecheck và smoke test process chạy được.
  - Commit: `chore(hw02): 01 bootstrap`
  - Kết quả thực tế: PASS — npm.cmd run build (strict TS), npm.cmd run lint, npm.cmd test -- tests/bootstrap.test.ts (1/1), from hw2. MCP server/client 2.6.0 and AI SDK 7 installed; npm audit 0 vulnerabilities. Starting HEAD c08c5b0. Actual directory/spec filename retained per user override.



- [x] **HW02-02 — MCP server/stdio protocol**
  - Công việc: registerTool, StdioServerTransport, log stderr, JSON-RPC stdout sạch; input/output schemas, structuredContent, isError, tool annotations.
  - Acceptance / verify: MCP client thực hiện initialize/list tools, parse envelope không lỗi.
  - Commit: `feat(hw02): 02 server`
  - Kết quả thực tế: PASS — npm.cmd run build; npm.cmd run lint; npm.cmd test -- tests/server.test.ts tests/bootstrap.test.ts (2/2). Real MCP v2 client initialized stdio, parsed structured recoverable error and listed exactly three schema/annotation-bearing tools. Diagnostic output stderr only; unimplemented tool behavior explicitly reports unavailable.



- [x] **HW02-03 — Tool scan_env_secrets**
  - Công việc: Read-only AST + regex, scan source/config/env trong root được phép; chặn traversal/symlink escapes, exclude node_modules/git; phát hiện .env chưa ignore, token giả mask.
  - Acceptance / verify: Test phát hiện synthetic key, clean case, traversal denied; không in secret thật.
  - Commit: `feat(hw02): 03 secret-scan`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/scan.test.ts (1 integration case covering clean, AST/regex synthetic key masking, exposed env, excluded dependencies, traversal and actual junction escape denial). Outputs contain only paths/line/kind and redacted values.



- [x] **HW02-04 — Tạo web fixture kiểm thử a11y**
  - Công việc: Trang mới gồm nút unlabeled, form thiếu label, heading lỗi và trang tốt; route local, test fixture được đánh dấu.
  - Acceptance / verify: Playwright chạy trang lỗi và trang sạch; fixture không được deploy như app thật.
  - Commit: `feat(hw02): 04 fixture`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/fixture.test.ts (actual Edge rendered broken unlabeled button/input/heading and clean control route). Independent local-only test fixture; not a deployed application.



- [x] **HW02-05 — Tool audit_wcag_route**
  - Công việc: Headless Playwright accessibility tree/ARIA snapshot tương thích phiên bản, kiểm tra label/button/heading và a11y checks; URL allowlist local/test, timeout, browser close finally, count+violations.
  - Acceptance / verify: Tool audit route thật phát hiện đúng lỗi, invalid URL/timeout có isError.
  - Commit: `feat(hw02): 05 wcag-tool`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/audit.test.ts (2/2). Real Edge+axe finds button-name, label and heading-order defects; clean route has zero violations. ARIA snapshot returned; nonallowlisted URL and timeout produce recoverable isError; browser closes finally.



- [x] **HW02-06 — Tool propose_a11y_patch**
  - Công việc: Sinh unified diff cho lỗi xác định; không tự ghi khi chỉ preview; apply được kiểm soát vào path allowlist, kiểm tra diff/hashes, chống traversal, đánh dấu mutating.
  - Acceptance / verify: Test preview không đổi disk, apply được phê duyệt sửa đúng fixture, path ngoài bị chặn.
  - Commit: `feat(hw02): 06 patch-tool`
  - Kết quả thực tế: PASS — npm.cmd run typecheck; npm.cmd run lint; npm.cmd test -- tests/patch.test.ts (2/2). Preview is read-only unified diff; default apply denied; controlled approved fixture applies exact checked bytes once. Unknown/stale proposal and outside path denied. File identity and before/after hashes checked.



- [x] **HW02-07 — Human approval end-to-end**
  - Công việc: Kết nối approval qua AI SDK đúng API; deny/cancel không write; approval gắn patch cụ thể, không bypass qua MCP entrypoint, timeout fail closed.
  - Acceptance / verify: Test deny không đổi file, approved patch đổi đúng file, stale/invalid approval bị chặn.
  - Commit: `feat(hw02): 07 approval`
  - Kết quả thực tế: PASS — strict typecheck, lint and approval.test.ts 2/2. Actual AI SDK ToolLoopAgent interrupts apply; absent/denied/mismatched/expired or consumed grants fail closed, exact one-use host grant applies fixture; timeout denies. No approval-issuing MCP tool.



- [x] **HW02-08 — ToolLoopAgent bounded**
  - Công việc: MCP client/adapter đăng ký 3 tools, stopWhen isStepCount(15) hoặc tương đương đã kiểm chứng, approval tool mutating, provider key từ env.
  - Acceptance / verify: Thực chạy agent với model cấu hình thật khi cần; test deterministic 15-step cap, không ghi tự động.
  - Commit: `feat(hw02): 08 agent`
  - Kết quả thực tế: PASS — strict build and lint; agent.test.ts 1/1 executes actual ToolLoopAgent against deterministic provider, exactly 15 MCP calls/model steps then refuses continuation. Configured live Gemini completed real MCP scan in 2/15 steps. Exactly three tools; signed approval requests, bounded calls, trusted-host one-use grants, noninteractive default deny.



- [x] **HW02-09 — Quản trị repo**
  - Công việc: Root AGENTS.md: setup, strict, allowed paths, no secret, approval/transport, verify commands; mô tả permission và security boundaries.
  - Acceptance / verify: AGENTS có quy tắc từng bài, no duplicate docs; security tests.
  - Commit: `feat(hw02): 09 governance`
  - Kết quả thực tế: PASS — strict typecheck/lint; governance and secret-scan tests 2/2 verify ignored credentials/reference/control state, no forbidden tracked paths, bounded cleanup and real junction denial. Root AGENTS documents host approval trust boundary, 15-step budget and reproducible commands.



- [x] **HW02-10 — Test MCP contract và lỗi**
  - Công việc: Integration qua stdio client, list/call đủ 3 tool, Zod bad input, structured outputs, recoverable isError, stderr/stdout separation.
  - Acceptance / verify: Vitest protocol/tests pass, process teardown.
  - Commit: `test(hw02): 10 protocol-tests`
  - Kết quả thực tế: PASS — strict build/lint; protocol.test.ts 1/1 real stdio initialize/list/call all three tools, schema rejection, structuredContent/isError, subsequent recovery, stderr diagnostics and finally client/server teardown.



- [x] **HW02-11 — Test agent và self-healing QA**
  - Công việc: Playwright baseline fixture -> audit -> approve patch -> re-audit, deny path; test cap, failure/timeout, typecheck lint build.
  - Acceptance / verify: Regression suite pass, phân biệt live provider với mock test.
  - Commit: `test(hw02): 11 qa-tests`
  - Kết quả thực tế: PASS — strict typecheck/lint; QA, approval and agent regressions 4/4. Actual Edge+axe baseline defects, denied hash unchanged, controlled exact approval apply then zero-violation reaudit; cancellation/expiry and actual 15-step agent cap. Browser tests serialized because fixture intentionally binds one allowlisted port. Live Gemini separately exercised in task 08.



- [x] **HW02-12 — Evidence và tài liệu chung**
  - Công việc: Chụp đúng 2 ảnh, root README/audit/AGENTS, kiểm tra end-to-end.
  - Acceptance / verify: 12 task đủ, 2 ảnh thật, no leak.
  - Commit: `docs(hw02): 12 delivery`
  - Kết quả thực tế: PASS — npm.cmd run verify: strict build + ESLint + 11 source test files / 14 tests. Exactly two genuine browser DevTools screenshots captured and visually inspected; measured stdio/approval/audit results and verification log saved. Local env/reference/control state ignored, no secrets staged. Live Gemini completed real MCP scan. No HW2 deployment or CI required.



## Hai screenshot evidence (không thêm ảnh thứ ba)

- HW02/evidence/01.png — MCP client/terminal cho thấy 2 read-only tools phát hiện synthetic secret (masked) và lỗi accessibility thật trên fixture, JSON structured output.

- HW02/evidence/02.png — Agent approval flow (deny không đổi file, approve tạo/apply patch có kiểm tra), bounded-loop và regression test pass.

## Báo cáo sau khi hoàn thành

- Số commit riêng bài: 12; cung cấp danh sách 12 hash + message.

- Checklist: 12/12 khi thật sự đạt; liệt kê blocker nếu chưa đạt.

- Kiểm thử: lệnh chính xác, kết quả thật và link CI/deployed URL nếu áp dụng.

- Evidence: đúng hai PNG đã nêu, không lộ secret.

- README.md và AI_FAILURE_AUDIT.md: cập nhật mục bài tại root (không tạo bản riêng).
