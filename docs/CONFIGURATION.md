# Biến môi trường và cấu hình

Nguồn: `backend/src/main/resources/application.properties`, `application-ai.properties`, `SecurityConfig`, `AiProperties`, `frontend/vite.config.ts` và các dịch vụ gửi mail/cache. Bảng giữ nguyên biểu thức mặc định để phân biệt chuỗi rỗng, giá trị cố định và fallback sang biến khác. Không dùng credential production để thử.

## Backend

Bắt buộc cho ứng dụng chính: `DATABASE_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET_BASE64`. JWT Base64 phải giải mã được ít nhất 32 byte; DB URL phải bắt đầu `jdbc:postgresql://`. Cần PostgreSQL chạy được trước startup. Local cần đặt `FRONTEND_URL` đúng Vite origin; mặc định là URL demo HTTPS.

`.env` dùng Java properties, không phải shell script. Chạy từ `backend/` hoặc gốc repo để đường dẫn import hoạt động. Biến môi trường/CLI ưu tiên hơn file. `scripts/setup-local.mjs` sinh cấu hình dùng loopback và secret ngẫu nhiên, không ghi đè file hiện có. `.env.example` chỉ chứa placeholder/giá trị local.

| Biến | Property và biểu thức cấu hình (nguyên văn) |
|---|---|
| `AI_CART_WEIGHT` | `app.ai.cart-weight=${AI_CART_WEIGHT:3}` |
| `AI_CHAT_REQUESTS_PER_MINUTE` | `app.ai.chat-requests-per-minute=${AI_CHAT_REQUESTS_PER_MINUTE:10}` |
| `AI_ENABLED` | `app.ai.enabled=${AI_ENABLED:false}` |
| `AI_HALF_LIFE_DAYS` | `app.ai.half-life-days=${AI_HALF_LIFE_DAYS:30}` |
| `AI_HISTORY_DAYS` | `app.ai.history-days=${AI_HISTORY_DAYS:180}` |
| `AI_INDEX_DELAY_MS` | `app.ai.index-delay-ms=${AI_INDEX_DELAY_MS:60000}` |
| `AI_LOG_LEVEL` | `logging.level.com.example.backend.ai=${AI_LOG_LEVEL:INFO}`<br>`logging.level.com.example.backend.services.impl.ShoppingChatServiceImpl=${AI_LOG_LEVEL:INFO}` |
| `AI_PURCHASE_WEIGHT` | `app.ai.purchase-weight=${AI_PURCHASE_WEIGHT:5}` |
| `AI_TIMEOUT` | `app.ai.timeout=${AI_TIMEOUT:30s}` |
| `AI_VECTOR_TIMEOUT` | `app.ai.vector-timeout=${AI_VECTOR_TIMEOUT:5s}` |
| `AI_VIEW_WEIGHT` | `app.ai.view-weight=${AI_VIEW_WEIGHT:1}` |
| `CACHE_ENVIRONMENT` | `app.cache.environment=${CACHE_ENVIRONMENT:local}` |
| `CLOUDINARY_API_KEY` | `app.cloudinary.api-key=${CLOUDINARY_API_KEY:}` |
| `CLOUDINARY_API_SECRET` | `app.cloudinary.api-secret=${CLOUDINARY_API_SECRET:}` |
| `CLOUDINARY_CLOUD_NAME` | `app.cloudinary.cloud-name=${CLOUDINARY_CLOUD_NAME:}` |
| `DATABASE_URL` | `spring.datasource.url=${DATABASE_URL}`<br>`app.ai.vector-url=${PGVECTOR_URL:${DATABASE_URL:}}` |
| `DB_PASSWORD` | `spring.datasource.password=${DB_PASSWORD}`<br>`app.ai.vector-password=${PGVECTOR_PASSWORD:${DB_PASSWORD:}}` |
| `DB_USERNAME` | `spring.datasource.username=${DB_USERNAME}`<br>`app.ai.vector-username=${PGVECTOR_USERNAME:${DB_USERNAME:}}` |
| `DEMO_PAYMENTS_ENABLED` | `app.payments.demo-enabled=${DEMO_PAYMENTS_ENABLED:false}` |
| `FORGOT_MAX_REQUESTS` | `app.rate-limit.forgot-limit=${FORGOT_MAX_REQUESTS:3}` |
| `FORGOT_WINDOW_SECONDS` | `app.rate-limit.forgot-window-seconds=${FORGOT_WINDOW_SECONDS:900}` |
| `FRONTEND_RESET_PASSWORD_URL` | `app.frontend.reset-password-url=${FRONTEND_RESET_PASSWORD_URL:${app.frontend.url}/reset-password}` |
| `FRONTEND_URL` | `app.frontend.url=${FRONTEND_URL:https://stationery-store-nu.vercel.app}` |
| `GEMINI_API_KEY` | `app.ai.gemini-api-key=${GEMINI_API_KEY:}` |
| `GEMINI_CHAT_MODEL` | `app.ai.chat-model=${GEMINI_CHAT_MODEL:gemini-2.5-flash-lite}` |
| `GEMINI_EMBEDDING_DIMENSIONS` | `app.ai.embedding-dimensions=${GEMINI_EMBEDDING_DIMENSIONS:3072}` |
| `GEMINI_EMBEDDING_MODEL` | `app.ai.embedding-model=${GEMINI_EMBEDDING_MODEL:gemini-embedding-001}` |
| `JWT_SECRET_BASE64` | `app.jwt.secret-base64=${JWT_SECRET_BASE64}` |
| `LOGIN_IP_MAX_FAILURES` | `app.rate-limit.login-ip-limit=${LOGIN_IP_MAX_FAILURES:50}` |
| `LOGIN_MAX_FAILURES` | `app.rate-limit.login-limit=${LOGIN_MAX_FAILURES:5}` |
| `LOGIN_WINDOW_SECONDS` | `app.rate-limit.login-window-seconds=${LOGIN_WINDOW_SECONDS:300}` |
| `MAIL_FROM` | `app.mail.from=${MAIL_FROM:${SMTP_FROM:${SMTP_USERNAME:}}}` |
| `MAIL_PROVIDER` | `app.mail.provider=${MAIL_PROVIDER:smtp}` |
| `OTP_MAX_ATTEMPTS` | `app.password-reset.max-attempts=${OTP_MAX_ATTEMPTS:5}` |
| `OTP_RESEND_COOLDOWN_SECONDS` | `app.password-reset.resend-seconds=${OTP_RESEND_COOLDOWN_SECONDS:60}` |
| `PASSWORD_RESET_HMAC_SECRET_BASE64` | `app.password-reset.hmac-secret-base64=${PASSWORD_RESET_HMAC_SECRET_BASE64:}` |
| `PGVECTOR_PASSWORD` | `app.ai.vector-password=${PGVECTOR_PASSWORD:${DB_PASSWORD:}}` |
| `PGVECTOR_TABLE` | `app.ai.vector-table=${PGVECTOR_TABLE:stationery_vectors_gemini}` |
| `PGVECTOR_URL` | `app.ai.vector-url=${PGVECTOR_URL:${DATABASE_URL:}}` |
| `PGVECTOR_USERNAME` | `app.ai.vector-username=${PGVECTOR_USERNAME:${DB_USERNAME:}}` |
| `PORT` | `server.port=${PORT:10000}` |
| `REDIS_ENABLED` | `app.redis.enabled=${REDIS_ENABLED:false}` |
| `REDIS_HOST` | `app.redis.host=${REDIS_HOST:}` |
| `REDIS_PASSWORD` | `app.redis.password=${REDIS_PASSWORD:}` |
| `REDIS_PORT` | `app.redis.port=${REDIS_PORT:6379}` |
| `REDIS_SSL_ENABLED` | `app.redis.ssl-enabled=${REDIS_SSL_ENABLED:false}` |
| `REDIS_USERNAME` | `app.redis.username=${REDIS_USERNAME:default}` |
| `REGISTER_MAX_REQUESTS` | `app.rate-limit.register-limit=${REGISTER_MAX_REQUESTS:5}` |
| `REGISTER_WINDOW_SECONDS` | `app.rate-limit.register-window-seconds=${REGISTER_WINDOW_SECONDS:900}` |
| `RESEND_API_KEY` | `app.mail.resend-api-key=${RESEND_API_KEY:}` |
| `RESET_MAX_REQUESTS` | `app.rate-limit.reset-limit=${RESET_MAX_REQUESTS:30}` |
| `RESET_WINDOW_SECONDS` | `app.rate-limit.reset-window-seconds=${RESET_WINDOW_SECONDS:60}` |
| `SHIPPING_EXPRESS_FEE` | `app.shipping.express-fee=${SHIPPING_EXPRESS_FEE:40000}` |
| `SHIPPING_FREE_THRESHOLD` | `app.shipping.free-threshold=${SHIPPING_FREE_THRESHOLD:200000}` |
| `SHIPPING_STANDARD_FEE` | `app.shipping.standard-fee=${SHIPPING_STANDARD_FEE:25000}` |
| `SMTP_FROM` | `app.mail.from=${MAIL_FROM:${SMTP_FROM:${SMTP_USERNAME:}}}` |
| `SMTP_HOST` | `spring.mail.host=${SMTP_HOST:smtp.gmail.com}` |
| `SMTP_PASSWORD` | `spring.mail.password=${SMTP_PASSWORD:}` |
| `SMTP_PORT` | `spring.mail.port=${SMTP_PORT:587}` |
| `SMTP_SSL_ENABLED` | `spring.mail.properties.mail.smtp.ssl.enable=${SMTP_SSL_ENABLED:false}` |
| `SMTP_STARTTLS_ENABLED` | `spring.mail.properties.mail.smtp.starttls.enable=${SMTP_STARTTLS_ENABLED:true}`<br>`spring.mail.properties.mail.smtp.starttls.required=${SMTP_STARTTLS_ENABLED:true}` |
| `SMTP_USERNAME` | `spring.mail.username=${SMTP_USERNAME:}`<br>`app.mail.from=${MAIL_FROM:${SMTP_FROM:${SMTP_USERNAME:}}}` |
| `SPRING_PROFILES_ACTIVE` | `spring.profiles.active=${SPRING_PROFILES_ACTIVE:}` |
| `TRACKING_VIEW_COOLDOWN_SECONDS` | `app.tracking.view-cooldown-seconds=${TRACKING_VIEW_COOLDOWN_SECONDS:300}` |
| `TRUSTED_PROXY_CIDRS` | `app.rate-limit.trusted-proxy-cidrs=${TRUSTED_PROXY_CIDRS:}` |

## Điều kiện của dịch vụ tùy chọn

- **AI:** mặc định tắt; khi bật cần `GEMINI_API_KEY`, vector URL/user/password, extension và quyền bảng. Nếu không đặt biến PGVECTOR thì fallback về database chính; đặt biến thành chuỗi rỗng có thể ghi đè fallback, vì vậy điền đủ khi bật. Model mặc định hiệu lực từ application.properties là `gemini-2.5-flash-lite`; giá trị Java khởi tạo trong AiProperties là `gemini-3.1-flash-lite` nhưng bị property ghi đè. Không sửa migration hoặc bảng vector cũ khi đổi model/chiều.
- **Cloudinary:** cần cả cloud name/key/secret để upload. Bỏ trống vẫn khởi động và hỗ trợ review text-only; tạo return thành công bắt buộc ảnh upload.
- **Mail:** provider `smtp` hoặc `resend`. SMTP cần thông tin máy chủ/tài khoản gửi; Resend cần API key và sender được phép. `MAIL_FROM` fallback `SMTP_FROM`, rồi `SMTP_USERNAME`. Bỏ mail không chặn health/startup nhưng không gửi được link reset.
- **Password reset HMAC:** `PASSWORD_RESET_HMAC_SECRET_BASE64` bắt buộc khi `REDIS_ENABLED=true`, phải giải mã Base64 được ít nhất 32 byte (`RedisPasswordResetStore`). Không có fallback sang JWT secret. Khi Redis tắt có thể để trống. OTP_* là tên biến cooldown/số lần thử, không chứng minh có API OTP riêng.
- **Redis:** `REDIS_ENABLED=false` không tạo Redis client/health probe; bật cần endpoint/credential phù hợp. `CACHE_ENVIRONMENT` phân namespace. Không suy ra Redis đã hoạt động chỉ vì backend health UP.
- **Trusted proxy:** `TRUSTED_PROXY_CIDRS` chỉ điền CIDR của ingress bạn kiểm soát. Backend không tự tin X-Forwarded-For từ client bất kỳ.
- **Demo payment:** mặc định tắt. Khi bật chỉ mô phỏng, không thu thông tin tài khoản/thẻ và không gọi ngân hàng.
- **Profile ai:** chủ yếu logging. Scheduler vector có initial delay nội bộ mặc định 15000 ms (`app.ai.index-initial-delay-ms`); có thể override bằng Spring property, không có placeholder ENV riêng trong file.

## Frontend

| Biến | Mặc định/điều kiện |
|---|---|
| `VITE_API_BASE_URL` | Local rỗng: dùng dev proxy. Build bắt buộc origin HTTPS công khai, không `/api`, query, hash, user/password hoặc loopback. |
| `DEV_API_PROXY_TARGET` | `http://localhost:10000`, chỉ dev server `/api`; không phải biến bí mật |
| `VITE_ADMIN_VERIFICATION_TTL_MS` | Mẫu 300000 ms; cache xác minh UI, API vẫn kiểm tra quyền mỗi request |

Vite đọc `.env.local` tự động và gắn biến VITE vào bundle ở build time. Không đặt DB password, Gemini key hoặc JWT signing secret vào frontend. Thay biến triển khai phải build lại.

## Biến phục vụ kiểm thử

`CHROME_PATH` hoặc `CDP_URL` cho browser helper; `RUN_BROWSER_E2E=true` bật fullstack browser test; `TEST_POSTGRES_URL` bật readiness/pgvector. Các property `profile.postgres.url`, `rag.postgres.url`, `performance.postgres.url`, `test.redis.port`, `test.redis.benchmark` là opt-in. Xem LOCAL_VERIFICATION.md về database fixture riêng. `E2E_API_URL`/`E2E_DELIVERED_ORDER_ID` được backend browser test truyền cho script con, không phải cấu hình chạy cửa hàng.
