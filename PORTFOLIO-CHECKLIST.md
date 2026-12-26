# Marcus Journey — Checklist nâng cấp portfolio

Nhánh `feature/portfolio-2`. Dấu tích ghi nhận phần đã triển khai. Các mục cần xác nhận dữ liệu hoặc thử nghiệm với người xem vẫn để mở.

## P0 · Làm rõ điểm khác biệt ngay màn hình đầu

- [x] Giữ tên Marcus Tran và chức danh Full-Stack Developer. Thử câu mở đầu “Bảy năm ở nhà máy dạy tôi cách tìm điểm nghẽn. Giờ tôi viết phần mềm để gỡ chúng.”
- [x] Thử đưa một kết quả tại Toyota Boshoku lên gần câu mở đầu. Ưu tiên “Đào tạo theo vị trí · từ 15 xuống 7 ngày” và dẫn đến báo cáo Training.
- [ ] Xác nhận phạm vi, vai trò cá nhân và số liệu được phép công bố. Ghi rõ đây là kết quả cải tiến sản xuất để tránh nhầm với hiệu quả của phần mềm.
- [x] Giữ hai nút Xem sản phẩm và Tải CV. Giữ lối vào 3D riêng, không bắt người xem đi qua 3D.
- [x] Trên mobile, gộp địa điểm vào phần giới thiệu và bỏ ô đồng hồ riêng để dành chỗ cho kết quả.
- [x] Đổi “Kinh nghiệm ngoài lập trình” thành “Cải tiến & vận hành”. Nếu phần này vẫn chứa hoạt động sự kiện, chuyển hoạt động đó sang Hành trình.
- [x] Đồng bộ nội dung Việt, Anh, Trung, bao gồm menu mobile và liên kết điều hướng.

**Nghiệm thu** — Cho 3 người chưa biết Marcus xem màn hình đầu trong 5 giây rồi ẩn trang. Hỏi Marcus làm nghề gì và có gì khác biệt. Mục tiêu là ít nhất 2 người nhớ cả phần mềm lẫn kinh nghiệm nhà máy. Kiểm tra ở 390 × 850 và 1440 × 850.

## P1 · Để sản phẩm chứng minh cách Marcus giải quyết vấn đề

- [x] Thử đặt Giao Việc Nhanh ở vị trí đầu, chiếm trọn một hàng. Giữ Phòng thủ dân sự ngay sau để người xem dễ mở demo web.
- [x] Mở bài bằng tình huống thật — giao việc rải rác trong Zalo, máy tính chỉ có mạng LAN, người quản lý khó biết ai đã nhận việc.
- [x] Tạo bản mô phỏng ngắn với dữ liệu mẫu. Cho người xem giao việc, xác nhận, báo hoàn thành, duyệt và đặt lại. Hiển thị trạng thái thay đổi sau mỗi bước.
- [ ] Bổ sung lý do chuyển từ Java/Spring Boot sang Go/Wails sau khi Marcus xác nhận. Nêu một đánh đổi kỹ thuật cụ thể.
- [ ] Ghi rõ trên từng thẻ đâu là demo, bản thử nghiệm Windows hay sản phẩm đã triển khai. Tách trạng thái bản công khai khỏi nhãn dự án thương mại.
- [x] Đưa ba case Toyota lên sau nhóm sản phẩm nổi bật, trước danh sách kỹ năng và dự án học tập. Hiển thị đúng đơn vị và phạm vi cho từng kết quả.
- [x] Giữ chú thích phân biệt kết quả thực tế và dữ liệu minh họa ngay đầu báo cáo. Không đưa hồ sơ nội bộ vào demo.

**Nghiệm thu** — Từ trang chủ, người xem hiểu ngay vì sao ứng dụng cần chạy trong LAN, thử được một vòng giao việc mà không cài phần mềm và mở được báo cáo gốc của từng kết quả.

## P2 · Làm hành trình 3D đáng nhớ hơn

- [x] Dựng thử một cảnh nhà máy với ánh sáng hoàng hôn, xe và bảng màu ăn khớp hình minh họa trang chủ. Duyệt cảnh này trước khi dựng các chương còn lại.
- [x] Chia hành trình thành bốn chương — Nhà máy, Chuyển ngành, Xây sản phẩm, Tương lai. Gắn mỗi chương với một quyết định hoặc sản phẩm cụ thể.
- [x] Cho phép đi từ cột mốc đến dự án liên quan và quay lại đúng vị trí. Giữ lối thoát về portfolio luôn dễ tìm.
- [ ] Kiểm tra thao tác chạm, bàn phím, chế độ giảm chuyển động và phiên bản không WebGL.

**Nghiệm thu** — Người xem nhận ra cùng chiếc xe và bối cảnh khi chuyển từ trang chủ vào 3D. Khi tắt WebGL vẫn đọc được các mốc và mở được dự án.

## Trước khi phát hành từng đợt

- [ ] So sánh ảnh trước và sau trên desktop, mobile, giao diện sáng và tối. Kiểm tra tràn chữ ở cả ba ngôn ngữ.
- [ ] Thử tải CV Anh và Trung, liên hệ, lọc dự án, mở demo, mở báo cáo và dùng nút quay lại.
- [x] Cập nhật test cho thứ tự dự án, nhãn điều hướng và tương tác mới. Chạy `npm run check` rồi `E2E_PRODUCTION=1 npm run test:e2e`.
- [ ] Đo trang chủ trước và sau trong cùng điều kiện. Kiểm tra thời gian hiển thị nội dung chính, dịch chuyển bố cục và việc tải tài nguyên 3D khi chưa mở hành trình.
- [ ] Ghi lại kết quả, lỗi còn tồn tại và ảnh đối chiếu trước khi duyệt phát hành.
