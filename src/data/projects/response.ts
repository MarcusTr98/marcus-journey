import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "response",
  title: t("Hệ thống Phòng thủ dân sự", "Civil defence system", "民防系统"),
  url: "https://ptds-hongbang.onrender.com",
  date: "12/2026",
  category: "commercial",
  stack: [
    "Vue 3",
    "Node.js 24",
    "PostgreSQL",
    "Leaflet",
    "SSE",
    "Vite",
    "Web Push",
    "Zod",
    "JavaScript",
    "IndexedDB",
    "Service Worker",
    "DOCX Editor",
  ],
  intro: t(
    "Người dân báo tình trạng trên điện thoại. Ban chỉ huy xác minh tin, điều phối cứu hộ, phát lệnh và theo dõi kết quả từng tổ trên cùng một hệ thống.",
    "Residents report their status by phone. Coordinators verify requests, dispatch rescue teams, issue orders and track each team’s response.",
    "居民用手机上报情况。指挥部核实求助、调度救援、发布指令并跟踪各组反馈。",
  ),
  gallery: [
    t("Tổng quan đội trực", "Duty dashboard", "值班总览"),
    t("Cổng thông tin người dân", "Citizen portal", "居民门户"),
    t("Bản đồ dự phòng khi mất mạng", "Offline fallback map", "离线备用地图"),
    t("Báo an toàn hoặc cần hỗ trợ", "Report safety or request help", "报平安或求助"),
    t("Soạn lệnh theo tổ", "Orders by team", "分组下达指令"),
    t("Báo cáo theo sự kiện", "Incident reports", "事件报告"),
  ],
  steps: [
    t(
      "Khi nhiều nơi báo tin cùng lúc, con số tổng chưa cho biết ai vẫn chờ hỗ trợ. Tôi tách màn hình người dân, cán bộ tổ và ban chỉ huy để mỗi người thấy phần việc mình cần xử lý.",
      "Totals alone cannot identify who is still waiting for help. I designed separate views for residents, field staff and coordinators so each can see the next action.",
      "多地同时上报时，仅看总数无法判断谁还在等待救援。我为居民、基层人员和指挥部设计了不同的操作界面。",
    ),
    t(
      "Người dân gửi số người và vị trí hoặc mốc gần nhất rồi dùng mã tra cứu để xem tiến độ. Đội trực xác minh, phân công và ghi kết quả. Với lệnh điều hành, một người khác phải duyệt trước khi phát. Từng tổ xác nhận đã nhận và báo cáo hoàn thành.",
      "Residents send a headcount and a location or landmark, then track progress by code. Dispatchers verify, assign and record outcomes. A second person approves operational orders before issue. Each team acknowledges and reports completion.",
      "居民提交人数及位置或地标，凭查询码查看进度。值班人员核实、分配并记录结果。调度指令由另一人审批后发布，各组签收并反馈完成情况。",
    ),
    t(
      "Bản đồ có nền đường phố, ảnh vệ tinh và lớp đường dự phòng. Cán bộ tra cứu điểm sơ tán, kiểm kê tủ cứu hộ, lọc báo cáo theo sự kiện và tổ, rồi chỉnh sửa bản sao Word ngay trong trình duyệt.",
      "The map offers street, satellite and fallback road layers. Staff locate shelters, reconcile rescue supplies, filter reports by incident and team and edit a Word copy in the browser.",
      "地图支持街道、卫星和备用道路图层。工作人员可查找疏散点、盘点救援柜，按事件与小组筛选报告并在浏览器中编辑 Word 副本。",
    ),
  ],
  challenge: t(
    "Tin lưu trên điện thoại khi mất mạng vẫn ở trạng thái chờ gửi. Tôi dùng IndexedDB để giữ tin và mã đối chiếu, cho phép gửi lại khi có mạng. Màn hình điều hành nhận cập nhật qua SSE mà vẫn giữ vị trí bản đồ đang xem.",
    "Offline reports stay pending until the server acknowledges them. IndexedDB keeps the report and its reference for retry. SSE refreshes the dispatch view without resetting the map position.",
    "离线时报告保持待发送状态，IndexedDB 保存内容与编号供重试。服务器确认后才算送达。SSE 更新调度界面并保留地图位置。",
  ),
  cardImage: "card.webp",
  badge: t("Web · Bản trình diễn", "Web · Demo", "Web · 演示版"),
  workflow: "response",
  socialImage: "social.webp",
  mobileCard: "card.webp",
  mobile: [
    t("Cổng thông tin", "Citizen portal", "居民门户"),
    t("Báo tình trạng", "Report status", "上报状态"),
    t("Bản đồ chung", "Public map", "公共地图"),
  ],
  architecture: [
    t("Điều hành và tiếp nhận tin", "Dispatch and intake", "调度与接报"),
    [
      [
        "Monitor",
        t("Bản đồ & giao diện web", "Map & web interface", "地图与网页"),
        ["Vue 3", "Leaflet", "JavaScript", "Vite", "DOCX Editor"],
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
      [
        "Blocks",
        t("Tin chờ gửi trên máy", "Local outbox", "本地待发队列"),
        ["IndexedDB", "Service Worker"],
      ],
    ],
  ],
});
export default project;
