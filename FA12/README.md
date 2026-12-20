# Frontend Advanced 12

Mỗi thư mục là một dự án Webpack + TypeScript độc lập, tiếp nối cấu trúc FA10 và FA11.

| Bài | Nội dung |
| --- | --- |
| FA12.10 | Axios GET danh sách bài viết từ JSONPlaceholder |
| FA12.20 | Create, Update, Delete Post và hiển thị kết quả |
| FA12.30 | CRUD users, modal thêm/sửa và xác nhận xóa |
| FA12.40 | CRUD orders, xem chi tiết, tính số lượng và tổng tiền chưa giảm |

## Chạy bài

Ví dụ với FA12.30:

```sh
cd FA12/FA12.30
npm ci
npm run typecheck
npm run build
npm start
```

Mở http://localhost:9000. Chạy từng bài một vì các bài dùng chung cổng 9000.

## API

- Posts: https://jsonplaceholder.typicode.com/posts
- Users: https://user-api.onschoolbootcamp.edu.vn/users/
- Orders và foods: https://food-ordering-api.onschoolbootcamp.edu.vn
- Tài liệu API hiện tại: https://user-api.onschoolbootcamp.edu.vn/docs và https://food-ordering-api.onschoolbootcamp.edu.vn/docs

JSONPlaceholder chỉ mô phỏng POST/PUT/DELETE. Bài FA12.20 giữ thay đổi trong phiên hiện tại; tải lại danh sách sẽ lấy dữ liệu gốc. Các bài mới tạo có ID riêng để tránh trùng ID 101 do server trả về và được sửa/xóa trong phiên hiện tại.

API users chỉ nhận `registerStatus` khi cập nhật; khi tạo sẽ tự đặt `new`. API orders dùng `firstName`, `lastName`, `methodPayment`, và `items: [{ foodId, quantity }]` khi tạo. Khi sửa chỉ cập nhật thông tin khách hàng và phương thức thanh toán. Danh sách orders không kèm items, nên lấy chi tiết từng đơn để tính tổng số lượng và tổng `price × quantity` trước giảm giá. Giá API hiện tại hiển thị bằng VND. Nếu lấy chi tiết thất bại, bảng hiển thị “Chưa tải” thay vì tổng tiền bằng 0.
