import type { Language } from "@/types";
import { translator } from "./portfolio";

export function challenge(id: string, language: Language) {
  const t = translator(language);
  const challenges: Record<string, string> = {
    response: t(
      "Khi nhiều khu vực cùng gửi tin, đội trực cần phân biệt yêu cầu mới với ca đã có người tiếp nhận. Tôi dùng SSE để cập nhật trạng thái ngay trên bản đồ mà không làm người điều phối mất vị trí đang xem.",
      "Dispatchers need to tell new requests from assigned cases without losing their place on the map. SSE pushes status changes into the current view.",
      "多地同时上报时，调度员需要区分新请求和已接单任务。我通过 SSE 更新地图状态，无需刷新页面或重新定位。",
    ),
    tasks: t(
      "Cả nhóm cần xem cùng một bảng việc dù mất Internet. Tôi đặt dữ liệu SQLite trên máy chủ trong mạng LAN, để các máy thành viên kết nối trực tiếp với máy chủ của nhóm.",
      "Teams need a shared board even without internet access. The host keeps the SQLite database and serves workstations on the local network.",
      "即使外网中断，团队仍需要共用任务板。我把 SQLite 数据保存在局域网主机上，成员电脑直接连接主机。",
    ),
    sentry: t(
      "Cửa sổ quản lý có thể đóng bất cứ lúc nào. Tôi tách phần theo dõi USB sang Windows Service để việc ghi nhận thiết bị không phụ thuộc vào cửa sổ đang mở.",
      "Device monitoring has to outlive the settings window. A Windows Service tracks connections independently of the desktop UI.",
      "管理窗口关闭后仍需监测设备。我将监测逻辑拆分到 Windows 服务中，让它独立于桌面界面运行。",
    ),
    mastery: t(
      "Người mới thường biết từng lệnh nhưng chưa rõ khi nào cần dùng. Tôi nối Issue, nhánh, Pull Request và bước duyệt mã thành một bài thực hành xuyên suốt.",
      "Beginners know individual commands but may not know when to use them. One continuous exercise connects issues, branches, pull requests and review.",
      "初学者往往会使用单个命令，却不知道何时使用。我用一个连续练习串联议题、分支、拉取请求与代码审查。",
    ),
    store: t(
      "Năm thành viên cùng phát triển nhiều phần của quy trình mua hàng. Tôi kiểm tra các thay đổi của từng thành viên, tích hợp và duyệt chức năng theo luồng từ đặt hàng đến bảo hành.",
      "With five contributors, the challenge was keeping the purchase flow consistent. I reviewed changes and verified the integrated flow from ordering to warranty.",
      "五名成员同时开发不同模块。我审查代码、集成模块，并按从下单到保修的完整流程验收功能。",
    ),
    electronics: t(
      "Một mẫu máy có nhiều cấu hình. Tôi tách giá và tồn kho theo SKU để đơn hàng luôn gắn với đúng phiên bản khách chọn.",
      "One model can have several configurations. Per-SKU pricing and inventory tie each order to the variant the buyer chose.",
      "同一型号有多种配置。我按 SKU 管理价格与库存，确保订单对应买家选择的版本。",
    ),
    video: t(
      "Tải lại trang để gửi tin nhắn sẽ ngắt video. Tôi dùng WebSocket cho trò chuyện và Fetch cho các thao tác lưu, chia sẻ.",
      "Reloading the page interrupts playback. I used WebSocket for chat and Fetch for save and share actions.",
      "刷新页面会中断播放。我使用 WebSocket 处理聊天，通过 Fetch 完成收藏和分享。",
    ),
    quiz: t(
      "Khi hai người cùng số câu đúng, bảng xếp hạng cần một tiêu chí phụ. Tôi dùng thời gian hoàn thành để phân hạng các lượt thi bằng điểm.",
      "Tied scores needed a predictable ranking. Completion time breaks ties between attempts with the same number of correct answers.",
      "答对题数相同时，我按完成时间排列名次。",
    ),
  };
  return challenges[id];
}
