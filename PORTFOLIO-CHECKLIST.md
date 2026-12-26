# Marcus Journey — Theo dõi nâng cấp portfolio

Nhánh `feature/portfolio-2`. Bản xem trước chạy cục bộ. Chưa phát hành.

## Trang chủ

- [x] Giữ tên, ảnh đại diện, vị trí, chức danh, nút xem sản phẩm và tải CV. Bỏ đoạn giới thiệu về nhà máy và liên kết 15 → 7 khỏi đầu trang.
- [x] Đặt Hệ thống Phòng thủ dân sự ở vị trí đầu tiên, rộng toàn hàng. Cho phép chọn ảnh và phóng to.
- [x] Chụp bốn màn hình từ bản demo công khai dùng dữ liệu mẫu gồm bản đồ, cổng thông tin, báo tình trạng và điểm sơ tán. Không gửi yêu cầu cứu hộ.
- [x] Giữ ba thẻ Giao Việc Nhanh, USB Sentry và GitHub Mastery ở hàng tiếp theo trên desktop.
- [x] Khôi phục thẻ sự kiện trong nhóm Sản xuất & sự kiện và giữ liên kết ở Hành trình.
- [x] Đổi tên mục học tập tại FPT Polytechnic. Hiển thị 3 thẻ trên desktop, 2 trên tablet, 1 trên điện thoại, chuyển từng thẻ bằng hai nút ở mép hoặc vuốt.
- [x] Thêm liên kết về đầu trang và hỗ trợ các nhãn mới bằng tiếng Việt, Anh, Trung.
- [ ] Bổ sung ảnh thực tế công việc sự kiện và sản phẩm khi Marcus cung cấp ảnh được phép công khai.

## Chi tiết dự án

- [x] Thêm thư viện ảnh có phóng to, điều hướng bàn phím và vuốt cho Phòng thủ dân sự.
- [x] Mô phỏng tiếp nhận tin và điều đội, giao việc qua LAN, cảnh báo USB. Dữ liệu chỉ thay đổi trong trình duyệt.
- [x] Mô tả từng bước của hai luồng kiến trúc bản đồ và cập nhật SSE.
- [x] Thêm thanh so sánh trước và sau trong ba báo cáo sản xuất. Giữ chú thích về số liệu minh họa.
- [ ] Xác nhận lý do và đánh đổi khi chuyển Java/Spring Boot sang Go/Wails.
- [ ] Xác nhận phạm vi đóng góp, số liệu được công bố, tình trạng triển khai và kết quả sử dụng thực tế. Không suy diễn từ phiên bản demo.

## Hành trình 3D

- [x] Chia bốn chương, đổi ánh sáng và sương mù, thêm các dãy nhà theo khu vực, chuyển góc máy theo khúc cua và quay bánh xe theo quãng đường.
- [x] Duy trì liên kết đến dự án, mốc quay lại, trải nghiệm giảm chuyển động và bản đọc không WebGL.
- [ ] Hoàn thiện hoạt cảnh dây chuyền, ngã rẽ vào trường và các cảnh chuyển tiếp giữa bốn chương.
- [ ] Kiểm tra độ mượt, thao tác chạm và tải tài nguyên trên điện thoại cấu hình thấp thật.

## Kiểm tra trước khi phát hành

- [x] Bổ sung kiểm thử thứ tự sản phẩm, thư viện ảnh, thẻ sự kiện, số thẻ FPT và các mô phỏng.
- [x] Đo thử trang chủ desktop trước và sau thay đổi nội dung ở 1440 × 900 trên Chromium cục bộ. LCP 176 ms ở cả hai lần, CLS lần lượt 0,00106 và 0,00097. Mỗi bản đo một lần, chưa phản ánh tốc độ ngoài mạng.
- [ ] Duyệt hình ảnh, nội dung và bản phát hành.
- [x] Kiểm tra 30 tổ hợp gồm 3 ngôn ngữ, 2 giao diện và 5 độ rộng từ 320 đến 1440 px. Không phát hiện tràn ngang.
- [x] Chạy 46 ca trình duyệt thành công, sau tối ưu ảnh chạy lại 10 ca liên quan. Kiểm tra định dạng, kiểu, lint, 3 ca nội dung và build thành công.
- [x] Lighthouse mobile trên localhost sau tối ưu đạt 100 cho hiệu năng, khả năng tiếp cận, thực hành tốt và SEO. LCP 1,9 giây, CLS 0,001, TBT 20 ms. Đây là một lần đo giả lập.
