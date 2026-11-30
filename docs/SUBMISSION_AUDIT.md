# Rà soát kỹ thuật chuẩn bị nộp StationeryStore

Ngày kiểm tra: **30/11/2026, Asia/Saigon**. Phạm vi ưu tiên: tài liệu, cấu hình local, Postman và Swagger. Không commit, push, deploy, squash; không sửa migration V1–V6, nghiệp vụ hoặc giao diện; không kết nối database production.

## Kết luận

Đã hoàn thiện README tiếng Việt và đường chạy local có PostgreSQL/pgvector, cấu hình mẫu, Swagger JWT, collection tổng hợp và hướng dẫn test. Đã build/chạy Docker backend trên PostgreSQL mới, xác minh Flyway, kiểm tra Service/Controller, frontend unit/lint/build và smoke API thành công/thất bại.

**Chưa thể đánh dấu toàn bộ kiểm thử đạt:** browser fullstack opt-in có 1 test thất bại do timeout ở bước mở lịch sử đơn hàng. Các tích hợp Gemini, Cloudinary, email thật, Redis thật và production chưa được xác minh trong đợt này. Cần bổ sung thông tin nhóm và hồ sơ môn học trước khi nộp.

## Đối chiếu mã nguồn

- Backend: `pom.xml`, Maven Wrapper, Dockerfile/.dockerignore, application properties, Flyway V1–V6, toàn bộ mapping REST Controller, DTO, SecurityConfig và phân quyền ở Service; kiến trúc Entity/Repository, checkout/order/payment/return/review, Excel, AI, mail và Redis.
- Frontend: `package.json`/lockfile, Vite/TypeScript/ESLint/Vercel, App/routes, service API/query/session, các trang cửa hàng/tài khoản/admin, giỏ hàng/checkout, review/return, assets, test và browser script.
- Cấu hình môi trường: ghi nhận 65 tên biến backend trong application properties/profile AI; bảng giữ nguyên biểu thức mặc định/fallback trong [CONFIGURATION](CONFIGURATION.md). Frontend có 3 biến trong file mẫu/cấu hình hiện tại.
- API: 129 biến thể mapping Controller; OpenAPI runtime có 94 path/122 operation. Excel import dùng path `{kind}` cho `products|promotions`; khi mở rộng hai giá trị, có 125 cặp method/path. Collection 138 request bao phủ các operation mở rộng, cộng các variant content type/query, login ADMIN và 8 ca lỗi.
- Công nghệ: Java 21; Boot 4.1.1; Spring AI 2.0.2; Wrapper Maven 3.10.0; React 19.3.1; TypeScript 6.0.3; Vite lockfile **8.3.5**, trong khi package.json khai báo `^8.3.4`. Không suy ra phiên bản cài thực tế chỉ từ range trong package.json.
- Hai thư mục frontend `pages/cart/` và `pages/carts/` đều có sử dụng: trang carts import `GuestCartPage` từ cart. Không xóa nhầm vì tên trùng. Các tiện ích migration/collection cũ được giữ và đánh dấu tài liệu lịch sử; không đưa vào luồng setup mới.

Không có thay đổi nghiệp vụ/schema production. Bỏ một comment hướng dẫn chèn dependency đã lỗi thời trong pom; không xóa hàng loạt mã nguồn hoặc coi tên file tương tự là bằng chứng mã chết. TypeScript bật `noUnusedLocals`/`noUnusedParameters`, build và ESLint đạt; điều đó không phải chứng minh hình thức rằng toàn bộ Java/TS không còn mã chết. Các script/config mới đều có đường dùng trong hướng dẫn và đã được thực thi/xác minh; các file probe/log dùng riêng cho audit nằm ở `.cache` bị Git ignore.

## File tạo/chỉnh sửa

| File | Nội dung |
|---|---|
| `README.md` | Viết lại tiếng Việt, mục lục/badge, chức năng/stack/kiến trúc/thư mục, cài đặt/test/deploy/tích hợp/giới hạn |
| `.gitignore` | Thêm root node_modules, log và environment Postman local |
| `backend/.env.example` | Biến bắt buộc, dịch vụ tùy chọn, placeholder; HMAC bắt buộc nếu bật Redis |
| `frontend/.env.example` | Mặc định local dùng Vite proxy; chỉ dẫn origin build/deploy |
| `scripts/setup-local.mjs` | Sinh env local/secret ngẫu nhiên, không ghi đè file có sẵn |
| `compose.local.yml` | PostgreSQL 17/pgvector, volume/healthcheck local; backend profile app |
| `docker/local-init.sql` | Extension vector/hstore/uuid-ossp trên volume local mới, tách khỏi Flyway |
| `backend/pom.xml` | Thêm springdoc-openapi 3.1.1 tương thích Boot 4.1; bỏ comment mẫu thừa |
| `backend/src/main/java/com/example/backend/config/OpenApiConfig.java` | Metadata OpenAPI, scheme JWT Bearer và operation public |
| `backend/src/main/java/com/example/backend/security/SecurityConfig.java` | Cho GET Swagger/OpenAPI công khai; giữ quyền API nghiệp vụ |
| `backend/src/test/java/com/example/backend/deployment/ProductionReadinessTest.java` | Xác minh OpenAPI/Bearer/UI công khai và API riêng vẫn 401 |
| `postman/StationeryStore.postman_collection.json` | 11 nhóm, 138 request, ví dụ DTO, tự lưu JWT, assertion và guard local |
| `postman/README.md` | Fixture, ADMIN, multipart, trạng thái, ca lỗi, ghi chú collection cũ |
| `scripts/postman-smoke.mjs` | Trích 15 request có thể chạy với DB local mới |
| `docs/API_REFERENCE.md` | Danh mục mapping/phương thức/body/quyền thực tế |
| `docs/CONFIGURATION.md` | Danh sách biến backend/frontend và điều kiện tích hợp |
| `docs/LOCAL_VERIFICATION.md` | Newman, PostgreSQL opt-in tách fixture, browser E2E, kiểm tra env/Git |
| `docs/images/storefront.png`, `docs/images/cart.png` | Screenshot UI thật chạy local, API mock, không dữ liệu khách hàng |
| `docs/SUBMISSION_AUDIT.md` | Báo cáo này và checklist nộp |

Không thay đổi Dockerfile, application properties, migration đã áp dụng, package/lockfile frontend hoặc lịch sử Git. `.dockerignore` hiện có đã loại env/key/data nhạy cảm và được giữ nguyên nội dung.

## README đã hoàn thiện

Đủ các chủ đề yêu cầu: giới thiệu; URL demo có ghi nguồn và trạng thái chưa xác minh; Guest/Customer/Admin; stack đúng manifest/lockfile; Mermaid; cây thư mục; môi trường/clone/env; PostgreSQL/Flyway; backend/frontend; Docker; Swagger; Postman; test; Spring AI/Gemini/RAG/pgvector; Cloudinary/mail; Vercel/Render/Supabase; screenshot; thành viên dạng cần xác nhận; tài liệu môn học cần bổ sung; giới hạn thực tế.

Không tự tạo tên thành viên/MSSV, tỷ lệ đóng góp, nhật ký AI, commit hoặc tài khoản production. Không ghi các luồng demo payment là tích hợp ngân hàng thật; không ghi có mail xác nhận đơn, shipping provider hay refund tự động.

## Môi trường và kết quả kiểm tra

Môi trường: Windows 11/PowerShell, Oracle JDK 21.0.1 được chọn qua JAVA_HOME (Java mặc định máy là 25), Maven Wrapper 3.10.0, Node 22.17.0, npm 10.9.2, Docker Engine 29.9.2, PostgreSQL 17 qua image `pgvector/pgvector:0.8.1-pg17`; Newman 6.2.3. Docker daemon ban đầu chưa chạy; đã mở Docker Desktop và kiểm tra lại được.

| Lần chạy | Tổng | Passed | Failed/Error | Skipped | Kết quả |
|---|---:|---:|---:|---:|---|
| Backend `mvnw.cmd -B -ntp test` mặc định | 379 | 332 | 0/0 | 47 | BUILD SUCCESS |
| PostgreSQL mở rộng lần đầu, dùng chung DB | 28 | 24 | 4/0 | 0 | BUILD FAILURE; fixture ảnh hưởng count performance |
| PostgreSQL mở rộng chạy lại, tách DB theo nhóm | 28 | 28 | 0/0 | 0 | BUILD SUCCESS |
| Frontend `tests/*.test.mjs` | 52 | 52 | 0 | 0 | Đạt |
| Frontend `tests/apiErrors.test.ts` | 20 | 20 | 0 | 0 | Đạt |
| `npm run test:audit` | 16 checks | 16 | 0 | — | API mock, browser thật |
| `npm run test:cart` | 11 checks | 11 | 0 | — | API mock, browser thật |
| Backend `FullstackBrowserIntegrationTest` opt-in | 1 | 0 | 1/0 | 0 | Timeout ở bước lịch sử đơn hàng |
| Newman smoke trên H2 HTTP local | 15 request / 16 assertion | 15 / 16 | 0 | — | Đạt |
| Newman smoke trên Docker + PostgreSQL local | 15 request / 16 assertion | 15 / 16 | 0 | — | Đạt; chạy lại sau sửa guard cũng đạt |

Các lần chạy có lớp test trùng nhau, **không cộng chúng thành số test duy nhất**. 47 skipped của lần mặc định gồm các test PostgreSQL, Redis và browser opt-in. Chạy opt-in sau đó không làm thay đổi ý nghĩa thống kê của lần mặc định. Các script frontend chuyên biệt khác chưa chạy toàn bộ trong đợt này.

| Kiểm tra khác | Bằng chứng/kết quả |
|---|---|
| `npm ci` | Thành công; 182 package được cài, audit lúc chạy báo 0 vulnerabilities |
| ESLint | `npm run lint`: exit 0, không lỗi/cảnh báo được in |
| Frontend build | `tsc -b && vite build`: exit 0; Vite 8.3.5, 2265 module; origin `https://backend.example.com` chỉ dùng kiểm tra bundle |
| Maven Wrapper Windows | `--version` đúng Maven 3.10.0/Java 21; test chạy thành công |
| Maven Wrapper Linux | Đã chạy trong Docker build Java 21 (`dependency:go-offline`, package skipTests) |
| npm scripts | Đối chiếu đủ 29 script; các file script/test được tham chiếu đều tồn tại; không có script `npm test` |
| Compose config | `docker compose ... config --quiet`: exit 0, dùng env local audit riêng |
| Dockerfile | Build image thành công; image user `app`, container khởi động đúng entrypoint |
| Database mới | Container/volume local mới; Flyway áp dụng đủ V1–V6, sau đó Hibernate validate/startup thành công |
| Extension | Query PostgreSQL: vector 0.8.1, hstore 1.8, uuid-ossp 1.1; plpgsql 1.0 |
| Startup không dịch vụ ngoài | Backend Docker với AI/Redis false, không key Cloudinary/mail; `/actuator/health` HTTP 200, status UP |
| Swagger/OpenAPI | UI và `/v3/api-docs` HTTP 200 cả H2/MockMvc và Docker/PostgreSQL; OpenAPI 3.1.0, Bearer JWT; GET API riêng không token vẫn bị chặn |
| Collection | JSON Schema v2.1 hợp lệ; method/path tất cả request khớp OpenAPI, bao phủ cả hai giá trị kind Excel |
| Setup env | Chạy script trong bản sao fixture sạch, lần đầu tạo hai file; lần sau giữ nguyên; JWT giải mã ≥32 byte, không còn placeholder |
| `.gitignore` | `git check-ignore` xác nhận env/cache/target/node_modules/dist bị bỏ qua; không có `.env` thật đang tracked |
| Tài liệu | Kiểm tra liên kết file tương đối và JSON; `git diff --check` không lỗi whitespace |

Các log/report nguyên bản nằm trong `.cache/submission-*` trên máy kiểm tra; report Newman có JWT/tài khoản tổng hợp nên không đưa vào Git. Maven có warning metadata repository 401 và H2 mới hơn bản Flyway đã xác nhận, nhưng các lần test/build nêu đạt vẫn kết thúc exit 0. Không diễn giải warning thành test thất bại hoặc ngược lại.

Sau kiểm tra đã dừng H2 server audit, dừng container PostgreSQL test và chạy Compose down cho project `stationery-submission-audit`; volume local audit được giữ. Không dừng các container khác hoặc thay đổi file `.env` cá nhân có sẵn.

### Thất bại cần theo dõi

1. **Fixture PostgreSQL dùng chung:** bộ performance quan sát 150 sản phẩm thay vì 45 dự kiến sau các nhóm khác, có 4 assertion thất bại. Chạy lại với database riêng cho readiness/vector, RAG và performance đạt 28/28; không sửa test để nới assertion, không sửa nghiệp vụ. Quy trình tái lập đã ghi tại LOCAL_VERIFICATION.
2. **Browser fullstack:** `frontend/scripts/test-api-e2e.mjs:57` chờ `document.querySelectorAll("article").length === 2` và timeout. Hai check trước (product/guest cart và login/merge cart) đã in PASS; check checkout chưa hoàn tất vì bao gồm bước lịch sử. Backend wrapper test báo 1 failure, không lỗi JVM. Chưa xác minh nguyên nhân gốc API/UI/timing, chưa sửa trong phạm vi tài liệu. Cần điều tra luồng order history trước khi đánh dấu E2E đạt.
3. Lệnh kiểm tra HTTP H2 ban đầu dùng chuỗi argument Maven có khoảng trắng trong connection-init-sql đã lỗi do quoting; đã thay bằng khởi động Java với từng argument riêng để chạy smoke H2. Đây là lệnh probe của audit, không phải lệnh `mvnw.cmd spring-boot:run` thông thường trong README. Docker runtime và đường build Wrapper đã được xác minh độc lập.

## Chưa thể xác minh / thông tin cần nhóm bổ sung

- Tính sẵn sàng frontend/backend production và URL demo hiện hành; không truy cập database production hoặc tự deploy bản có Swagger.
- Credential/quota/model Gemini thật và chất lượng RAG trên catalog thật; pgvector test dùng embedding xác định/mock.
- Upload Cloudinary thật, mail SMTP/Resend thật, Redis server thật và luồng thanh toán/vận chuyển qua nhà cung cấp thật (chưa có tích hợp thanh toán/vận chuyển thật trong mã).
- Toàn bộ 138 request Postman với fixture ADMIN, đơn đã giao trong hạn trả, ảnh và file Excel thực. Hiện đã chạy smoke thành công/lỗi và có backend integration test cho nhiều nghiệp vụ, không đánh đồng với full collection run.
- Trải nghiệm clone từ tài khoản Git/máy giảng viên và thiết lập cloud từ dashboard thật; local Docker không chứng minh máy khác không bị chặn mạng/cổng.
- Danh sách thành viên, MSSV, lớp, giảng viên hướng dẫn, phân công/đóng góp thực tế; báo cáo môn học, slide, ERD/use case và video demo chính thức.
- Chưa secret-scan toàn bộ lịch sử Git. Kiểm tra lần này xác nhận env thực không tracked và file mới không lưu token/credential thật; `.gitignore` không xóa secret nếu đã có trong commit lịch sử.

## Checklist đối chiếu giảng viên

| Yêu cầu | Trạng thái |
|---|---|
| README hướng dẫn cài/chạy | Đã hoàn thiện bằng tiếng Việt |
| Clone máy khác làm theo README | Đã kiểm tra thành phần local/Wrapper/env/Docker; còn cần thử trên máy giảng viên hoặc máy sạch khác |
| Script tạo DB hoặc Docker | Có Compose local, extension init, Flyway V1–V6; đã chạy PostgreSQL mới |
| Postman Collection | Có 11 nhóm, 138 request, JWT, ca thành công/lỗi; smoke 15 request đạt; full fixture chưa chạy hết |
| Swagger/OpenAPI | Có runtime UI/JSON và JWT; đã xác minh local |
| Unit/Integration Test Service và Controller | Có sẵn và đã chạy; bổ sung test OpenAPI/security |
| Kiểm thử thành công và thất bại | Có Service/MockMvc và smoke 400/401/403/404; browser fullstack vẫn có 1 failure cần xử lý |
| Giữ lịch sử Git, không squash | Không commit/push/squash/rewrite history |
| Không để mã thừa/mã AI không sử dụng | File mới đều có sử dụng; lint/build đạt; không tuyên bố đã chứng minh toàn repo không có mã chết |
| Không lộ thông tin nhạy cảm | Mẫu chỉ placeholder; token/password collection để trống; env/cache bị ignore; lịch sử Git chưa secret-scan toàn bộ |
| Hồ sơ và thành viên đúng thực tế | Chừa nội dung cần nhóm xác nhận, chưa tạo dữ liệu giả |

## Đề xuất commit

Chưa thực hiện commit. Có thể dùng:

```text
docs: prepare StationeryStore submission guide and local API verification
```

Nếu muốn chia thành các commit riêng, giữ nguyên lịch sử hiện có:

```text
docs: document setup architecture integrations and submission audit
chore: add local PostgreSQL pgvector compose and environment templates
feat: expose JWT-enabled OpenAPI documentation
test: add Postman collection and local smoke workflow
```

Tham khảo tương thích springdoc từ [FAQ chính thức](https://springdoc.org/faq.html); hướng dẫn host dựa trên [Render Docker](https://render.com/docs/docker), [Vercel Vite](https://vercel.com/docs/frameworks/frontend/vite), [Supabase connection](https://supabase.com/docs/guides/database/connecting-to-postgres). Những nguồn này hỗ trợ cấu hình hạ tầng, không xác nhận deployment cụ thể của repository.
