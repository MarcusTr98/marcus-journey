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
    "Tesseract.js",
    "PDF.js",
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
    "Đọc công văn tiếng Việt ngay trên máy, giao việc cho người chủ trì và theo dõi từng đầu việc đến khi duyệt xong. Cả nhóm làm việc qua mạng LAN.",
    "Read Vietnamese documents locally, assign a lead and track each checklist item through approval on a LAN.",
    "在本机识别越南语公文，指定负责人，通过局域网跟踪每个事项直至审批完成。",
  ),
  gallery: [
    t("Tổng quan tiến độ", "Progress overview", "进度概览"),
    t("Nhiệm vụ và người phụ trách", "Tasks and assignees", "任务与负责人"),
    t("Việc hôm nay", "Today’s tasks", "今日任务"),
    t("Lịch công tác", "Work calendar", "工作日历"),
    t("Tạo, tham gia hoặc dùng thử", "Create, join or try a workspace", "创建、加入或试用工作区"),
  ],
  steps: [
    t(
      "Một công văn có thể giao nhiều việc cho nhiều phòng. Tôi muốn người quản lý nhìn thấy ai chủ trì, ai phối hợp và mục nào đang chậm mà không phải đọc lại chuỗi tin nhắn.",
      "A single memo can involve several departments. Managers need to see who leads, who helps and which items are late without piecing together chat logs.",
      "一份公文可能涉及多个部门。负责人需要直接看出谁牵头、谁配合、哪一项已逾期。",
    ),
    t(
      "Ứng dụng đọc văn bản hoặc nhận dạng ảnh bằng OCR rồi gợi ý hạn để người giao kiểm tra. Người nhận đánh dấu từng mục và gửi báo cáo kèm Word, Excel hoặc PDF. Quản lý duyệt hoặc trả lại kèm lý do.",
      "The app extracts text or runs OCR and suggests a deadline for review. Assignees check off items and submit Word, Excel or PDF reports. Managers approve or return them with a reason.",
      "应用提取文字或通过 OCR 识别图片，建议期限供核对。执行人逐项勾选并提交 Word、Excel 或 PDF，管理者批准或说明原因后退回。",
    ),
    t(
      "V3 cho Windows x64 và Mac Apple Silicon có 15 nhiệm vụ mẫu để thử cả hai vai trò. Khi dùng thật, các máy ghép bằng mã trong mạng nội bộ. Báo cáo có thể lọc theo hạn, phòng ban và người chủ trì.",
      "V3 for Windows x64 and Apple Silicon Macs includes 15 sample tasks and two roles to try. Workstations pair by code on the LAN. Reports filter by deadline, department and lead.",
      "Windows x64 和 Apple 芯片 Mac 的 V3 版提供 15 项示例任务，可切换两个角色。局域网内通过配对码连接，报表可按期限、部门及负责人筛选。",
    ),
  ],
  challenge: t(
    "Tôi tách dữ liệu dùng thử khỏi hồ sơ thật. Máy trạm nhận tín hiệu khi dữ liệu đổi và tự kết nối lại khi mất mạng. Máy chủ sao lưu trước khi nâng cấp và cho phục hồi sang hồ sơ mới.",
    "I isolated trial data from active workspaces. Clients refresh on change and reconnect after interruptions. The host backs up before upgrades and can restore to a new profile.",
    "我将试用数据与实际工作区分开。客户端按变更刷新，断线后自动重连。主机升级前备份，可恢复至新配置。",
  ),
  cardImage: "card.webp",
  badge: "V3 · Windows & macOS",
  embed: true,
  action: "download",
  role: "Independent Desktop Developer",
  workflow: "tasks",
  architecture: [
    t("Ứng dụng trong mạng nội bộ", "Desktop app on a LAN", "局域网桌面应用"),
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
        t("Đọc công văn và xuất báo cáo", "Reports & documents", "报表与文档"),
        ["Tesseract.js", "PDF.js", "Excelize", "Go PDF"],
      ],
    ],
  ],
});
export default project;
