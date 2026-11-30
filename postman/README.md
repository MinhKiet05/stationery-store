# Postman — StationeryStore

Collection chính: [StationeryStore.postman_collection.json](StationeryStore.postman_collection.json), định dạng v2.1. Có 11 nhóm: Authentication, User, Product, Cart, Checkout, Order, Coupon, Review, Return Request, AI, Admin. Collection bao phủ 129 biến thể mapping của Controller (bao gồm JSON/multipart, có/không phân trang và hai loại Excel import), cùng login ADMIN và 8 ca lỗi: tổng cộng 138 request.

## Chuẩn bị

1. Chạy backend với **database local riêng** theo [README](../README.md). Collection mặc định chỉ chấp nhận `http://localhost:PORT` hoặc `http://127.0.0.1:PORT`; không dùng URL production.
2. Import collection. Đặt `baseUrl=http://localhost:10000`, không thêm `/api`.
3. Trong Authentication, chạy `POST /api/auth/register`, rồi `POST /api/auth/login`. Khi username/password để trống, pre-request script tạo tài khoản kiểm thử ngẫu nhiên và email `@example.test`. JWT login được lưu tự động vào collection variable `accessToken`; không cần copy thủ công. Không export collection sau khi chạy khi chưa xóa giá trị tài khoản và token.
4. Chạy `GET /api/auth/me`, `GET /api/users/me`, catalog và nhóm `Negative cases (sau khi login CUSTOMER)` để kiểm tra luồng cơ bản. **Không Run all:** logout xóa token; reset-password cần token email; các thao tác đơn hàng, upload và ADMIN cần fixture riêng.

## Dữ liệu và quyền

| Biến | Cách chuẩn bị |
|---|---|
| `accessToken` | Tự lưu từ login CUSTOMER; collection dùng Bearer mặc định |
| `adminAccessToken` | Tự lưu từ `Đăng nhập ADMIN local` trong nhóm Admin; script kiểm tra `user.role=ADMIN` |
| `adminUsername`, `adminPassword` | Tài khoản ADMIN do bạn tạo trên local, không có tài khoản mặc định |
| `productID`, `variantID`, `handle`, `itemID` | Lấy từ catalog và response giỏ hàng; không giả định ID mẫu đã tồn tại |
| `orderID`, `orderDetailID` | Tạo đơn COD từ giỏ có hàng; lấy ID trong response |
| `reviewID` | Tạo sau khi đơn cùng khách đã `DELIVERED`; mỗi khách/sản phẩm chỉ một review đang tồn tại |
| `returnID`, `returnItemID` | Đơn đã giao còn hạn 7 ngày, số lượng còn được trả; lấy ID trong response |
| `couponID`, `couponCode` | ADMIN tạo coupon; validate coupon dùng CUSTOMER |
| `expectedState`, `version` | Lấy state token/version hiện tại từ detail trước khi sửa; không dùng token trạng thái cũ |
| `resetToken`, `newPassword` | Chỉ điền giá trị local khi thử khôi phục/đổi mật khẩu; mặc định trống |
| `importToken` | Lấy từ preview Excel, giữ nguyên file và tài khoản khi confirm |
| `startDate`, `endDate` | Khoảng thời gian cho dashboard; sửa phù hợp dữ liệu kiểm thử |

Tạo ADMIN local: đăng ký một tài khoản riêng bằng Authentication, ghi lại username/password, rồi dùng psql trong container **local**:

```powershell
docker compose --env-file backend/.env -f compose.local.yml exec db psql -U stationery_local -d stationery_store
```

```sql
-- Thay placeholder bằng username vừa đăng ký; chỉ thực hiện trong database local.
UPDATE store.users SET role = 'ADMIN' WHERE username = '<LOCAL_ADMIN_USERNAME>';
```

Nếu bạn đổi `DB_USERNAME`, thay `stationery_local` trong lệnh. Login lại bằng request ADMIN, sau đó tạo catalog, variant và tồn kho bằng nhóm Product/Admin. Collection có mẫu body đúng DTO; cập nhật ID, SKU/handle độc nhất và trạng thái mong đợi theo dữ liệu thực tế.

## Upload, đơn hàng và các ca lỗi

- Review hỗ trợ JSON (text-only) và multipart: part `review` là JSON với Content-Type `application/json`, part `images` là file. Update có part JSON tùy chọn `removeImagePositions`.
- Return create **chỉ hỗ trợ multipart**: part `returnRequest` là JSON, `images` gồm 1–5 ảnh hợp lệ. Chọn file local trong Postman; không gán Content-Type tổng thủ công. URL evidence trong body không thay thế upload. Cần Cloudinary cho luồng thành công; preview không upload.
- Excel import: part `file`; confirm có `importToken`. Tải template từ endpoint tương ứng; file mẫu ở `docs/import-samples/`.
- Thứ tự đơn hàng: thêm variant còn tồn → quote → tạo đơn COD → ADMIN chuyển trạng thái hợp lệ → giao hàng → xác nhận thu COD bằng `reference`. Thanh toán demo chỉ chạy nếu bật `DEMO_PAYMENTS_ENABLED` ở local.
- Negative cases có assertion chính xác: 400 thiếu dữ liệu đăng ký, 401 sai tài khoản, 401 không token, 403 CUSTOMER gọi ADMIN, 404 product không tồn tại, 400 quantity=0, 400 rating=6, 400 message rỗng. Chạy sau login CUSTOMER; rate limiter có thể trả 429 khi lặp liên tục, cần đợi hết cửa sổ thay vì đổi expected status.
- Request bình thường kiểm tra 2xx (hoặc 201/204 theo Controller), **không** chấp nhận cả 4xx như thành công. Điều kiện nghiệp vụ chưa đáp ứng sẽ làm assertion thất bại đúng nghĩa.

## Tình trạng xác minh

Các method/path được đối chiếu với OpenAPI sinh từ backend local. Đã chạy Newman trên H2 và trên backend Docker + PostgreSQL local, mỗi lần 15 request/16 assertion, gồm register, login, me, catalog, cart, checkout options và cả 8 ca lỗi; không gọi AI, email, Cloudinary hoặc production. Toàn bộ 138 request chưa được chạy trọn bộ với fixture ADMIN/media/đơn đã giao. Xem [báo cáo nghiệm thu](../docs/SUBMISSION_AUDIT.md).

Collection cũ trong `backend/postman/`, `postman/review/`, `postman/returns/` được giữ để bảo toàn tài liệu lịch sử; một số ghi chú còn nhắc SQL Server và evidence URL nên không dùng làm hướng dẫn chạy hiện tại. Ưu tiên collection tổng hợp và OpenAPI ở trên.
