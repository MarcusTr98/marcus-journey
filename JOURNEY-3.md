# Marcus Journey 3

Nhánh `feature/marcus-journey-3` · Mốc đối chiếu `085e8c9`

Trang chủ tiếng Việt bản 2 tải 140.384 byte JavaScript trong Chromium, đo bằng encodedBodySize.

## Nền tảng

- [x] 01. Giữ Next.js, React, TypeScript
- [x] 02. Chuẩn hóa Tailwind CSS 4
- [x] 03. Tích hợp shadcn/ui
- [x] 04. Tích hợp chọn lọc Magic UI
- [x] 05. Tích hợp Motion for React
- [x] 06. Dùng next-themes
- [x] 07. Tách component dùng chung
- [x] 08. Chuẩn hóa biến giao diện

## Giao diện

- [x] 09. Bỏ Monochrome
- [x] 10. Light mặc định
- [x] 11. Dark Mode
- [x] 12. Chuyển động mặt trời và mặt trăng
- [x] 13. Lưu lựa chọn
- [x] 14. Chuyển màu mượt
- [x] 15. Đồng bộ trang chi tiết
- [x] 16. Giữ màu logo, ảnh và CV
- [x] 17. Áp dụng theme trước khi vẽ trang

## Điều hướng

- [x] 18. Navbar kính mờ
- [x] 19. Nhận diện section
- [x] 20. Chỉ báo section động
- [x] 21. Phản hồi hover và click
- [x] 22. Tooltip chức năng
- [x] 23. Sheet cho menu mobile
- [x] 24. Select ngôn ngữ

## Giới thiệu

- [x] 25. Blur Fade
- [x] 26. Dot Pattern
- [x] 27. Magic Card cho Hero
- [x] 28. Phản hồi nút CTA
- [x] 29. Hover Journey
- [x] 30. Chuyển động đồng hồ

## Kỹ năng

- [x] 31. Giữ bốn nhóm kỹ năng
- [x] 32. Hover logo
- [x] 33. Tooltip công nghệ
- [x] 34. Hiện lần lượt các thẻ
- [x] 35. Lọc theo công nghệ
- [x] 36. Số dự án liên quan

## Dự án

- [x] 37. Magic Card cho dự án
- [x] 38. Nâng thẻ và bóng đổ
- [x] 39. Mũi tên động
- [x] 40. Chỉ báo bộ lọc động
- [x] 41. Motion Layout cho lưới
- [x] 42. Hiện và ẩn dự án
- [x] 43. Badge trung tính
- [x] 44. Chuyển trang chi tiết

## Hành trình

- [x] 45. Chỉ báo chương
- [x] 46. Trượt nội dung theo hướng
- [x] 47. Chuyển chiều cao mượt
- [x] 48. Phân trang động
- [x] 49. Vuốt trên mobile
- [x] 50. Chuyển động liên kết

## Chi tiết

- [x] 51. Blur Fade trang chi tiết
- [x] 52. Tiến trình đọc
- [x] 53. Number Ticker
- [x] 54. Biểu đồ trước và sau
- [x] 55. Skeleton khi tải iframe
- [x] 56. Phản hồi nút mở sản phẩm
- [x] 57. Dark Mode cho ba báo cáo Kaizen
- [x] 58. Giữ màu trang nhúng ngoài

## CV và liên hệ

- [x] 59. CV Dialog
- [x] 60. Zoom và Fade
- [x] 61. Tab CV động
- [x] 62. Giữ màu PDF
- [x] 63. Sonner khi sao chép
- [x] 64. Hover liên hệ
- [x] 65. Ánh sáng ở thẻ liên hệ

## Hiệu năng và kiểm thử

- [x] 66. Tải hiệu ứng khi cần
- [x] 67. LazyMotion
- [x] 68. Giới hạn component nhập
- [x] 69. Tối ưu mobile
- [x] 70. Giảm chuyển động
- [x] 71. Đối chiếu tương phản hai giao diện
- [x] 72. Kiểm tra desktop, tablet và mobile
- [x] 73. Đối chiếu văn bản và bố cục
- [x] 74. Playwright, TypeScript, ESLint và build
- [x] 75. So sánh dung lượng JavaScript

## Kết quả đối chiếu

- `npm run check` đạt, gồm 2 bài kiểm thử dữ liệu. `npm run test:e2e` đạt 16 bài trên Chromium desktop và mobile.
- So sánh phần văn bản chính trang chủ ở 1360 px sau khi loại thời gian đồng hồ. Cả VI, EN và ZH khớp bản 2. Khung mở đầu giữ chiều rộng 1120 px, chiều cao 429,86 px ở VI và EN, 401,86 px ở ZH.
- Kiểm tra thêm ở 768 px và 390 px. Khung CV và liên kết PDF được kiểm thử, trình đọc PDF phụ thuộc trình duyệt.
- JavaScript trên trang chủ VI tăng từ 140.384 lên 240.202 byte (+71,1%). Bản thử đầu tiên tải 268.942 byte. Số đo dùng Chromium cục bộ với bộ nhớ đệm trống, tính cả các tệp tải bất đồng bộ trước khi tương tác. Next.js báo First Load JS tăng từ 140 lên 198 kB.
- Bộ lọc kỹ năng chỉ tính 8 dự án đã công bố. Kỹ năng chưa có dự án vẫn hiện tooltip với số 0.
- Nền trang và thẻ báo cáo theo giao diện đã chọn. Sơ đồ có nền sáng riêng để giữ màu gốc. Cảnh 3D, nội dung PDF và website bên ngoài không bị áp bộ lọc màu.
