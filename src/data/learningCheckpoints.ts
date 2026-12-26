import type { Language, Milestone } from "@/types";
export const IT_CLUB_MILESTONE: Record<Language, Milestone> = {
  vi: {
    id: "it-club",
    shortTitle: "MỐC LÃNH ĐẠO CỘNG ĐỒNG",
    title: "Chủ nhiệm CLB IT · Cộng đồng Công nghệ",
    period: "2024 — 09/2026",
    role: "ĐIỀU HÀNH CLB · TỔ CHỨC SỰ KIỆN · ĐÀO TẠO AI",
    summary:
      "Dẫn dắt hoạt động CLB IT, xây dựng kế hoạch và điều phối workshop, sự kiện cùng các dự án thực hành. Đồng thời hỗ trợ cộng đồng tiếp cận AI an toàn, hiệu quả và huấn luyện giáo viên ứng dụng AI có kiểm soát vào giáo án, bài tập và học liệu.",
    highlights: [
      "Điều hành CLB, phân công đội ngũ và duy trì chương trình hoạt động",
      "Tổ chức workshop, sự kiện công nghệ và mentoring dự án thực tế",
      "Hỗ trợ cộng đồng tiếp cận, sử dụng AI an toàn và hiệu quả",
      "Training giáo viên ứng dụng AI vào giảng dạy và thiết kế học liệu",
    ],
    accent: "#005eb8",
    upgrade: "Lãnh đạo cộng đồng · Tổ chức sự kiện · AI Enablement · Teacher Training",
  },
  en: {
    id: "it-club",
    shortTitle: "COMMUNITY LEADERSHIP CHECKPOINT",
    title: "IT Club Chairman · Technology Community",
    period: "2024 — 09/2026",
    role: "CLUB OPERATIONS · EVENTS · AI TRAINING",
    summary:
      "Led IT Club operations, planned and coordinated workshops, events and hands-on projects. Also supported responsible AI adoption in the community and trained teachers to use AI with human oversight for lesson plans, assignments and learning materials.",
    highlights: [
      "Led the club team, delegated responsibilities and maintained its activity program",
      "Organized technology workshops and events while mentoring practical projects",
      "Helped the community adopt AI safely and effectively",
      "Trained teachers to apply AI in instruction and learning-content design",
    ],
    accent: "#005eb8",
    upgrade: "Community Leadership · Event Operations · AI Enablement · Teacher Training",
  },
  zh: {
    id: "it-club",
    shortTitle: "社区领导力节点",
    title: "IT俱乐部负责人 · 科技社区",
    period: "2024 — 09/2026",
    role: "俱乐部运营 · 活动组织 · AI培训",
    summary:
      "负责IT俱乐部运营，策划并统筹技术工作坊、社群活动和实践项目；同时推动社区安全、高效地使用AI，并培训教师在人类监督下将AI应用于教案、作业与学习材料设计。",
    highlights: [
      "统筹俱乐部团队、任务分工与持续活动计划",
      "组织技术工作坊与活动，并指导实践项目",
      "帮助社区安全、有效地使用AI工具",
      "培训教师将AI应用于教学与学习材料设计",
    ],
    accent: "#005eb8",
    upgrade: "社区领导力 · 活动运营 · AI赋能 · 教师培训",
  },
};
export const MARCUS_VIDEO_MILESTONE: Record<Language, Milestone> = {
  vi: {
    id: "video-learning",
    shortTitle: "MỐC DỰ ÁN CÁ NHÂN",
    title: "Dự án website Marcus Video",
    period: "12/2025 — 04/2026",
    role: "LẬP TRÌNH VIÊN JAVA FULL-STACK",
    summary:
      "Tự thiết kế và phát triển nền tảng video Java Web theo kiến trúc phân lớp DAO–service–controller, bao phủ khám phá nội dung, tương tác người dùng, quản trị vận hành và giao tiếp thời gian thực.",
    highlights: [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket chat, yêu thích, lịch sử xem và chia sẻ nội dung",
      "BCrypt, bộ lọc xác thực và khôi phục mật khẩu qua email",
      "Dashboard quản trị JSP/JSTL, biểu đồ và quản lý nội dung",
    ],
    accent: "#f46300",
    upgrade: "Java Web · Hibernate · WebSocket · Bảo mật ứng dụng",
  },
  en: {
    id: "video-learning",
    shortTitle: "PERSONAL PROJECT CHECKPOINT",
    title: "Marcus Video Website Project",
    period: "12/2025 — 04/2026",
    role: "FULL-STACK JAVA DEVELOPER",
    summary:
      "Independently designed and built a Java Web video platform with a layered DAO–service–controller architecture spanning content discovery, user interaction, operations administration and real-time communication.",
    highlights: [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket chat, favorites, watch history and content sharing",
      "BCrypt authentication filters and email password recovery",
      "JSP/JSTL administration dashboard, charts and content management",
    ],
    accent: "#f46300",
    upgrade: "Java Web · Hibernate · WebSocket · Application Security",
  },
  zh: {
    id: "video-learning",
    shortTitle: "个人项目节点",
    title: "Marcus Video网站项目",
    period: "12/2025 — 04/2026",
    role: "JAVA全栈开发者",
    summary:
      "独立设计并开发采用DAO–service–controller分层架构的Java Web视频平台，涵盖内容发现、用户互动、运营管理与实时通信。",
    highlights: [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket聊天、收藏、观看历史与内容分享",
      "BCrypt身份验证过滤器与邮件密码恢复",
      "JSP/JSTL管理仪表板、图表与内容管理",
    ],
    accent: "#f46300",
    upgrade: "Java Web · Hibernate · WebSocket · 应用安全",
  },
};
