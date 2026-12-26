import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "video",
  title: "Marcus Video",
  category: "academic",
  date: "12/2025 – 04/2026",
  stack: [
    "Java",
    "Jakarta Servlet 6",
    "JSP",
    "SQL Server",
    "Hibernate",
    "WebSocket",
    "BCrypt",
    "JUnit",
  ],
  milestone: "video",
  intro: t(
    "Xem, lưu và chia sẻ video trong lúc trò chuyện trực tiếp. Các thao tác tương tác dùng Fetch và WebSocket để người xem không phải tải lại trang.",
    "Video platform with watch history and live chat.",
    "提供观看历史和实时聊天的视频平台。",
  ),
  repository: "https://github.com/MarcusTr98/Marcus-video",
  sampleData: false,
  gallery: [
    t("Trang chủ", "Home", "首页"),
    t("Tìm video", "Video search", "视频搜索"),
    t("Thống kê quản trị", "Admin dashboard", "管理面板"),
    t("Quản lý video", "Video management", "视频管理"),
  ],
  mobileCard: "card.webp",
  mobile: [
    t("Trang chủ", "Home", "首页"),
    t("Đăng nhập", "Login", "登录"),
    t("Đăng ký", "Register", "注册"),
  ],
  challenge: t(
    "Tải lại trang để gửi tin nhắn sẽ ngắt video. Tôi dùng WebSocket cho trò chuyện và Fetch cho các thao tác lưu, chia sẻ.",
    "Reloading the page interrupts playback. I used WebSocket for chat and Fetch for save and share actions.",
    "刷新页面会中断播放。我使用 WebSocket 处理聊天，通过 Fetch 完成收藏和分享。",
  ),
  architecture: [
    t("Website video kết xuất trên máy chủ", "Server-rendered video site", "服务器渲染视频网站"),
    [
      ["Monitor", t("Giao diện", "Interface", "界面"), ["JSP"]],
      [
        "Server",
        t("Máy chủ ứng dụng", "Application server", "应用服务器"),
        ["Jakarta Servlet 6", "Java"],
      ],
      [
        "Database",
        t("Ánh xạ & lưu trữ dữ liệu", "Persistence & mapping", "数据映射与存储"),
        ["Hibernate", "SQL Server"],
      ],
      ["Network", t("Kết nối thời gian thực", "Live connections", "实时连接"), ["WebSocket"]],
      ["ShieldCheck", t("Băm mật khẩu", "Password hashing", "密码哈希"), ["BCrypt"]],
      ["Blocks", t("Kiểm thử", "Testing", "测试"), ["JUnit"]],
    ],
  ],
});
export default project;
