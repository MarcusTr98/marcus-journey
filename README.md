# Marcus Journey

Portfolio của Marcus Tran, gồm các sản phẩm phần mềm, dự án học tập tại FPT Polytechnic, kinh nghiệm sản xuất và tổ chức sự kiện. Hành trình 3D tái hiện giai đoạn 2016–2026 qua 11 điểm dừng.

Trang hỗ trợ tiếng Việt, tiếng Anh và tiếng Trung. Dự án dùng Next.js App Router, React, TypeScript, Three.js, React Three Fiber và Zustand.

## Chạy trên máy cá nhân

Dùng Node.js 22 hoặc 24 và npm. Kho mã có sẵn tệp khóa phụ thuộc. Không cần cấu hình biến môi trường để chạy portfolio.

```sh
npm ci
npm run dev
```

Mở [trang chủ](http://127.0.0.1:3000/vi) hoặc [hành trình 3D](http://127.0.0.1:3000/vi/journey). Đường dẫn `/` chuyển đến `/vi`. Thay `vi` bằng `en` hoặc `zh` để đổi ngôn ngữ.

| Trang             | Ví dụ                                                                  |
| ----------------- | ---------------------------------------------------------------------- |
| Chi tiết sản phẩm | [Hệ thống Phòng thủ dân sự](http://127.0.0.1:3000/vi/work/response)    |
| Trạm mở đầu       | [Toyota Boshoku](http://127.0.0.1:3000/vi/journey?stop=toyota)         |
| Trạm tốt nghiệp   | [FPT Polytechnic](http://127.0.0.1:3000/vi/journey?stop=graduation)    |
| Chặng về đích     | [Định hướng nghề nghiệp](http://127.0.0.1:3000/vi/journey?stop=future) |

## Trải nghiệm hành trình

Cuộn, vuốt hoặc dùng phím lên và xuống để lái xe. Xe dừng ngắn ở mỗi trạm. Chạm tên trạm để mở câu chuyện và chạm lại để thu gọn. Từ trạm Định hướng, cuộn tiếp để đi qua cờ đích.

Tham số `?stop=` nhận ID của 9 trạm trong `src/data/milestones.ts`. Hai điểm dừng phụ là CLB IT và Marcus Video. Trình duyệt thiếu WebGL 2 hoặc bật tùy chọn giảm chuyển động sẽ hiển thị bản đọc.

## Thêm dự án phần mềm

Ví dụ tạo một sản phẩm thương mại có mã `kho-mini`

```sh
npm run project:add -- kho-mini commercial
```

1. Mở `src/data/projects/kho-mini.ts`. Điền tên, thời gian, vai trò, công nghệ và mô tả. Hàm `t(vi, en, zh)` nhận ba bản dịch theo thứ tự Việt, Anh, Trung.
2. Đặt ảnh vào `public/products/kho-mini/`. Chỉ cần `cover.webp` nếu dự án có một ảnh. Ảnh bìa nên có tỷ lệ 16∶10.
3. Đổi `published: false` thành `true`. Chạy `npm run test` rồi mở [trang chi tiết mẫu](http://127.0.0.1:3000/vi/work/kho-mini) trên máy đang chạy dev. Bản nháp chỉ ẩn khỏi giao diện, không dùng để lưu thông tin riêng tư.
4. Kiểm tra thẻ, tìm kiếm và trang chi tiết ở cả ba ngôn ngữ. Khi cần đổi thứ tự thẻ, di chuyển dòng tương ứng trong mảng `catalog` ở `src/data/projects/catalog.ts`.

Lệnh trên tự đăng ký dự án vào danh mục. Các nhóm `commercial` và `community` nằm trong Sản phẩm nổi bật. Các nhóm `academic` và `graduation` nằm trong hàng FPT Polytechnic. Trang chi tiết, bộ lọc, tìm kiếm và sitemap lấy dữ liệu từ cùng danh mục. Hành trình 3D và mốc nghề nghiệp được biên tập riêng.

| Cấu hình tùy chọn                         | Cách dùng                                                                                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `url`, `action`, `repository`             | Link công khai với nút `demo`, `download` hoặc `learn`. Link kho mã dùng trường riêng.                                                                                    |
| `gallery`                                 | Mỗi chú thích ứng với một ảnh `0.webp`, `1.webp`… và ảnh thu nhỏ `0-small.webp`, `1-small.webp`… trong thư mục dự án. Khi có gallery, ảnh đầu làm bìa mặc định.           |
| `coverIndex`, `cardImage`, `socialImage`  | Chọn chỉ số ảnh bìa, tên file riêng cho thẻ hoặc ảnh chia sẻ.                                                                                                             |
| `mobile`, `mobileCard`                    | Danh sách chú thích cho `mobile/0.webp`, `mobile/1.webp`… Có thể đặt `mobileCard` thành `"card.webp"` để dùng `mobile/card.webp` trên thẻ.                                |
| `role`, `steps`, `challenge`, `migration` | Vai trò, câu chuyện, thách thức kỹ thuật và lịch sử chuyển đổi công nghệ.                                                                                                 |
| `architecture`                            | Khai báo các lớp với tên công nghệ trùng `stack`. Tham khảo [dự án Electronics](src/data/projects/electronics.ts) hoặc [Phòng thủ dân sự](src/data/projects/response.ts). |

## Chỉnh nội dung

| Mục                                  | Nơi chỉnh                                                                                                        |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Hồ sơ, liên hệ và CV                 | `src/data/profile.ts`, `public/cv/`                                                                              |
| Sản xuất, sự kiện                    | `src/data/portfolio.ts`, `src/data/career.ts`                                                                    |
| Ảnh sản phẩm và giao diện điện thoại | `public/products/<id>/`, `public/products/<id>/mobile/`                                                          |
| Báo cáo và bài viết                  | `src/reports/`, `src/data/reports.ts`, `src/data/articles.ts`                                                    |
| Nội dung trạm và bản dịch            | `src/data/milestones.ts`, `src/data/i18n.ts`, `src/data/learningCheckpoints.ts`, `src/data/journeyHighlights.ts` |
| Tuyến đường và mô hình               | `src/data/journeyPath.ts`, `src/data/landmarks.ts`, `src/components/world/`                                      |
| Bầu trời, ánh sáng và đèn thành phố  | `src/components/world/daylight.ts`                                                                               |
| Điều khiển hành trình                | `src/hooks/useJourneyNavigation.ts`, `src/stores/journeyStore.ts`, `src/components/journey/`                     |

Giữ ID nhất quán giữa nội dung, bản dịch, ảnh và liên kết. Dùng dữ liệu mẫu trong ảnh chụp sản phẩm. Khi cập nhật báo cáo, loại bỏ hồ sơ nội bộ, thông tin cá nhân và công thức của doanh nghiệp.

## Kiểm tra trước khi phát hành

```sh
npx playwright install chromium
npm run check
E2E_PRODUCTION=1 npm run test:e2e
```

- `npm run check` chạy Prettier, TypeScript, ESLint, kiểm thử nội dung và tạo bản production.
- `npm run test:e2e` mặc định chạy với máy chủ phát triển trên cổng 3100. Đặt `E2E_PRODUCTION=1` để kiểm tra bản đã build trên cổng 3101. Playwright chạy Chromium ở chế độ máy tính và mô phỏng Pixel 7.
- Để xem bản production trên cổng 3000, dừng máy chủ phát triển rồi chạy `npm run start` sau khi build thành công.

Khi sửa cảnh 3D, kiểm tra cả chiều đi và chiều lùi, xoay màn hình điện thoại, mở thẻ tại trạm và thử bản đọc khi bật giảm chuyển động. Kiểm tra thêm thao tác chạm và độ mượt trên điện thoại cấu hình thấp.

Trước khi công bố một dự án, kiểm tra quyền sử dụng ảnh thực tế, phạm vi đóng góp cá nhân và nguồn số liệu. Phân biệt bản trình diễn với kết quả triển khai. Khi mô tả việc đổi công nghệ, ghi rõ lý do và những đánh đổi đã được xác nhận.

## Triển khai

Vercel dùng cấu hình Next.js mặc định. Tệp `vercel.json` chỉ bật triển khai tự động qua Git cho nhánh `main`.
