import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "tasks",
  title: "Giao Việc Nhanh",
  category: "commercial",
  date: t("Đầu → cuối 2026", "Early → late 2026", "2026 年初至年底"),
  stack: [
    "Go",
    "Vue 3",
    "TypeScript",
    "Wails",
    "SQLite",
    "PrimeVue",
    "Tailwind CSS",
    "Excelize",
    "Go PDF",
  ],
  url: "https://marcustr98.github.io/giao-viec-nhanh/",
  migration: {
    from: "Java · Spring Boot · Thymeleaf",
    to: "Go · Wails · Vue 3",
    note: t(
      "Cuối năm 2026, tôi chuyển ứng dụng sang Go và Wails, giữ SQLite để lưu dữ liệu và bổ sung sao lưu, xuất Excel và PDF.",
      "In late 2026 I rebuilt the app with Go and Wails, kept SQLite and added backups and Excel and PDF exports.",
      "2026 年底，我改用 Go 和 Wails，保留 SQLite，并增加备份及 Excel、PDF 导出。",
    ),
  },
  intro: t(
    "Giao việc, nhắc hạn và duyệt kết quả trên máy tính qua mạng LAN. Cả đơn vị dùng chung một bảng công việc ngay cả khi không có Internet.",
    "Assign tasks and track progress on a local network.",
    "在局域网内分配任务并跟进进度。",
  ),
  steps: [
    t(
      "Trước đây, yêu cầu và phản hồi nằm rải rác trong các cuộc trò chuyện Zalo. Muốn biết ai đã nhận việc, người phụ trách phải đọc lại từng tin. Máy tính của đơn vị chỉ kết nối mạng nội bộ nên không thể dùng các dịch vụ giao việc trực tuyến.",
      "Scattered Zalo messages made assignments hard to follow. With LAN-only PCs, staff needed a simple way to confirm work and check deadlines without an online service.",
      "任务分散在 Zalo 消息中，办公电脑只能连接局域网。员工需要简单的签收、提醒和汇报流程。",
    ),
    t(
      "Tôi thiết kế quy trình bắt đầu bằng ba thao tác quen thuộc: mở việc, xác nhận và báo hoàn thành. Nhân viên lớn tuổi, người bận rộn hoặc ít dùng phần mềm có thể làm quen từng bước. Bảng trạng thái giúp người quản lý theo dõi việc đang chờ, còn lịch tháng giúp cả nhóm chủ động nhắc nhau trước hạn.",
      "The original Java, Spring Boot, Thymeleaf and SQLite app supports acknowledgment, progress updates and completion reports.",
      "初版采用 Java、Spring Boot、Thymeleaf 和 SQLite，支持签收、进度更新及完工报告。",
    ),
    t(
      "Bản Windows công khai đang thử nghiệm. Chỉ dùng dữ liệu mẫu.",
      "The public Windows beta is for sample data only.",
      "公开测试版仅限示例数据。",
    ),
  ],
  cardImage: "card.webp",
  badge: "Windows · Beta",
  embed: true,
  action: "download",
  role: "Independent Desktop Developer",
  workflow: "tasks",
  challenge: t(
    "Cả nhóm cần xem cùng một bảng việc dù mất Internet. Tôi đặt dữ liệu SQLite trên máy chủ trong mạng LAN, để các máy thành viên kết nối trực tiếp với máy chủ của nhóm.",
    "Teams need a shared board even without internet access. The host keeps the SQLite database and serves workstations on the local network.",
    "即使外网中断，团队仍需要共用任务板。我把 SQLite 数据保存在局域网主机上，成员电脑直接连接主机。",
  ),
  architecture: [
    t("Ứng dụng Windows trong mạng nội bộ", "Windows application on a LAN", "局域网桌面应用"),
    [
      [
        "Monitor",
        t("Giao diện", "Interface", "界面"),
        ["Vue 3", "TypeScript", "PrimeVue", "Tailwind CSS"],
      ],
      ["Network", t("Cầu nối giao diện và mã Go", "Desktop bridge to Go", "桌面桥接"), ["Wails"]],
      ["Server", t("Xử lý nghiệp vụ", "Business logic", "业务逻辑"), ["Go"]],
      ["Database", t("Lưu trữ dữ liệu", "Data storage", "数据存储"), ["SQLite"]],
      [
        "Blocks",
        t("Báo cáo & tài liệu", "Reports & documents", "报表与文档"),
        ["Excelize", "Go PDF"],
      ],
    ],
  ],
});
export default project;
