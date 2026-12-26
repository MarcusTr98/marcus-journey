# Marcus Journey 3 · Nâng cấp trải nghiệm

- [x] 01–07 Cảnh đường đèo theo giờ Việt Nam, chiều sâu và tương tác chuột
- [x] 08–13 Chuyển giao diện, điều hướng, thanh tiến độ
- [x] 14–23 Tám mô phỏng sản phẩm và tự dừng ngoài màn hình
- [x] 24–30 Xem nhanh, chuyển thẻ, giữ liên kết chi tiết
- [x] 31–37 Luồng công nghệ tương tác
- [x] 38–42 So sánh quy trình với dữ liệu minh họa
- [x] 43–50 Hành trình ba trạm và liên kết 3D
- [x] 51–58 Tìm kiếm và thao tác nhanh
- [x] 59–64 Điều hướng báo cáo và so sánh
- [x] 65–69 Laptop và màn hình rộng
- [x] 70–75 Máy tính bảng
- [x] 76–84 Điện thoại
- 85–90 Để sau
- [x] 91–100 Hiệu năng, riêng tư, ngôn ngữ và kiểm thử

## Cách xem thử

- Trang chủ dùng cảnh bình minh từ 05:00, ban ngày từ 08:00, hoàng hôn từ 16:00 và ban đêm từ 18:30 theo giờ Việt Nam.
- Bấm vào bất kỳ đâu trên thẻ để mở trang chi tiết. Chọn Khám phá kỹ thuật để mở khung xem nhanh. Trong khung xem nhanh, dùng ← và → hoặc vuốt ngang để chuyển dự án. Vuốt dọc ở tiêu đề để đổi chiều cao hoặc đóng khung.
- Mở Giao Việc Nhanh → Khám phá kỹ thuật → Quy trình. Nhập việc mẫu rồi kéo thanh Trước / Sau. Dữ liệu nhập chỉ nằm trong bộ nhớ của khung đang mở.
- Dùng ⌘ K hoặc Ctrl K để tìm dự án theo tên, công nghệ, kinh nghiệm hoặc thao tác. Thử gõ `giang day`. Dùng ↑, ↓, Enter và Esc để điều khiển.
- Trong Hành trình, chọn chặng và trang rồi mở liên kết 3D. Trên trang báo cáo, dùng mục lục cố định hoặc vuốt ngang trên thanh mục lục để đổi bài.

## Phạm vi kiểm tra

- Kiểm tra bằng Chromium và Playwright, gồm mô phỏng cảm ứng và đổi hướng màn hình. Chưa xác nhận trên thiết bị vật lý hay Safari.
- Không thấy tràn ngang ở trang chủ và khung kiến trúc khi đo tại 320, 390, 768, 1024, 1360 và 3840 px.
- JavaScript trang chủ tiếng Việt khi vừa tải xong ở 1360 px, bộ nhớ đệm trống, đo bằng `encodedBodySize` sau `networkidle`. Từ 240.202 lên 246.668 byte, tăng khoảng 2,7%.
- Luồng công nghệ và bản xem thử minh họa cách dùng bằng dữ liệu mẫu. Màu sắc, chuyển động và hiệu ứng chuyển trang phụ thuộc vào khả năng trình duyệt và cài đặt giảm chuyển động.
- Kiểm tra thành công với npm run check và 22 bài Playwright trên desktop và mobile.
