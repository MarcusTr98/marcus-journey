import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "sentry",
  title: "USB Sentry",
  category: "commercial",
  date: t("Đầu → cuối 2026", "Early → late 2026", "2026 年初至年底"),
  stack: ["C#", ".NET 10", "WPF", "Windows Forms", "Windows Service", "WMI"],
  url: "https://marcustr98.github.io/USB-Sentry-Download/",
  migration: {
    from: "Java Swing · JNA · PowerShell",
    to: "C# · .NET 10 · WPF",
    note: t(
      "Từ USB Guardian đến USB Sentry, tôi tách phần giám sát thành Windows Service. Dịch vụ tiếp tục ghi nhận kết nối khi người dùng đóng cửa sổ quản lý.",
      "Moving from USB Guardian to USB Sentry, I separated monitoring into a Windows Service so it keeps recording connections when the window is closed.",
      "从 USB Guardian 到 USB Sentry，我将监控拆分为独立的 Windows 服务，关闭管理窗口后仍可记录连接。",
    ),
  },
  intro: t(
    "Khi phát hiện USB lạ, USB Sentry yêu cầu khóa màn hình, ngắt mạng và hạn chế truy cập ổ nếu Windows hỗ trợ. Rút hết thiết bị lạ để khôi phục mạng.",
    "USB Sentry requests a screen lock, disconnects networking and restricts drive access where Windows supports it. Networking resumes after the last unknown device is removed.",
    "发现陌生 USB 设备时请求锁屏、断网，并在 Windows 支持时限制磁盘访问。拔出所有陌生设备后恢复网络。",
  ),
  gallery: [
    t(
      "Thiết bị tin cậy và USB lạ · Giao diện 2.5",
      "Trusted and unknown drives · Version 2.5",
      "可信与陌生设备 · 2.5 版",
    ),
    t("Lịch sử kết nối · Giao diện 2.5", "Connection history · Version 2.5", "连接历史 · 2.5 版"),
  ],
  steps: [
    t(
      "Máy có thể đang mở khóa khi người dùng rời bàn. Tôi xây dựng dịch vụ theo dõi USB và điện thoại WPD ngay cả khi cửa sổ quản lý đã đóng hoặc máy không có Internet.",
      "A workstation can be left unlocked. I built a service that watches USB drives and WPD phones even when the window is closed or the computer is offline.",
      "使用者离开时电脑可能未锁定。即使关闭管理窗口或电脑离线，服务仍监测 USB 存储设备和 WPD 手机。",
    ),
    t(
      "Sau khi mở khóa, người dùng có thể tiếp tục chặn, cho phép thiết bị hoặc chỉ khôi phục mạng. Cửa sổ quản lý có danh sách ổ tin cậy, lịch sử kết nối và nút kiểm tra quyền đọc thực tế.",
      "After unlocking, users can keep blocking, allow a device or restore networking alone. The desktop app lists trusted drives and connection history and offers a read-access test.",
      "解锁后可继续拦截、允许设备或仅恢复网络。管理窗口提供可信设备列表、连接历史及实际读取测试。",
    ),
    t(
      "Bản công khai 2.6 Preview 18 cho xem điểm mới trước khi tải. Ứng dụng kiểm tra chữ ký thông tin phát hành và đối chiếu mã SHA-256 của bộ cài.",
      "Public 2.6 Preview 18 shows release notes before download. The app verifies signed release information and checks the installer’s SHA-256 digest.",
      "公开版 2.6 Preview 18 支持下载前查看更新说明。应用验证发布信息的签名并核对安装包的 SHA-256 摘要。",
    ),
  ],
  challenge: t(
    "Khi hai USB lạ cùng kết nối, rút một chiếc chưa đủ để bật lại mạng. Dịch vụ theo dõi các thiết bị còn lại qua các lần khóa và mở máy, đồng thời ghi nhớ những kết nối mạng do chính ứng dụng tắt để khôi phục đúng kết nối.",
    "Removing one of two unknown drives must not restore networking. The service tracks remaining devices across lock and unlock events and remembers which network adapters it disabled.",
    "两只陌生 U 盘同时接入时，拔出一只不能立即恢复网络。服务跨锁屏和解锁跟踪剩余设备，只恢复自身停用的网卡。",
  ),
  cardImage: "card.webp",
  badge: "Windows · 2.6 Preview 18",
  embed: true,
  action: "download",
  role: "Independent Desktop Developer",
  workflow: "sentry",
  architecture: [
    t("Giám sát thiết bị trên Windows", "Windows device monitoring", "Windows 设备监控"),
    [
      [
        "Monitor",
        t("Giao diện & khay hệ thống", "Desktop & system tray", "桌面与托盘"),
        ["WPF", "Windows Forms"],
      ],
      ["ShieldCheck", t("Chính sách thiết bị", "Device policies", "设备策略"), ["C#", ".NET 10"]],
      ["Server", t("Dịch vụ chạy nền", "Background service", "后台服务"), ["Windows Service"]],
      ["Network", t("Sự kiện thiết bị Windows", "Windows device events", "设备事件"), ["WMI"]],
    ],
  ],
});
export default project;
