# Danh mục API thực tế

Đối chiếu các mapping trong `backend/src/main/java/com/example/backend/controller`. Các variant `page` và multipart được liệt kê riêng. Quyền bao gồm kiểm tra ở SecurityConfig và Service. Schema, field và query đầy đủ xem Swagger chạy local.

| Module | Method | Endpoint | Body | Quyền | Controller |
|---|---|---|---|---|---|
| Admin | GET | `/api/admin/orders?page=0&size=10` | — | ADMIN | `AdminOrderController.java` |
| Admin | GET | `/api/admin/orders/statistics` | — | ADMIN | `AdminOrderController.java` |
| Admin | GET | `/api/admin/orders/export` | — | ADMIN | `AdminOrderController.java` |
| Admin | GET | `/api/admin/orders` | — | ADMIN | `AdminOrderController.java` |
| Admin | GET | `/api/admin/orders/{id}` | — | ADMIN | `AdminOrderController.java` |
| Admin | PATCH | `/api/admin/orders/{id}/status` | JSON | ADMIN | `AdminOrderController.java` |
| Admin | GET | `/api/admin/products` | — | ADMIN | `AdminProductController.java` |
| Admin | GET | `/api/admin/products/statistics` | — | ADMIN | `AdminProductController.java` |
| Admin | GET | `/api/admin/products/options` | — | ADMIN | `AdminProductController.java` |
| Admin | GET | `/api/admin/products/{id}` | — | ADMIN | `AdminProductController.java` |
| Admin | POST | `/api/admin/products` | JSON | ADMIN | `AdminProductController.java` |
| Admin | PUT | `/api/admin/products/{id}` | JSON | ADMIN | `AdminProductController.java` |
| Admin | PATCH | `/api/admin/products/{id}/status` | JSON | ADMIN | `AdminProductController.java` |
| Admin | DELETE | `/api/admin/products/{id}` | JSON | ADMIN | `AdminProductController.java` |
| Admin | POST | `/api/admin/products/{id}/variants` | JSON | ADMIN | `AdminProductController.java` |
| Admin | PUT | `/api/admin/products/{id}/variants/{variantID}` | JSON | ADMIN | `AdminProductController.java` |
| Admin | GET | `/api/admin/products/export` | — | ADMIN | `AdminProductController.java` |
| Admin | PATCH | `/api/admin/product-variants/{id}/stock` | JSON | ADMIN | `AdminProductVariantController.java` |
| Admin | GET | `/api/admin/promotions` | — | ADMIN | `AdminPromotionController.java` |
| Admin | GET | `/api/admin/promotions/statistics` | — | ADMIN | `AdminPromotionController.java` |
| Admin | GET | `/api/admin/promotions/export` | — | ADMIN | `AdminPromotionController.java` |
| Admin | GET | `/api/admin/returns` | — | ADMIN | `AdminReturnRequestController.java` |
| Admin | GET | `/api/admin/returns?page=0&size=10` | — | ADMIN | `AdminReturnRequestController.java` |
| Admin | GET | `/api/admin/returns/statistics` | — | ADMIN | `AdminReturnRequestController.java` |
| Admin | GET | `/api/admin/returns/{id}` | — | ADMIN | `AdminReturnRequestController.java` |
| Admin | GET | `/api/admin/returns/export` | — | ADMIN | `AdminReturnRequestController.java` |
| Admin | PATCH | `/api/admin/returns/{id}/status` | JSON | ADMIN | `AdminReturnRequestController.java` |
| Admin | POST | `/api/admin/returns/{id}/receive` | JSON | ADMIN | `AdminReturnRequestController.java` |
| Admin | POST | `/api/admin/returns/{id}/restock` | JSON | ADMIN | `AdminReturnRequestController.java` |
| Admin | GET | `/api/admin/reviews` | — | ADMIN | `AdminReviewController.java` |
| Admin | GET | `/api/admin/reviews/statistics` | — | ADMIN | `AdminReviewController.java` |
| Admin | GET | `/api/admin/reviews/{id}` | — | ADMIN | `AdminReviewController.java` |
| Admin | DELETE | `/api/admin/reviews/{id}` | — | ADMIN | `AdminReviewController.java` |
| Admin | GET | `/api/admin/reviews/export` | — | ADMIN | `AdminReviewController.java` |
| Admin | GET | `/api/admin/users` | — | ADMIN | `AdminUserController.java` |
| Admin | GET | `/api/admin/users/statistics` | — | ADMIN | `AdminUserController.java` |
| Admin | PATCH | `/api/admin/users/{id}` | JSON | ADMIN | `AdminUserController.java` |
| Admin | GET | `/api/admin/users/export` | — | ADMIN | `AdminUserController.java` |
| AI | GET | `/api/recommendations/me` | — | Đăng nhập | `AiController.java` |
| AI | GET | `/api/recommendations/recent` | — | Đăng nhập | `AiController.java` |
| AI | GET | `/api/recommendations/popular` | — | Guest | `AiController.java` |
| AI | POST | `/api/ai/chat` | JSON | Guest | `AiController.java` |
| Admin | POST | `/api/admin/ai/index` | — | ADMIN | `AiController.java` |
| Authentication | POST | `/api/auth/register` | JSON | Guest | `AuthController.java` |
| Authentication | POST | `/api/auth/login` | JSON | Guest | `AuthController.java` |
| Authentication | GET | `/api/auth/me` | — | Đăng nhập | `AuthController.java` |
| Authentication | POST | `/api/auth/logout` | — | Đăng nhập | `AuthController.java` |
| Cart | GET | `/api/cart` | — | Đăng nhập | `CartController.java` |
| Cart | POST | `/api/cart/items` | JSON | Đăng nhập | `CartController.java` |
| Cart | PUT | `/api/cart/items/{itemID}` | JSON | Đăng nhập | `CartController.java` |
| Cart | DELETE | `/api/cart/items/{itemID}` | JSON | Đăng nhập | `CartController.java` |
| Cart | POST | `/api/cart/merge` | JSON | Đăng nhập | `CartController.java` |
| Cart | DELETE | `/api/cart` | — | Đăng nhập | `CartController.java` |
| Checkout | GET | `/api/checkout/options` | — | Đăng nhập | `CheckoutController.java` |
| Checkout | POST | `/api/checkout/preview` | JSON | Đăng nhập | `CheckoutController.java` |
| Coupon | GET | `/api/coupons` | — | ADMIN | `CouponController.java` |
| Coupon | GET | `/api/coupons/{id}` | — | ADMIN | `CouponController.java` |
| Coupon | POST | `/api/coupons` | JSON | ADMIN | `CouponController.java` |
| Coupon | PUT | `/api/coupons/{id}` | JSON | ADMIN | `CouponController.java` |
| Coupon | DELETE | `/api/coupons/{id}` | — | ADMIN | `CouponController.java` |
| Coupon | POST | `/api/coupons/validate` | JSON | Đăng nhập | `CouponController.java` |
| Admin | GET | `/api/admin/dashboard/orders?startDate={{startDate}}&endDate={{endDate}}` | — | ADMIN | `DashboardController.java` |
| Admin | GET | `/api/admin/dashboard/low-stock` | — | ADMIN | `DashboardController.java` |
| Admin | GET | `/api/admin/products/import/template` | — | ADMIN | `ExcelImportController.java` |
| Admin | GET | `/api/admin/promotions/import/template` | — | ADMIN | `ExcelImportController.java` |
| Admin | POST | `/api/admin/products/import/preview` | multipart | ADMIN | `ExcelImportController.java` |
| Admin | POST | `/api/admin/promotions/import/preview` | multipart | ADMIN | `ExcelImportController.java` |
| Admin | POST | `/api/admin/products/import/confirm` | multipart | ADMIN | `ExcelImportController.java` |
| Admin | POST | `/api/admin/promotions/import/confirm` | multipart | ADMIN | `ExcelImportController.java` |
| Order | POST | `/api/orders` | JSON | Đăng nhập | `OrderController.java` |
| Order | GET | `/api/orders/my-orders` | — | Đăng nhập | `OrderController.java` |
| Order | GET | `/api/orders/{id}` | — | Đăng nhập | `OrderController.java` |
| Order | PATCH | `/api/orders/{id}/cancel` | — | Đăng nhập | `OrderController.java` |
| Order | POST | `/api/orders/{id}/payments/demo` | — | Đăng nhập | `OrderPaymentController.java` |
| Admin | POST | `/api/admin/orders/{id}/confirm-payment` | JSON | ADMIN | `OrderPaymentController.java` |
| Authentication | POST | `/api/auth/forgot-password` | JSON | Guest | `PasswordResetController.java` |
| Authentication | POST | `/api/auth/reset-password` | JSON | Guest | `PasswordResetController.java` |
| Product | GET | `/api/products` | — | Guest | `ProductController.java` |
| Product | GET | `/api/products/{id}` | — | Guest | `ProductController.java` |
| Product | GET | `/api/products/handle/{handle}` | — | Guest | `ProductController.java` |
| Product | GET | `/api/products/search` | — | Guest | `ProductController.java` |
| Product | POST | `/api/products` | JSON | ADMIN | `ProductController.java` |
| Product | PUT | `/api/products/{id}` | JSON | ADMIN | `ProductController.java` |
| Product | DELETE | `/api/products/{id}` | — | ADMIN | `ProductController.java` |
| Review | GET | `/api/products/{productID}/reviews` | — | Guest | `ProductReviewController.java` |
| Review | POST | `/api/products/{productID}/reviews` | JSON | Đăng nhập | `ProductReviewController.java` |
| Review | POST | `/api/products/{productID}/reviews` | multipart | Đăng nhập | `ProductReviewController.java` |
| Product | GET | `/api/product-types` | — | Guest | `ProductTypeController.java` |
| Product | GET | `/api/product-types/{id}` | — | Guest | `ProductTypeController.java` |
| Product | POST | `/api/product-types` | JSON | ADMIN | `ProductTypeController.java` |
| Product | PUT | `/api/product-types/{id}` | JSON | ADMIN | `ProductTypeController.java` |
| Product | DELETE | `/api/product-types/{id}` | — | ADMIN | `ProductTypeController.java` |
| Product | GET | `/api/product-variants` | — | Guest | `ProductVariantController.java` |
| Product | GET | `/api/product-variants/{id}` | — | Guest | `ProductVariantController.java` |
| Product | GET | `/api/product-variants/product/{productID}` | — | Guest | `ProductVariantController.java` |
| Product | POST | `/api/product-variants` | JSON | ADMIN | `ProductVariantController.java` |
| Product | PUT | `/api/product-variants/{id}` | JSON | ADMIN | `ProductVariantController.java` |
| Product | DELETE | `/api/product-variants/{id}` | — | ADMIN | `ProductVariantController.java` |
| Return Request | POST | `/api/returns` | multipart | Đăng nhập | `ReturnRequestController.java` |
| Return Request | POST | `/api/returns/preview` | JSON | Đăng nhập | `ReturnRequestController.java` |
| Return Request | GET | `/api/returns/my-requests` | — | Đăng nhập | `ReturnRequestController.java` |
| Return Request | GET | `/api/returns/{id}` | — | Đăng nhập | `ReturnRequestController.java` |
| Review | PUT | `/api/reviews/{id}` | JSON | Đăng nhập | `ReviewController.java` |
| Review | PUT | `/api/reviews/{id}` | multipart | Đăng nhập | `ReviewController.java` |
| Review | DELETE | `/api/reviews/{id}` | — | Đăng nhập | `ReviewController.java` |
| Admin | GET | `/api/admin/statistics/overview` | — | ADMIN | `StatisticsController.java` |
| Admin | GET | `/api/admin/statistics/revenue` | — | ADMIN | `StatisticsController.java` |
| Admin | GET | `/api/admin/statistics/top-products` | — | ADMIN | `StatisticsController.java` |
| Admin | GET | `/api/admin/statistics/orders` | — | ADMIN | `StatisticsController.java` |
| Admin | GET | `/api/admin/statistics/customers` | — | ADMIN | `StatisticsController.java` |
| Product | GET | `/api/tags` | — | Guest | `TagController.java` |
| Product | GET | `/api/tags/{id}` | — | Guest | `TagController.java` |
| Product | POST | `/api/tags` | JSON | ADMIN | `TagController.java` |
| Product | PUT | `/api/tags/{id}` | JSON | ADMIN | `TagController.java` |
| Product | DELETE | `/api/tags/{id}` | — | ADMIN | `TagController.java` |
| Product | POST | `/api/products/{productID}/tags/{tagID}` | — | ADMIN | `TagController.java` |
| Product | DELETE | `/api/products/{productID}/tags/{tagID}` | — | ADMIN | `TagController.java` |
| User | GET | `/api/users/me` | — | Đăng nhập | `UserController.java` |
| User | PUT | `/api/users/me` | JSON | Đăng nhập | `UserController.java` |
| User | PUT | `/api/users/me/password` | JSON | Đăng nhập | `UserController.java` |
| User | GET | `/api/users` | — | ADMIN | `UserController.java` |
| User | GET | `/api/users/{id}` | — | ADMIN | `UserController.java` |
| User | PATCH | `/api/users/{id}/status` | JSON | ADMIN | `UserController.java` |
| AI | POST | `/api/tracking/events` | JSON | Đăng nhập | `UserTrackingController.java` |
| Product | GET | `/api/vendors` | — | Guest | `VendorController.java` |
| Product | GET | `/api/vendors/{id}` | — | Guest | `VendorController.java` |
| Product | POST | `/api/vendors` | JSON | ADMIN | `VendorController.java` |
| Product | PUT | `/api/vendors/{id}` | JSON | ADMIN | `VendorController.java` |
| Product | DELETE | `/api/vendors/{id}` | — | ADMIN | `VendorController.java` |
