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
      "Từ USB Guardian đến USB Sentry 2.3, tôi tách phần giám sát thành Windows Service. Dịch vụ tiếp tục ghi nhận kết nối khi người dùng đóng cửa sổ quản lý.",
      "Moving from USB Guardian to USB Sentry 2.3, I separated monitoring into a Windows Service so it keeps recording connections when the window is closed.",
      "从 USB Guardian 到 USB Sentry 2.3，我将监控拆分为独立的 Windows 服务，关闭管理窗口后仍可记录连接。",
    ),
  },
  intro: t(
    "Bảo vệ dữ liệu trên máy tính cá nhân tại cơ quan. USB Sentry theo dõi thiết bị USB và điện thoại kết nối với Windows, kể cả khi máy ngoại tuyến.",
    "Monitor USB devices on Windows without internet access.",
    "离线监测 Windows 上的 USB 设备。",
  ),
  steps: [
    t(
      "Hồ sơ nội bộ, báo cáo chưa công bố và tài liệu mật có thể nằm trên cùng máy tính làm việc. Khi chủ máy rời bàn, một thiết bị lưu trữ lạ có thể tạo ra nguy cơ sao chép dữ liệu. USB Sentry nhận diện kết nối ngay trên máy, yêu cầu khóa màn hình và giữ nhật ký tại chỗ.",
      "Personal work PCs hold confidential records. USB Sentry monitors unfamiliar devices locally, even offline.",
      "个人办公电脑存有保密资料，需要离线识别陌生设备，降低数据泄露风险。",
    ),
    t(
      "Ứng dụng theo dõi thiết bị USB và điện thoại kết nối, hiển thị cảnh báo và lưu nhật ký trên máy.",
      "The app monitors USB and phone connections, shows alerts and keeps a local log.",
      "应用监控 USB 和手机连接，显示警报并在本机记录日志。",
    ),
    t(
      "Trên Windows Home, khóa màn hình không ngăn truy cập tệp sau khi mở khóa. Các phiên bản Windows được hỗ trợ có thể hạn chế ổ rời theo chính sách hệ thống. Bản 2.3 dùng bộ cài ngoại tuyến, không gửi nhật ký hay tự tải bản cập nhật.",
      "The app monitors devices and requests a screen lock. Access restrictions vary by Windows edition.",
      "应用监测设备并请求锁屏。访问限制取决于 Windows 版本。",
    ),
  ],
  cardImage: "card.webp",
  badge: "Windows · 2.3",
  embed: true,
  action: "download",
  role: "Independent Desktop Developer",
  workflow: "sentry",
  challenge: t(
    "Cửa sổ quản lý có thể đóng bất cứ lúc nào. Tôi tách phần theo dõi USB sang Windows Service để việc ghi nhận thiết bị không phụ thuộc vào cửa sổ đang mở.",
    "Device monitoring has to outlive the settings window. A Windows Service tracks connections independently of the desktop UI.",
    "管理窗口关闭后仍需监测设备。我将监测逻辑拆分到 Windows 服务中，让它独立于桌面界面运行。",
  ),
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
