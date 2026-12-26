# Marcus Journey 4 · Kế hoạch local

Mục tiêu 30 giây — người xem hiểu hành trình từ sản xuất đến phần mềm, thấy bốn sản phẩm thật và mở được ngay. Giữ Bento, sáng/tối, VI/EN/ZH và Journey 3D. Tinh chỉnh khoảng trắng, chữ, tương phản và chuyển cảnh.

## Phạm vi

- [x] Tạo local `feature/marcus-journey-4` từ nhánh 3 tại `da37f70`. Kế thừa cấu hình deploy main, hai CV EN/ZH và ảnh gốc. Giữ nhánh 3 dự phòng.
- [ ] Mỗi nhóm một commit local. Chưa push, deploy hay xoá nhánh. Chỉ khi anh yêu cầu phát hành mới đưa lên main, kiểm tra production và dọn nhánh cũ.

## Nội dung và giao diện

- [x] Toyota Boshoku Hải Phòng · Cutting–Inspection. Khôi phục lộ trình 2016 → 2017 → 2018–2023, quy mô, kết quả và đủ 23 kỹ năng theo ảnh. Mỗi chi tiết sản xuất chỉ có một ô bảo mật.
- [ ] Rà cả HTML, biểu đồ, dữ liệu ẩn và ảnh để tránh lộ công thức, định danh và dữ liệu gốc.
- [ ] Hero có Xem sản phẩm, Tải CV và Lái xe qua 10 năm của tôi. Ngay dưới là 4 thẻ ngang hàng, 2×2 desktop, một cột mobile. Thứ tự Phòng thủ dân sự (Xem bản demo), Giao Việc Nhanh và USB Sentry (Tải ứng dụng), GitHub Mastery (Trải nghiệm). CTA mở sản phẩm, phần còn lại vào chi tiết. Giữ lọc kỹ năng cho cả 8 dự án, tránh trùng thẻ.
- [ ] Đối chiếu URL, tải xuống và ảnh thật trong phiên mới. Ẩn dữ liệu nhạy cảm, hỗ trợ phóng to ảnh và chân dung nét trên Retina. Phòng thủ dân sự đang chờ thầu, chỉ giới thiệu bản chạy thử. Kiểm tra cài đặt Windows khi có máy sạch.
- [ ] Chi tiết ghi người dùng, vấn đề, giải pháp, thách thức kỹ thuật, vai trò và kết quả kiểm chứng được. Marcus Tran · Independent Full-Stack Developer hoặc chức danh desktop phù hợp. Marcus Store là đồ án nhóm 5, Marcus trưởng nhóm, làm phần lớn, chọn giải pháp, review, tích hợp và duyệt chức năng.
- [ ] Sửa dock mobile, logo FPT che nút quay lại, timeline tĩnh khi giảm chuyển động hoặc thiếu WebGL. Tối ưu camera và tải GPU. Cuối hành trình có pháo hoa nhẹ, liên hệ, chia sẻ, lái lại.
- [ ] Giữ vị trí cuộn và bộ lọc khi quay lại. Kiểm tra CV theo locale, bàn phím, cảm ứng, safe area. Hoàn thiện ảnh chia sẻ 1200×630, metadata từng ngôn ngữ và sản phẩm, canonical, sitemap, robots và schema.

## Nghiệm thu

- [ ] Tách component và CSS theo nhu cầu, tải chậm ảnh và 3D, dọn mã thừa. Đo bundle, Lighthouse, LCP, CLS và FPS trước/sau. Ưu tiên độ nét, độ mượt và bố cục ổn định.
- [ ] Chạy `npm run check` và `E2E_PRODUCTION=1 npm run test:e2e`. Soát trực quan desktop/tablet/mobile, hai theme, ba ngôn ngữ, zoom và giảm chuyển động. Ghi riêng các kiểm tra còn thiếu trên máy thật, Zalo và phản hồi 30 giây từ ba người.
