import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "response",
  title: t("Hệ thống Phòng thủ dân sự", "Civil defence system", "民防系统"),
  url: "https://ptds-hongbang.onrender.com",
  date: "12/2026",
  category: "commercial",
  stack: ["JavaScript", "Node.js 24", "PostgreSQL", "Leaflet", "SSE", "Vite", "Web Push", "Zod"],
  intro: t(
    "Bản đồ số để đội điều phối theo dõi yêu cầu hỗ trợ, phân công cứu hộ và tìm điểm sơ tán khi xảy ra thiên tai.",
    "A map for coordinating rescue requests, assigning teams and finding evacuation sites during disasters.",
    "帮助调度员在灾害期间跟踪求助信息、分配救援任务并查找疏散点。",
  ),
  steps: [
    t(
      "Bản trình diễn dùng dữ liệu thử. Khi nhiều khu dân cư cùng báo tin, ban chỉ huy cần biết nơi nào còn người chờ hỗ trợ, đội nào đã nhận nhiệm vụ và điểm sơ tán nào còn khả năng tiếp nhận.",
      "The demo uses test data. Coordinators need to distinguish pending requests from assigned cases across multiple neighborhoods.",
      "演示版使用测试数据。调度员需要区分不同片区的待处理请求与已分配任务。",
    ),
    t(
      "Người dân gửi yêu cầu, tổ phụ trách tiếp nhận và cập nhật tiến độ. Người điều phối theo dõi các cụm yêu cầu trên bản đồ Leaflet để phân biệt khu vực đang xử lý với nơi còn chờ hỗ trợ.",
      "Connect intake, assignment and status updates on a shared map.",
      "在同一地图上整合信息接收、任务分配和状态更新。",
    ),
    t(
      "SSE chuyển cập nhật từ máy chủ tới màn hình điều hành mà không cần tải lại trang.",
      "SSE delivers updates to the dashboard without a page refresh.",
      "SSE 将更新推送至看板，无需刷新页面。",
    ),
  ],
  cardImage: "card.webp",
  badge: t("Web · Bản trình diễn", "Web · Demo", "Web · 演示版"),
  workflow: "response",
  socialImage: "social.webp",
  gallery: [
    t("Bản đồ chung", "Public map", "公共地图"),
    t("Cổng thông tin", "Citizen portal", "居民门户"),
    t("Báo tình trạng", "Status report", "状态上报"),
    t("Điểm sơ tán", "Evacuation sites", "疏散点"),
  ],
  mobileCard: "card.webp",
  mobile: [
    t("Cổng thông tin", "Citizen portal", "居民门户"),
    t("Báo tình trạng", "Report status", "上报状态"),
    t("Điểm sơ tán", "Evacuation sites", "疏散点"),
  ],
  challenge: t(
    "Khi nhiều khu vực cùng gửi tin, đội trực cần phân biệt yêu cầu mới với ca đã có người tiếp nhận. Tôi dùng SSE để cập nhật trạng thái ngay trên bản đồ mà không làm người điều phối mất vị trí đang xem.",
    "Dispatchers need to tell new requests from assigned cases without losing their place on the map. SSE pushes status changes into the current view.",
    "多地同时上报时，调度员需要区分新请求和已接单任务。我通过 SSE 更新地图状态，无需刷新页面或重新定位。",
  ),
  architecture: [
    t("Bản đồ web cập nhật theo thời gian thực", "Real-time web mapping", "实时地图系统"),
    [
      [
        "Monitor",
        t("Bản đồ & giao diện web", "Map & web interface", "地图与网页"),
        ["Leaflet", "JavaScript", "Vite"],
      ],
      [
        "Server",
        t("API & kiểm tra dữ liệu", "API & validation", "接口与校验"),
        ["Node.js 24", "Zod"],
      ],
      ["Database", t("Lưu trữ dữ liệu", "Data storage", "数据存储"), ["PostgreSQL"]],
      [
        "Network",
        t("Cập nhật & thông báo", "Updates & notifications", "更新与通知"),
        ["SSE", "Web Push"],
      ],
    ],
  ],
});
export default project;
