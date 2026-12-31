import type { Language } from "@/types";
import { translator } from "./portfolio";

export function journeyHighlights(language: Language): Record<string, string[]> {
  const t = translator(language);
  return {
    toyota: [
      t("Số hóa báo cáo chuyền cắt", "Digitised cutting-line reports", "裁剪线报表数字化"),
      t("Chuẩn hóa đào tạo theo vị trí", "Standardised on-the-job training", "规范岗位培训"),
      t("Giảm sự cố bằng TPM", "Reduced breakdowns with TPM", "通过 TPM 减少故障"),
    ],
    fpt: [
      t("Lập trình web với Java", "Web development with Java", "Java 网站开发"),
      t("Thiết kế cơ sở dữ liệu SQL", "SQL database design", "SQL 数据库设计"),
    ],
    vhunter: [
      t("Lên kịch bản hội nghị", "Planned conference agendas", "策划会议流程"),
      t("Điều phối sân khấu gala", "Coordinated gala productions", "协调晚会现场"),
    ],
    "it-club": [
      t("Tổ chức workshop công nghệ", "Ran tech workshops", "举办技术工作坊"),
      t("Hướng dẫn nhóm dự án", "Mentored project teams", "指导项目小组"),
    ],
    "video-learning": [
      t("Quản lý video với Hibernate", "Managed videos with Hibernate", "使用 Hibernate 管理视频"),
      t("Chat trực tiếp qua WebSocket", "Live chat over WebSocket", "WebSocket 实时聊天"),
    ],
    electronics: [
      t("Theo dõi tồn kho từng SKU", "Tracked stock by SKU", "按 SKU 管理库存"),
      t("Tích hợp COD và VNPAY", "Integrated COD and VNPAY", "集成货到付款与 VNPAY"),
    ],
    solutions: [
      t(
        "Phòng thủ dân sự · Điều phối cứu hộ",
        "Civil defence · Rescue coordination",
        "民防系统 · 救援调度",
      ),
      t(
        "Giao Việc Nhanh · Phân công qua LAN",
        "Giao Việc Nhanh · LAN task assignment",
        "Giao Việc Nhanh · 局域网任务分配",
      ),
      t(
        "USB Sentry · Kiểm soát thiết bị USB",
        "USB Sentry · Device control",
        "USB Sentry · 设备管控",
      ),
    ],
    store: [
      t("Tư vấn mua hàng với Gemini", "Shopping advice with Gemini", "Gemini 购物助手"),
      t("Đồng bộ đơn hàng và tồn kho", "Synced orders and stock", "同步订单和库存"),
    ],
    graduation: [t("Phát triển phần mềm", "Software development", "软件开发"), "GPA 3.9/4.0"],
    teaching: [
      t(
        "Thiết kế bài tập từ dự án thật",
        "Designed exercises from real projects",
        "从实际项目设计练习",
      ),
      "GitHub Mastery",
    ],
    future: [
      "MoneyMarcusMoney",
      t("Tự động hóa quy trình nghiệp vụ", "Automate business workflows", "业务流程自动化"),
      t("Xây dựng lớp học trực tuyến", "Build online classrooms", "建设在线课堂"),
      t("Hệ thống Phòng thủ dân sự", "Civil defence platform", "民防系统"),
    ],
  };
}
