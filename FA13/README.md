# FA13 - Project Real Estate FAV2.0

Trang Houzing dùng HTML, JavaScript, Flexbox, media queries và SASS, triển khai bằng Webpack. Mỗi bài tiếp tục xây dựng trên cùng file `src/sass_fa13.html`; lịch sử Git có commit riêng cho từng bài.

## Chạy dự án

```sh
cd FA13
npm ci
npm start
```

Mở http://localhost:9013. Cả /index.html và /sass_fa13.html dùng chung giao diện.

```sh
npm run build
```

Bản production ở `dist/`. Webpack đóng gói SASS, JavaScript, ảnh và font; các tài nguyên giao diện được lưu local.

## Bài tập

| Bài | Nội dung | Trạng thái |
| --- | --- | --- |
| FA13.10 | Header và hero | Hoàn thành |
| FA13.20 | About us | Hoàn thành |
| FA13.30 | Our Main Focus và thống kê | Hoàn thành |
| FA13.40 | Our Growing Agents và Become An Agent | Hoàn thành |
| FA13.50 | We Bring Dream Homes To Reality | Hoàn thành |
| FA13.60 | What Our Customers Says | Hoàn thành |
| FA13.70 | Our Popular Properties và đối tác | Hoàn thành |
| FA13.80 | The Experts In Local And International Property | Hoàn thành |
| FA13.90 | Leatest News Feeds | Hoàn thành |
| FA13.100 | Newsletter và Footer | Hoàn thành |

## Cấu trúc

- `src/styles/_variables.scss`, `_mixins.scss`: màu sắc, font, khoảng cách và Flexbox dùng chung.
- Mỗi phần giao diện có một SASS partial riêng, nạp bằng `@use`.
- `src/scripts/`: hành vi menu, dialog và các phần tương tác.
- `src/assets/`: ảnh, font và danh sách nguồn ảnh.

## Tài nguyên và giới hạn

Bố cục, màu sắc và nội dung dựa trên ảnh mockup trong slide FA13. Link Figma trả HTTP 403 trong môi trường kiểm tra. Ảnh hero dùng đúng ảnh trong mockup; các ảnh nội thất và chân dung bổ sung từ Unsplash, ghi nguồn tại `src/assets/sources.json`. Font Roboto được lưu local, kèm SIL Open Font License.

Đây là bài giao diện tĩnh theo đề, chưa có API tài khoản hoặc dịch vụ gửi email. Các nút liên hệ mở thông tin điện thoại/email. Form newsletter kiểm tra email và giải thích cách liên hệ; form không gửi dữ liệu ra server.

## Kiểm tra

- Build production thành công bằng npm run build.
- Kiểm tra responsive tại 320, 390, 768, 1024, 1440 và 1920px.
- Kiểm tra menu mobile và Escape, dialog, lọc mua/thuê và tìm địa điểm, kết quả rỗng, xem chi tiết nhà, carousel bằng nút/bàn phím, xem thêm tin tức và xác thực newsletter.
- Kiểm tra toàn bộ liên kết nội bộ, ảnh/font local và lỗi JavaScript trên trình duyệt.
- Chạy thử Webpack development server, xác nhận route sass_fa13.html và menu mobile hoạt động.
