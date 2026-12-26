# Marcus Journey — Theo dõi nâng cấp portfolio

Nhánh `feature/portfolio-2`. Bản xem trước chạy cục bộ. Chưa phát hành.

## Trang chủ

- [x] Giữ tên, ảnh đại diện, vị trí, chức danh, nút xem sản phẩm và tải CV. Bỏ đoạn giới thiệu về nhà máy và liên kết 15 → 7 khỏi đầu trang.
- [x] Xếp bốn sản phẩm vào một hàng cuộn ngang. Phòng thủ dân sự đứng đầu, tiếp theo là Giao Việc Nhanh, USB Sentry và GitHub Mastery. Hai nút ở hai mép chuyển mỗi lần một thẻ.
- [x] Chụp bốn màn hình từ bản demo công khai dùng dữ liệu mẫu gồm bản đồ, cổng thông tin, báo tình trạng và điểm sơ tán. Không gửi yêu cầu cứu hộ.
- [x] Đặt nút Liên hệ cạnh Tải CV. Dùng phần Liên hệ công việc làm chân trang.
- [x] Khôi phục thẻ sự kiện trong nhóm Sản xuất & sự kiện và giữ liên kết ở Hành trình.
- [x] Đổi tên mục học tập tại FPT Polytechnic. Hiển thị 3 thẻ trên desktop, 2 trên tablet, 1 trên điện thoại, chuyển từng thẻ bằng hai nút ở mép hoặc vuốt.
- [x] Đưa nút lên đầu trang ra mép phải khi cuộn và hỗ trợ các nhãn mới bằng tiếng Việt, Anh, Trung.
- [ ] Bổ sung ảnh thực tế công việc sự kiện và sản phẩm khi Marcus cung cấp ảnh được phép công khai.

- [x] Hai hàng thẻ tự chuyển sau 6 giây khi trong tầm nhìn. Tạm dừng khi rê chuột, dùng bàn phím hoặc chạm. Tôn trọng chế độ giảm chuyển động.
- [x] Thêm viền cam khi rê chuột và bố cục thiết bị riêng cho từng dự án. Giữ nguyên kích thước ảnh bên trong máy.

## Chi tiết dự án

- [x] Cho phép chọn Máy tính hoặc Điện thoại cho sáu sản phẩm web. Mỗi dự án có ba ảnh điện thoại trong khung máy, điều hướng bằng nút, vuốt hoặc phím mũi tên. Giao Việc Nhanh và USB Sentry chỉ có bản Windows.
- [x] Chụp Phòng thủ dân sự và GitHub Mastery từ trang công khai. Dùng bản frontend với dữ liệu mẫu cho Store, Electronics và Quiz. Dựng Marcus Video từ mẫu JSP của trang chủ và dữ liệu minh họa.
- [x] Đặt lịch sử thay đổi công nghệ ở cuối trang Giao Việc Nhanh và USB Sentry.
- [x] Thêm thư viện ảnh có phóng to, điều hướng bàn phím và vuốt cho Phòng thủ dân sự.
- [x] Mô phỏng tiếp nhận tin và điều đội, giao việc qua LAN, cảnh báo USB. Dữ liệu chỉ thay đổi trong trình duyệt.
- [x] Mô tả từng bước của hai luồng kiến trúc bản đồ và cập nhật SSE.
- [x] Thêm thanh so sánh trước và sau trong ba báo cáo sản xuất. Giữ chú thích về số liệu minh họa.
- [ ] Xác nhận lý do và đánh đổi khi chuyển Java/Spring Boot sang Go/Wails.
- [ ] Xác nhận phạm vi đóng góp, số liệu được công bố, tình trạng triển khai và kết quả sử dụng thực tế. Không suy diễn từ phiên bản demo.

## Hành trình 3D

- [x] Chừa khoảng trống giữa nhà nền và trạm chính. Giữ kích thước các trạm để duyệt riêng.
- [x] Thay màn kết toàn trang bằng thẻ nổi cạnh xe với nút dự án, CV, liên hệ và lái lại.

- [x] Chia bốn chương, đổi ánh sáng và sương mù, thêm các dãy nhà theo khu vực, chuyển góc máy theo khúc cua và quay bánh xe theo quãng đường.
- [x] Duy trì liên kết đến dự án, mốc quay lại, trải nghiệm giảm chuyển động và bản đọc không WebGL.
- [x] Thêm máy ép và băng chuyền, lối rẽ vào trường, chuyển màu trời và sương theo vị trí giữa bốn chương.
- [ ] Kiểm tra độ mượt, thao tác chạm và tải tài nguyên trên điện thoại cấu hình thấp thật.

## Kiểm tra trước khi phát hành

- [x] Bổ sung kiểm thử thứ tự sản phẩm, thư viện ảnh, thẻ sự kiện, số thẻ FPT và các mô phỏng.
- [x] Ở bản trước khi thêm mockup, đo thử trang chủ desktop trước và sau thay đổi nội dung ở 1440 × 900 trên Chromium cục bộ. LCP 176 ms ở cả hai lần, CLS lần lượt 0,00106 và 0,00097. Mỗi bản đo một lần, chưa phản ánh tốc độ ngoài mạng.
- [ ] Duyệt hình ảnh, nội dung và bản phát hành.
- [x] Kiểm tra 30 tổ hợp gồm 3 ngôn ngữ, 2 giao diện và 5 độ rộng từ 320 đến 1440 px. Không phát hiện tràn ngang.
- [x] Chạy thành công 50 ca kiểm thử trình duyệt trên desktop và mobile. Kiểm tra định dạng, kiểu, lint, 3 ca nội dung và build thành công.
- [x] Lighthouse mobile trên localhost sau đợt bổ sung mockup đạt 100 cho hiệu năng, khả năng tiếp cận, thực hành tốt và SEO. LCP 0,9 giây, CLS 0,001, TBT 10 ms. Đây là một lần đo giả lập.
