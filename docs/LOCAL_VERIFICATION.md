# Kiểm tra trên môi trường local

Thực hiện theo README từ database mới; không trỏ bất kỳ URL/property test nào tới Supabase hoặc database có dữ liệu thật. Kết quả thực tế ngày 30/11/2026 ghi riêng trong [SUBMISSION_AUDIT](SUBMISSION_AUDIT.md).

## Smoke API bằng Newman

Khởi động backend local theo README rồi chạy tại gốc repository:

```powershell
node scripts/postman-smoke.mjs
npx --yes newman@6.2.3 run .cache/stationery-smoke.postman_collection.json
```

Script trích 15 request từ collection tổng hợp, giữ nguyên pre-request script và assertion. Tài khoản CUSTOMER/email/mật khẩu được sinh ngẫu nhiên cho mỗi lần chạy; có thao tác ghi vào DB local. Không gửi mail/upload/reindex. Bao gồm register/login/me, catalog, cart, checkout options và 8 ca lỗi. Mặc định cổng 10000; có thể truyền `http://localhost:10001` làm đối số cho script nếu backend kiểm thử dùng cổng đó. Không export report chứa JWT ra Git.

## PostgreSQL/pgvector opt-in

Các test hiện có dùng user `postgres`, password rỗng; vì thế **không dùng database Compose chạy ứng dụng** (user/password khác). Tạo container test riêng chỉ bind loopback, không volume nghiệp vụ. Cấu hình trust dưới đây chỉ dành cho container kiểm thử cô lập trên máy cá nhân:

```powershell
docker run --detach --name stationery-pg-test --publish 127.0.0.1:55435:5432 --env POSTGRES_HOST_AUTH_METHOD=trust --env POSTGRES_DB=postgres pgvector/pgvector:0.8.1-pg17
docker exec stationery-pg-test pg_isready -U postgres
```

Chờ `accepting connections`; chạy lần đầu trên container mới:

```powershell
docker exec stationery-pg-test psql -U postgres -c 'CREATE DATABASE readiness_test;'
docker exec stationery-pg-test psql -U postgres -c 'CREATE DATABASE rag_test;'
docker exec stationery-pg-test psql -U postgres -c 'CREATE DATABASE performance_test;'
cd backend
$env:TEST_POSTGRES_URL='jdbc:postgresql://localhost:55435/readiness_test'
.\mvnw.cmd -B -ntp '-Dtest=PostgreSqlReadinessTest,PgVectorPostgresTest,UserProfilePostgreSqlTest,RagPostgreSqlHydrationIntegrationTest,PostgreSqlReadQueryPerformanceTest' '-Dprofile.postgres.url=jdbc:postgresql://localhost:55435/postgres' '-Drag.postgres.url=jdbc:postgresql://localhost:55435/rag_test' '-Dperformance.postgres.url=jdbc:postgresql://localhost:55435/performance_test' '-Dspring.config.import=' test
Remove-Item Env:TEST_POSTGRES_URL
```

`-Dspring.config.import=` ngăn nạp cấu hình cá nhân; test định nghĩa datasource local và AI mock/disabled. Mỗi nhóm fixture dùng database riêng. Không trỏ tất cả property về `/postgres`: RAG fixture có thể tồn tại ngoài transaction của test khác, làm sai số lượng tổng của bộ performance. Khi chạy lại, dùng database/container test mới để bảo đảm fixture sạch. `UserProfilePostgreSqlTest` hiện giới hạn URL kết thúc `/postgres`; không thay nó thành URL production.

Các lớp kiểm tra:

| Test | Phạm vi |
|---|---|
| `PostgreSqlReadinessTest` | Flyway V1–V6, Hibernate validate, API/health/security/OpenAPI trên PostgreSQL thật |
| `PgVectorPostgresTest` | Extension, lưu/truy vấn vector 3072 chiều, metadata và pool; embedding mock, không gọi Google |
| `RagPostgreSqlHydrationIntegrationTest` | Hydrate catalog/RAG trên PostgreSQL; không gọi provider thật |
| `PostgreSqlReadQueryPerformanceTest` | Nội dung response và giới hạn query, không phải benchmark production |
| `UserProfilePostgreSqlTest` | Hồ sơ, validation và ghi đồng thời trên PostgreSQL |

Sau khi xong có thể dừng **đúng container test do bạn tạo**, không tác động database ứng dụng:

```powershell
docker stop stationery-pg-test
```

Redis integration/benchmark là opt-in riêng qua `test.redis.port` / `test.redis.benchmark`; chưa chạy trong đợt nghiệm thu này. Xem [redis-integration](redis-integration.md), không xem test skipped như đã passed.

## Browser fullstack thật (tùy chọn)

Cần `npm ci` ở frontend, Node 22 và Chrome/Edge/Chromium. Từ `backend/`:

```powershell
$env:RUN_BROWSER_E2E='true'
.\mvnw.cmd '-Dtest=FullstackBrowserIntegrationTest' '-Dspring.config.import=' test
Remove-Item Env:RUN_BROWSER_E2E
```

Test khởi động Spring Boot HTTP trên cổng ngẫu nhiên, H2 riêng, fixture giả và Vite cổng 5199; upload được mock. Khác với `npm run test:audit` / `npm run test:cart` là browser test dùng API mock. Không cần credential production.

## Xác minh cấu hình mẫu và Git

`node scripts/setup-local.mjs` cần chạy từ bản clone mới; không ghi đè `.env` đã tồn tại. `.env`, `.env.*` (trừ `.env.example`), `.cache`, `target`, `node_modules` và `dist` bị ignore. `.dockerignore` backend loại env, private key và dữ liệu migration khỏi build context. Trước khi tự commit, kiểm tra `git diff --cached`; không thêm env hoặc report Newman có JWT.

Lệnh clone, thao tác tạo project cloud, credential thật và truy cập demo từ máy khác cần chủ repository xác minh thủ công; kiểm thử local không chứng minh hạ tầng production đang hoạt động.
