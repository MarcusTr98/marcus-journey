import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "store",
  title: "Marcus Store",
  category: "graduation",
  date: "05/2026 – 09/2026",
  stack: [
    "Java 21",
    "Spring Boot",
    "Vue 3",
    "SQL Server",
    "Pinia",
    "WebSocket",
    "Gemini",
    "Spring Security",
    "JWT",
    "Cloudinary",
    "Leaflet",
  ],
  milestone: "store",
  intro: t(
    "Dự án tốt nghiệp tiêu biểu tại FPT Polytechnic Hải Phòng. Nền tảng thương mại điện tử đa ngành cho phép chủ cửa hàng tự thiết lập danh mục và sản phẩm.",
    "Featured graduation project at FPT Polytechnic Hai Phong. A multi-category e-commerce platform where merchants configure their own catalogs and products.",
    "FPT Polytechnic 海防校区优秀毕业设计。面向多个行业的电商平台，商家可自行配置分类和商品。",
  ),
  description: t(
    "Marcus Store được xây dựng với mục tiêu giúp chủ cửa hàng tự mở bán bằng cách thiết lập danh mục và nhập dữ liệu sản phẩm, không cần sửa mã nguồn. Đồ điện tử là ngành hàng nhóm chọn để trình diễn khi bảo vệ dự án tại FPT Polytechnic Hải Phòng.",
    "Marcus Store aims to let merchants launch a store in any retail sector by configuring categories and adding products without changing code. Our team used electronics for the graduation presentation at FPT Polytechnic Hai Phong.",
    "Marcus Store 旨在让不同行业的商家只需设置分类、录入商品即可开店，无需修改代码。团队在 FPT Polytechnic 海防校区毕业答辩时以电子产品为例进行了演示。",
  ),
  features: [
    {
      name: t(
        "Marcus AI · Tư vấn bán hàng",
        "Marcus AI · Shopping assistant",
        "Marcus AI · 智能导购",
      ),
      text: t(
        "Khách có thể nói rõ nhu cầu và ngân sách ngay trong khung chat. Marcus AI đối chiếu với danh mục của cửa hàng, gợi ý sản phẩm phù hợp và giải thích vì sao nên chọn từng phương án.",
        "Shoppers describe their needs and budget in chat. Marcus AI recommends products from the store’s catalog and explains how each option fits.",
        "顾客在聊天中说明需求和预算，Marcus AI 根据店铺商品目录推荐合适的产品，并解释每个选项的推荐理由。",
      ),
    },
    {
      name: "AI Business Analytics",
      text: t(
        "Chủ cửa hàng chọn kỳ báo cáo để xem doanh thu, đơn hàng và xu hướng từng sản phẩm. AI chỉ ra những thay đổi đáng chú ý, dẫn số liệu và đề xuất việc cần làm, như kiểm tra tồn kho khi một mặt hàng bán nhanh hơn dự kiến.",
        "Store owners select a reporting period to review sales, orders and product trends. AI highlights changes, cites the figures behind them and suggests actions such as checking stock when sales accelerate.",
        "店主可选择报告周期，查看营收、订单和商品趋势。AI 标出关键变化，列出数据依据并提出行动建议，例如在销量加速时核查库存。",
      ),
    },
  ],
  repository: "https://github.com/MarcusTr98/DATN-MarcusStore",
  role: "Team Lead & Full-Stack Developer",
  gallery: [
    t("Trang chủ", "Home", "首页"),
    t("Tư vấn sản phẩm với Marcus AI", "Marcus AI shopping assistant", "Marcus AI 智能导购"),
    t("Tổng quan quản trị", "Admin dashboard", "管理面板"),
    t("AI Business Analytics", "AI Business Analytics", "AI 经营分析"),
    t("Tìm kiếm và bộ lọc", "Search and filters", "搜索与筛选"),
    t("Chi tiết sản phẩm", "Product details", "商品详情"),
    t("Tạo tài khoản", "Registration", "注册"),
  ],
  mobileCard: "card.webp",
  mobile: [
    "Marcus AI",
    t("Chốt đơn", "Checkout", "结算"),
    t("Bản đồ cửa hàng", "Store map", "门店地图"),
    t("Tìm kiếm", "Search", "搜索"),
  ],
  challenge: t(
    "Năm thành viên cùng phát triển nhiều phần của quy trình mua hàng. Tôi kiểm tra các thay đổi của từng thành viên, tích hợp và duyệt chức năng theo luồng từ đặt hàng đến bảo hành.",
    "With five contributors, the challenge was keeping the purchase flow consistent. I reviewed changes and verified the integrated flow from ordering to warranty.",
    "五名成员同时开发不同模块。我审查代码、集成模块，并按从下单到保修的完整流程验收功能。",
  ),
  architecture: [
    t("Nền tảng thương mại điện tử", "Commerce platform", "电商平台"),
    [
      [
        "Monitor",
        t("Giao diện & trạng thái", "Interface & state", "界面与状态"),
        ["Vue 3", "Pinia"],
      ],
      [
        "ShieldCheck",
        t("Xác thực & phân quyền", "Identity & access", "身份与权限"),
        ["Spring Security", "JWT"],
      ],
      [
        "Server",
        t("Máy chủ ứng dụng", "Application server", "应用服务器"),
        ["Spring Boot", "Java 21"],
      ],
      ["Database", t("Lưu trữ dữ liệu", "Data storage", "数据存储"), ["SQL Server"]],
      ["Network", t("Kết nối thời gian thực", "Live connections", "实时连接"), ["WebSocket"]],
      [
        "Blocks",
        t("AI, hình ảnh & bản đồ", "AI, media & maps", "AI、媒体与地图"),
        ["Gemini", "Cloudinary", "Leaflet"],
      ],
    ],
  ],
});
export default project;
