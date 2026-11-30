# StationeryStore

![Java 21](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white)
![Spring Boot 4.1.1](https://img.shields.io/badge/Spring_Boot-4.1.1-6DB33F?logo=springboot&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)

Ứng dụng bán văn phòng phẩm cho môn **Lập trình WWW (Java)**, gồm cửa hàng React, trang quản trị và REST API Spring Boot. Hệ thống hỗ trợ danh mục, giỏ hàng, đặt hàng, mã giảm giá, đánh giá và xử lý trả hàng. Trợ lý mua sắm Gemini/RAG là tích hợp tùy chọn; các luồng bán hàng cơ bản chạy local không cần API key bên ngoài.

## Mục lục

- [Demo](#demo)
- [Chức năng](#chức-năng)
- [Công nghệ](#công-nghệ)
- [Kiến trúc](#kiến-trúc)
- [Cấu trúc repository](#cấu-trúc-repository)
- [Cài đặt và chạy local](#cài-đặt-và-chạy-local)
- [PostgreSQL và Flyway](#postgresql-và-flyway)
- [Docker](#docker)
- [Swagger và API](#swagger-và-api)
- [Postman](#postman)
- [Kiểm thử](#kiểm-thử)
- [Spring AI, Gemini, RAG và pgvector](#spring-ai-gemini-rag-và-pgvector)
- [Cloudinary và email](#cloudinary-và-email)
- [Triển khai](#triển-khai)
- [Hình ảnh giao diện](#hình-ảnh-giao-diện)
- [Thành viên nhóm](#thành-viên-nhóm)
- [Tài liệu đồ án](#tài-liệu-đồ-án)
- [Hạn chế hiện tại](#hạn-chế-hiện-tại)

## Demo

| Thành phần | URL ghi nhận trong repository |
|---|---|
| Frontend | [stationery-store-nu.vercel.app](https://stationery-store-nu.vercel.app) |
| Backend | [stationery-store-ak08.onrender.com](https://stationery-store-ak08.onrender.com) |
| Swagger sau khi triển khai bản có OpenAPI | `https://<BACKEND_HOST>/swagger-ui/index.html` |

Frontend lấy từ cấu hình CORS mặc định; backend lấy từ `docs/redis-integration.md`. **Chưa xác minh tính sẵn sàng production trong đợt rà soát này**; chủ repository cần xác nhận/cập nhật trước khi nộp. Các thay đổi hiện tại chưa được deploy.

## Chức năng

| Vai trò | Chức năng đã hiện thực |
|---|---|
| Guest | Xem/tìm/lọc sản phẩm theo danh mục, giá, thương hiệu, đánh giá, tồn kho và khuyến mãi; xem biến thể/đánh giá; giỏ hàng trên trình duyệt; đăng ký/đăng nhập, yêu cầu đặt lại mật khẩu; chat mua sắm và gợi ý phổ biến |
| Customer | Gộp giỏ khách sau đăng nhập; cập nhật giỏ; quote checkout/áp coupon; đặt đơn, xem lịch sử/chi tiết, hủy theo điều kiện; sửa hồ sơ/đổi mật khẩu; wishlist trên trình duyệt; đánh giá sản phẩm đã mua; trả hàng với ảnh minh chứng và ước tính hoàn tiền; gợi ý cá nhân/gần đây |
| Admin | Dashboard/thống kê; quản lý sản phẩm, biến thể/tồn kho, đơn hàng/trạng thái và thu COD, coupon, quyền/trạng thái tài khoản, đánh giá; duyệt trả hàng, nhận/kiểm kê hàng tốt/hỏng; xuất Excel và nhập Excel sản phẩm/khuyến mãi có preview/confirm; đồng bộ vector |

Trang quản trị ở `/dashboard`; quyền được kiểm tra tại Spring Security và Service. Thanh toán thực tế hiện dùng **COD**; các phương thức demo cần bật riêng và không gọi cổng thanh toán/ngân hàng thật. Đánh giá có ảnh và tạo yêu cầu trả hàng cần Cloudinary. Contact form mở ứng dụng email qua `mailto:`, không gửi qua backend.

## Công nghệ

Phiên bản đối chiếu `backend/pom.xml`, Maven Wrapper và `frontend/package-lock.json`:

| Thành phần | Công nghệ |
|---|---|
| Backend | Java 21, Spring Boot 4.1.1, MVC, Data JPA/Hibernate, Bean Validation |
| Bảo mật | Spring Security, OAuth2 Resource Server, JWT HS256, BCrypt; JWT mặc định 60 phút |
| Database | PostgreSQL; local Docker: PostgreSQL 17 + pgvector 0.8.1; Flyway V1–V6, schema `store` |
| Frontend | React/React DOM 19.3.1, TypeScript 6.0.3, Vite 8.3.5 (package.json: ^8.3.4), React Router 7.18.5 |
| UI/data | Tailwind CSS 4.3.3, CSS Modules, TanStack Query 5.108.4, React Toastify, Lucide |
| AI | Spring AI 2.0.2, Gemini chat/embedding, PgVectorStore |
| Tích hợp | Cloudinary SDK 2.6.0, SMTP hoặc Resend, Redis tùy chọn, Apache POI 6.0.0 |
| Tài liệu/test | springdoc-openapi 3.1.1, Swagger UI; JUnit Jupiter/Mockito/MockMvc/H2; Node test runner; browser test qua Chrome DevTools Protocol |
| Build | Maven 3.10.0 qua Wrapper 3.3.4; npm lockfile; Dockerfile nhiều stage |

`package.json` dùng khoảng phiên bản; `npm ci` cài theo lockfile. SQL Server xuất hiện trong ghi chú lịch sử, không phải database của cấu hình hiện tại.

## Kiến trúc

```mermaid
flowchart LR
    B[Trình duyệt Guest / Customer / Admin] --> F[React + Vite]
    F -->|REST /api + JWT Bearer| S[Spring Security + Controller]
    S --> L[Service: nghiệp vụ và transaction]
    L --> R[Spring Data JPA / Repository]
    R --> DB[(PostgreSQL - schema store)]
    M[Flyway V1-V6] --> DB
    L -->|tùy chọn| C[Cloudinary: ảnh review / trả hàng]
    L -->|tùy chọn| E[SMTP / Resend: khôi phục mật khẩu]
    L -->|tùy chọn| REDIS[(Redis: cache / rate limit / reset store)]
    L --> AI[ShoppingChat / Recommendation / CatalogAi]
    AI -->|khi bật AI| G[Gemini chat + embedding]
    AI -->|pool JDBC riêng| V[(pgvector - public / extensions)]
```

Backend theo lớp Controller → Service → Repository/Entity, DTO cho request/response. Giá, giảm giá, phí giao hàng và tồn kho được kiểm tra tại server. Các thao tác đặt/hủy đơn, coupon và trả hàng có transaction/khóa theo nghiệp vụ. JWT stateless; vai trò/trạng thái tài khoản được đọc lại từ DB. Frontend dùng query cache theo phiên; guest cart và wishlist lưu local.

## Cấu trúc repository

```text
.
├── backend/
│   ├── .mvn/wrapper/          # Maven Wrapper
│   ├── .env.example
│   ├── Dockerfile
│   ├── pom.xml
│   ├── postman/              # Collection lịch sử
│   ├── scripts/              # Tiện ích migration/import, SQL preflight
│   └── src/
│       ├── main/java/com/example/backend/
│       │   ├── ai/
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── excel/
│       │   ├── model/
│       │   ├── repositories/
│       │   ├── security/
│       │   └── services/impl/
│       ├── main/resources/   # application*.properties, db/migration/V1–V6
│       └── test/             # Unit, integration và MockMvc
├── frontend/
│   ├── .env.example
│   ├── public/images/
│   ├── scripts/              # Browser tests
│   ├── tests/                # Node unit/regression tests
│   └── src/                  # assets, components, hooks, layouts, pages,
│                             # routes, services, utils
├── scripts/setup-local.mjs
├── docker/local-init.sql
├── compose.local.yml         # Database nghiệp vụ + backend tùy chọn
├── docker-compose.yml        # Kho vector riêng có sẵn
├── postman/                  # Collection tổng hợp và hướng dẫn
└── docs/                     # Báo cáo, API, cấu hình và ảnh
```

## Cài đặt và chạy local

### Yêu cầu môi trường

- Git, **JDK 21**, `JAVA_HOME` trỏ đúng JDK; không cần cài Maven riêng.
- Node.js **22.17+ trong nhánh 22**, npm 10+; phiên bản đã kiểm tra: Node 22.17.0. Một số script dùng tính năng strip TypeScript của Node 22.
- Docker Desktop/Engine đang chạy và Compose v2, hoặc PostgreSQL cài riêng.
- Cổng local: frontend `5173`, backend `10000`, PostgreSQL Compose `5434`; kho vector riêng có sẵn dùng `5433`.
- Chrome/Edge/Chromium nếu chạy browser test.

### 1. Clone và tạo cấu hình

```powershell
git clone https://github.com/MinhKiet05/stationery-store.git
cd stationery-store
node scripts/setup-local.mjs
```

Script tạo `backend/.env` và `frontend/.env.local`, sinh mật khẩu database và JWT key ngẫu nhiên; **không ghi đè file có sẵn**. Nếu đã có `.env`, kiểm tra nó trỏ về database local trước khi chạy. Có thể copy hai `.env.example` thủ công và thay placeholder. Backend đọc theo Java properties `KEY=value`, không thêm dấu nháy hoặc `export`.

| Biến backend | Bắt buộc | Giá trị local |
|---|---|---|
| `DATABASE_URL` | Có | `jdbc:postgresql://localhost:5434/stationery_store` (JDBC URL) |
| `DB_USERNAME`, `DB_PASSWORD` | Có | Tài khoản PostgreSQL local; script sinh password |
| `JWT_SECRET_BASE64` | Có | Base64 giải mã được ít nhất 32 byte; script sinh key |
| `FRONTEND_URL` | Cần đặt cho local | `http://localhost:5173`; phân biệt `localhost` và `127.0.0.1` |
| `PORT` | Không | `10000` |
| `AI_ENABLED`, `REDIS_ENABLED`, `DEMO_PAYMENTS_ENABLED` | Không | `false` để thử luồng cơ bản |

Backend nạp `.env` khi chạy từ `backend/` hoặc gốc repo; biến môi trường hệ điều hành/tham số CLI có ưu tiên cao hơn. Xem [danh sách biến đầy đủ](docs/CONFIGURATION.md).

Frontend local giữ `VITE_API_BASE_URL=` rỗng để proxy `/api` qua `DEV_API_PROXY_TARGET=http://localhost:10000`. Nếu điền origin HTTPS, frontend gọi origin đó thay vì local. Mọi biến `VITE_*` được đưa vào browser; không đặt secret trong đó.

### 2. Khởi tạo PostgreSQL

Từ gốc repo:

```powershell
docker compose --env-file backend/.env -f compose.local.yml up -d db
docker compose --env-file backend/.env -f compose.local.yml ps
```

Chờ `db` ở trạng thái `healthy`. Compose tạo database `stationery_store`, user theo `.env`, bind `127.0.0.1:5434` và volume riêng. Script init tạo extension; Flyway tạo bảng nghiệp vụ khi backend khởi động.

### 3. Chạy Backend

Mở terminal mới từ gốc repo:

```powershell
cd backend
.\mvnw.cmd --version
.\mvnw.cmd spring-boot:run
```

macOS/Linux dùng `chmod +x mvnw` rồi `./mvnw spring-boot:run` trong `backend/`. Backend: `http://localhost:10000`; health: [http://localhost:10000/actuator/health](http://localhost:10000/actuator/health). Khởi động thành công có Flyway V1–V6 và Hibernate validate không báo lỗi.

### 4. Chạy Frontend

Mở terminal mới từ gốc repo:

```powershell
cd frontend
npm ci
npm run dev -- --host localhost --port 5173 --strictPort
```

Mở [http://localhost:5173](http://localhost:5173), dùng đúng origin `FRONTEND_URL`. Database mới **không có dữ liệu demo/tài khoản mặc định**. Đăng ký CUSTOMER trên UI hoặc Postman. Tạo ADMIN local và dữ liệu theo [hướng dẫn Postman](postman/README.md#dữ-liệu-và-quyền); không cần lấy dữ liệu production.

## PostgreSQL và Flyway

Nếu không dùng Docker, tạo database/user bằng pgAdmin hoặc psql trên PostgreSQL local, cập nhật ba biến database. Ví dụ trong phiên quản trị local:

```sql
CREATE USER stationery_local WITH PASSWORD '<LOCAL_PASSWORD>';
CREATE DATABASE stationery_store OWNER stationery_local;
```

Kết nối lại vào database vừa tạo. Các extension sau chỉ cần cho AI/vector, không cần cho bảng bán hàng; PostgreSQL phải cài gói pgvector trước. Nếu user không có quyền, quản trị viên local tạo extension:

```sql
CREATE SCHEMA IF NOT EXISTS extensions;
CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS hstore WITH SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA extensions;
```

Image Compose đã có pgvector. Flyway chỉ quản lý schema `store`; vector tách ở `public`/`extensions`. Cấu hình: `ddl-auto=validate`, `baseline-on-migrate=false`, `clean-disabled=true`. Không sửa migration đã áp dụng hoặc đổi sang `ddl-auto=update` để chữa lỗi schema.

| Migration | Nội dung |
|---|---|
| V1 | Schema nghiệp vụ ban đầu |
| V2 | Mở rộng handle/URL sản phẩm |
| V3 | Nhận hàng trả và kiểm kê |
| V4 | Ảnh đánh giá |
| V5 | Giao hàng và thanh toán demo |
| V6 | Minh chứng trả hàng và ước tính hoàn tiền |

Kiểm tra qua psql (thay user nếu đã đổi `.env`):

```powershell
docker compose --env-file backend/.env -f compose.local.yml exec db psql -U stationery_local -d stationery_store
```

```sql
SELECT version, description, success FROM store.flyway_schema_history ORDER BY installed_rank;
SELECT extname, extversion FROM pg_extension ORDER BY extname;
```

## Docker

Chạy PostgreSQL và backend bằng Docker, frontend vẫn chạy Vite. Dừng backend Maven trước để tránh trùng cổng:

```powershell
docker compose --env-file backend/.env -f compose.local.yml --profile app up --build -d
docker compose --env-file backend/.env -f compose.local.yml logs backend
docker compose --env-file backend/.env -f compose.local.yml --profile app down
```

`down` giữ volume. Backend container dùng host `db:5432`, không dùng `localhost:5434`. Profile `app` tắt AI/Redis và không truyền credential dịch vụ bên ngoài. Dockerfile dùng Java 21, build nhiều stage, runtime user không phải root và giới hạn bộ nhớ JVM; build image bỏ qua test nên cần test riêng.

```powershell
docker build -t stationerystore-backend:local ./backend
```

`docker-compose.yml` có sẵn chỉ chạy database vector `stationery_ai` trên `5433`, không thay thế database nghiệp vụ. Nếu cần kho riêng, điền `PGVECTOR_USERNAME`/`PGVECTOR_PASSWORD` trong `.env`, chạy `docker compose --env-file backend/.env up -d pgvector`, đặt `PGVECTOR_URL=jdbc:postgresql://localhost:5433/stationery_ai` cho backend Maven. Không cần chạy cả hai Compose cho chức năng cơ bản.

## Swagger và API

- UI: [http://localhost:10000/swagger-ui/index.html](http://localhost:10000/swagger-ui/index.html).
- JSON: [http://localhost:10000/v3/api-docs](http://localhost:10000/v3/api-docs).
- Login bằng `POST /api/auth/login`, lấy `accessToken`, bấm **Authorize**, nhập JWT không kèm `Bearer `. API ADMIN cần role ADMIN trong DB.
- GET tài liệu công khai; API nghiệp vụ vẫn kiểm tra quyền. OpenAPI bỏ yêu cầu Bearer cho các operation public. Logout stateless: client bỏ JWT; endpoint logout không thu hồi token đã phát.
- [Danh mục API đầy đủ](docs/API_REFERENCE.md): Controller, method, body và quyền. OpenAPI local sinh **94 path / 122 operation**; mapping có các biến thể cùng method/path theo content type/query `page`.

Các module: auth, users, products, product-variants, product-types, vendors, tags, cart, checkout, orders, coupons, reviews, returns, tracking, recommendations, AI và admin dưới `/api`. Đọc DTO/Swagger trước khi sửa trạng thái hoặc gửi multipart. Không có endpoint tạo ADMIN công khai hoặc thanh toán thật.

## Postman

Import [StationeryStore.postman_collection.json](postman/StationeryStore.postman_collection.json): 11 nhóm module, biến `baseUrl`/`accessToken`, tự lưu JWT, JSON/multipart và assertion thành công/thất bại. Đọc [hướng dẫn fixture và thứ tự chạy](postman/README.md). Collection chỉ cho phép địa chỉ loopback; file trong Git không có token/password thực. Không Run all khi chưa có fixture ADMIN/media/đơn đã giao.

## Kiểm thử

Backend:

```powershell
cd backend
.\mvnw.cmd test
```

Service unit test và integration/MockMvc kiểm tra thành công, validation, quyền sở hữu, 401/403/404, checkout, tồn kho, coupon, trả hàng, profile và AI fallback. Test mặc định dùng H2; PostgreSQL/Redis/browser thật là opt-in nên có skipped. Không trỏ biến test vào database đang sử dụng; xem [quy trình local và cách tách fixture](docs/LOCAL_VERIFICATION.md).

Frontend:

```powershell
cd frontend
npm ci
npm run lint
node --test --test-concurrency=1 tests/*.test.mjs
npm run test:api-errors
npm run test:audit
npm run test:cart
```

Hai script browser cuối dùng API mock và cần Chrome/Edge/Chromium; đặt `CHROME_PATH` nếu không tự tìm được. Xem `npm run` cho script chuyên biệt khác; không có script chung `npm test`. Browser fullstack thật là opt-in ở backend.

Build yêu cầu backend origin HTTPS công khai, không có `/api`, query, fragment hay user/password. Chỉ kiểm tra biên dịch có thể dùng origin mẫu:

```powershell
$env:VITE_API_BASE_URL='https://backend.example.com'
npm run build
Remove-Item Env:VITE_API_BASE_URL
```

Bản triển khai phải thay origin thật trước build. `npm run preview` xem `dist` nhưng không có dev proxy; bản build origin mẫu không dùng để demo kết nối API. Kết quả kiểm thử, kể cả lần thất bại/rerun: [báo cáo nghiệm thu](docs/SUBMISSION_AUDIT.md).

## Spring AI, Gemini, RAG và pgvector

`AI_ENABLED=false` mặc định. Gemini client/vector pool khởi tạo lazy; app chạy khi thiếu Gemini/pgvector. Chat có nhánh tìm catalog/fallback; gợi ý phổ biến/gần đây có nhánh không dùng Gemini. Khi đã có key và DB vector local:

```dotenv
AI_ENABLED=true
GEMINI_API_KEY=<GEMINI_API_KEY>
GEMINI_CHAT_MODEL=gemini-2.5-flash-lite
GEMINI_EMBEDDING_MODEL=gemini-embedding-001
GEMINI_EMBEDDING_DIMENSIONS=3072
PGVECTOR_URL=jdbc:postgresql://localhost:5434/stationery_store
PGVECTOR_USERNAME=stationery_local
PGVECTOR_PASSWORD=<LOCAL_DATABASE_PASSWORD>
PGVECTOR_TABLE=stationery_vectors_gemini
```

Model trên là mặc định `application.properties`, không cam kết luôn sẵn trên tài khoản Google. RAG: tài liệu catalog → embedding → PgVectorStore → tìm ứng viên → hydrate/kiểm tra từ DB nghiệp vụ → chọn sản phẩm/trả lời. Trọng số hành vi xem/thêm giỏ/mua và suy giảm theo thời gian phục vụ cá nhân hóa; browser chỉ được gửi `VIEW_PRODUCT`.

Vector pool riêng tối đa 3 kết nối, search path `public, extensions`. 3072 chiều dùng exact search; code chỉ dùng HNSW khi chiều ≤2000. Đổi model/chiều phải chọn bảng vector mới. Không đặt vector trong Flyway nghiệp vụ.

`ProductIndexJob` tự đồng bộ khi bật AI: lần đầu khoảng 15 giây, lặp mặc định 60 giây; có `POST /api/admin/ai/index` cho ADMIN. Bật AI có thể tiêu quota ngay cả khi chưa chat. Profile `ai` chỉ thay logging, không tự bật AI. Kiểm tra local không gọi Gemini thật.

## Cloudinary và email

| Dịch vụ | Biến | Khi chưa cấu hình |
|---|---|---|
| Cloudinary | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Review text-only dùng được; upload review/ảnh trả hàng không hoàn tất |
| SMTP | `MAIL_PROVIDER=smtp`, host/port/username/password và `MAIL_FROM` | Không gửi được mail reset; không chặn khởi động |
| Resend | `MAIL_PROVIDER=resend`, `RESEND_API_KEY`, `MAIL_FROM` | Dùng thay SMTP qua HTTPS |
| Redis | `REDIS_ENABLED=true`, host/port/user/password/SSL và `PASSWORD_RESET_HMAC_SECRET_BASE64` (≥32 byte sau giải mã) | Mặc định dùng nhánh local; xem [tài liệu Redis](docs/redis-integration.md) |

Mail phục vụ **khôi phục mật khẩu**, chưa có tích hợp mail xác nhận đơn. URL reset mặc định `FRONTEND_URL/reset-password`; các tùy chọn HMAC/OTP xem [cấu hình](docs/CONFIGURATION.md). Multipart giới hạn 5MB/file, 26MB/request; validator ảnh còn kiểm tra định dạng, số lượng, kích thước.

## Triển khai

Hướng dẫn cấu hình; đợt rà soát này không deploy:

1. **Supabase:** tạo database mới, lấy JDBC URL với `sslmode=require`, user/password từ dashboard. Chọn direct connection hoặc **session pooler** phù hợp IPv4/IPv6 của host; không mặc định dùng transaction pooler cho Flyway/JPA. Cấp quyền schema `store`; chuẩn bị extension/kho vector nếu bật AI. Xem [kết nối Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres).
2. **Render:** Web Service loại Docker, Root Directory `backend`, Dockerfile `Dockerfile`, context `backend/`. Khai báo bốn biến bắt buộc, `FRONTEND_URL` bằng origin Vercel; ban đầu tắt AI/Redis/demo payments. Port lấy `PORT`, mặc định `10000`; health `/actuator/health`. Flyway chạy khi startup. Xem [Render Docker](https://render.com/docs/docker).
3. **Vercel:** Root Directory `frontend`, framework Vite, Node 22, install `npm ci`, build `npm run build`, output `dist`. Đặt `VITE_API_BASE_URL=https://<RENDER_BACKEND_HOST>` không thêm `/api`. `frontend/vercel.json` có SPA rewrite. Đổi biến Vite phải build/deploy lại. Xem [Vite trên Vercel](https://vercel.com/docs/frameworks/frontend/vite).
4. Sau triển khai: tự kiểm tra health, Swagger, CORS, login và luồng mua bằng dữ liệu demo riêng. Giữ secret trong dashboard host; không đưa vào `VITE_*`, collection hoặc screenshot. Không chạy script migration dữ liệu lịch sử vào production để thử cài đặt.

## Hình ảnh giao diện

Ảnh chụp frontend hiện tại ở local với API mock kiểm thử, không phải dữ liệu production. Số liệu/banner quảng bá trong UI không phải thống kê kinh doanh được xác minh.

![Trang chủ StationeryStore](docs/images/storefront.png)

![Giỏ hàng Guest](docs/images/cart.png)

## Thành viên nhóm

Chưa có danh sách thành viên/MSSV/phân công được xác nhận. Nhóm cần điền dữ liệu thật trước khi nộp; không suy luận từ Git hoặc trang giới thiệu cửa hàng.

| Họ và tên | MSSV | Phần việc |
|---|---|---|
| Trần Huỳnh Minh Kiệt | 23696901 | AI, Login, Reset password |
| Nguyễn Huy Hoàng | 23679011 | Chi tiết sản phẩm, luồng giờ hàng-thanh toán |
| Trần Hiếu | 23710931 | Model,đánh giá sản phẩm, trả hàng |
| Nguyễn Tiến Đạt | 23683961 | Danh mục sản phẩm, Dashboard |
| Đinh Tấn Khiêm | 23697291 | Nhà cung cấp, Nhãn sản phẩm |
## Tài liệu đồ án

- [Báo cáo nghiệm thu và checklist giảng viên](docs/SUBMISSION_AUDIT.md).
- [Biến môi trường đầy đủ](docs/CONFIGURATION.md), [quy trình kiểm tra local](docs/LOCAL_VERIFICATION.md).
- [Danh mục API](docs/API_REFERENCE.md), [Postman](postman/README.md).
- Audit lịch sử: [fullstack](docs/FULLSTACK_AUDIT_REPORT.md), [checkout/notification](docs/CHECKOUT_NOTIFICATION_AUDIT.md), [sự cố gửi return](docs/RETURN_SUBMISSION_INCIDENT.md), [Redis](docs/redis-integration.md).
- [Mẫu import Excel](docs/import-samples/import-guide.txt).

Báo cáo môn học, slide, đặc tả/use case, ERD và video demo chính thức: **chưa có bản được xác nhận trong repository; nhóm cần bổ sung/link tài liệu thật**. Audit lịch sử không thay thế hồ sơ nộp chính thức.

## Hạn chế hiện tại

- Không seed dữ liệu demo hoặc ADMIN khi tạo DB mới; cần chuẩn bị dữ liệu local.
- Chưa có thanh toán/refund hoặc vận chuyển qua nhà cung cấp thật; ước tính/trạng thái hoàn tiền không chuyển tiền tự động.
- Wishlist/giỏ Guest nằm trên browser; wishlist chưa đồng bộ theo tài khoản.
- Logout chưa có blacklist; JWT còn giá trị tới khi hết hạn, dù quyền/trạng thái user được đọc lại từ DB.
- Thiếu Cloudinary chưa chạy được tạo return thành công; thiếu mail provider chưa thử reset email thật.
- Gemini có thể lỗi/quota hoặc thiếu vector; kết quả fallback không chứng minh RAG hoạt động. Chưa thử Gemini/email/Cloudinary thật trong đợt rà soát.
- Bộ PostgreSQL nâng cao cần database riêng theo fixture; Redis/browser opt-in không được tính passed khi skipped.
- Production, thông tin nhóm và hồ sơ nộp còn cần xác nhận. Giữ nguyên lịch sử Git; chưa commit/push/deploy/squash.
