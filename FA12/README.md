# Frontend Advanced 12

Các thư mục FA12.xx là các dự án Webpack + TypeScript độc lập, tiếp nối cấu trúc FA10 và FA11. Các bài luyện tập TestDome phần 2 được lưu riêng trong TD.70 đến TD.110.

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

## TestDome - Part 2

| Bài | Nội dung |
| --- | --- |
| [TD.70](https://www.testdome.com/questions/typescript/color-type/116907) | Color Type: tuple, array và type erasure |
| [TD.80](https://www.testdome.com/questions/typescript/permission-enum/116909) | Permission Enum: kết hợp quyền bằng bit flags |
| [TD.90](https://www.testdome.com/questions/typescript/malware-analysis/108078) | Malware Analysis: sliding window, so sánh trên mảng gốc |
| [TD.100](https://www.testdome.com/questions/typescript/circle-inheritance/116910) | Circle Inheritance: kế thừa và gọi constructor cha |
| [TD.110](https://www.testdome.com/questions/typescript/check-digit/116908) | Check Digit: cộng chữ số đến khi còn một chữ số |

TD.70 có `answers.txt` và ảnh các đáp án đã chọn. Các bài còn lại có `index.ts` để chạy trên TestDome. Ảnh kết quả của từng bài được lưu tại `result.jpg` trong thư mục tương ứng.

Riêng TD.110, `index.ts` giữ kiểu trả về `number` theo slide và mã khởi đầu của đề. Bộ test TestDome hiện so sánh cùng một kết quả với cả số và chuỗi, khiến kiểu trả về chỉ là `number` hoặc chỉ là `string` đều gặp lỗi TS2367 khi biên dịch bộ test. Khi chạy trên TestDome, dùng `TD.110/testdome.ts`; bản này khai báo `number | string` để tương thích với bộ test, còn giá trị thực tế vẫn là số. Ảnh `TD.110/result.jpg` ghi nhận kết quả của bản tương thích này.

Đã xác minh cả 5 bài đạt 100% trên TestDome; 4 bài code đều qua 4/4 test, trong đó TD.110 dùng bản `testdome.ts`.

Kiểm tra kiểu dữ liệu sau khi cài dependency của FA12.10:

```sh
cd FA12/FA12.10
npx tsc --strict --noEmit --target ES2017 ../TD.80/index.ts ../TD.90/index.ts ../TD.100/index.ts ../TD.110/index.ts
npx tsc --strict --noEmit --target ES2017 ../TD.110/testdome.ts
```

## API

- Posts: https://jsonplaceholder.typicode.com/posts
- Users: https://user-api.onschoolbootcamp.edu.vn/users/
- Orders và foods: https://food-ordering-api.onschoolbootcamp.edu.vn
- Tài liệu API hiện tại: https://user-api.onschoolbootcamp.edu.vn/docs và https://food-ordering-api.onschoolbootcamp.edu.vn/docs

JSONPlaceholder chỉ mô phỏng POST/PUT/DELETE. Bài FA12.20 giữ thay đổi trong phiên hiện tại; tải lại danh sách sẽ lấy dữ liệu gốc. Các bài mới tạo có ID riêng để tránh trùng ID 101 do server trả về và được sửa/xóa trong phiên hiện tại.

API users chỉ nhận `registerStatus` khi cập nhật; khi tạo sẽ tự đặt `new`. API orders dùng `firstName`, `lastName`, `methodPayment`, và `items: [{ foodId, quantity }]` khi tạo. Khi sửa chỉ cập nhật thông tin khách hàng và phương thức thanh toán. Danh sách orders không kèm items, nên lấy chi tiết từng đơn để tính tổng số lượng và tổng `price × quantity` trước giảm giá. Giá API hiện tại hiển thị bằng VND. Nếu lấy chi tiết thất bại, bảng hiển thị “Chưa tải” thay vì tổng tiền bằng 0.
