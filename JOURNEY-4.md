# Marcus Journey 4 · Nghiệm thu local

Nhánh `feature/marcus-journey-4` từ `da37f70`. Giữ nhánh 3 dự phòng. Chưa push, deploy hoặc xoá nhánh. Chỉ phát hành khi Marcus yêu cầu.

## Đã triển khai

- [x] 01–05 · Hai CV EN/ZH, ảnh gốc và ba nhóm kết quả Toyota lồng ghép kỹ năng. Kinh nghiệm Cutting–Inspection từ 2016 đến 2023, có một ô bảo mật ở từng trang chi tiết sản xuất.
- [x] 06 · Rà sáu báo cáo VI/EN và sơ đồ SVG. Phân biệt kết quả chính với dữ liệu phụ. Thêm kiểm tra tự động cho script, tệp nhúng, liên kết ngoài và một số định danh. Kiểm tra này không xác nhận quyền công bố.
- [x] 07–09 · Hero, bốn thẻ ngang hàng, lọc đủ tám dự án, ảnh thật có bản thu nhỏ và bản phóng to. Phòng thủ dân sự (demo trên Render), Giao Việc Nhanh, USB Sentry và GitHub Mastery. Kiểm tra trang công khai và HTTP HEAD hai bộ cài.
- [x] 10–11 · Vai trò, thách thức kỹ thuật VI/EN/ZH, Marcus Store thuộc nhóm Đồ án tốt nghiệp, đội 5 thành viên. Tám trang chi tiết dùng cùng chiều rộng, hiển thị trực tiếp công nghệ và sơ đồ. Bốn sản phẩm có ảnh thật. Kỹ năng full-stack chia hai trang, mỗi trang bốn nhóm. Mở ảnh chân dung gốc và ảnh sản phẩm bằng chuột, bàn phím hoặc cảm ứng.
- [x] 12–13 · Dock, nút thoát ở FPT, camera dọc, vạch đường dùng chung hình học, giảm độ phân giải khi chậm. Timeline 11 mốc khi giảm chuyển động hoặc không có WebGL. Pháo hoa, liên hệ, chia sẻ, lái lại.
- [x] 14–15 · Open Graph 1200×630, ảnh sản phẩm riêng, canonical, sitemap, robots. Tách thẻ sản phẩm, CSS, dữ liệu Journey và nội dung chi tiết. Lưu bộ lọc trên URL.
- [x] 16 · Kiểm thử bản build local bằng Chromium ở các chiều rộng 320, 360, 390, 768, 1280, 1366 và 1440 px. Kiểm tra sáng/tối, điều hướng bằng bàn phím, quay lại, phóng ảnh, báo cáo, timeline và liên kết 3D.

## Chạy lại

```sh
npm run check
E2E_PRODUCTION=1 npm run test:e2e
npm run start -- --hostname 127.0.0.1 --port 3215
```

Trước khi chuyển sơ đồ vào trang chi tiết, Lighthouse mobile local trên `/vi` đạt 100 hiệu năng, 100 khả năng tiếp cận và 100 SEO. LCP 0,9 giây, CLS 0,001. Dung lượng tải đo được tăng từ 486 lên 648 KiB khi thêm ảnh thật. First Load JS trang chủ giảm từ 204 xuống 198 kB. Không dùng kết quả trang chủ để suy ra FPS của Journey 3D.

## Còn cần môi trường thật

- [ ] 17 · Marcus duyệt giao diện, nội dung sản phẩm, quyền công bố kết quả tổng hợp và ảnh cổng thông tin công khai. Thử trên điện thoại và GPU thật, cài hai ứng dụng trên Windows sạch, thử link Zalo và khảo sát 30 giây với ba người.
- [ ] 18 · Khi có yêu cầu phát hành, kiểm tra thay đổi trên main, hợp nhất, xác nhận production và cấu hình Vercel trước khi dọn nhánh.
