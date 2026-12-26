import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "electronics",
  title: "Marcus Electronics",
  category: "academic",
  date: "01/2026 – 04/2026",
  stack: ["Java 21", "Spring Boot 4", "Vue 3", "SQL Server", "JWT", "Axios", "Chart.js"],
  milestone: "electronics",
  intro: t(
    "Cùng một mẫu máy, mỗi cấu hình có giá và tồn kho riêng. Marcus Electronics theo dõi từng SKU từ lúc khách chọn phiên bản đến khi cửa hàng xử lý đơn COD hoặc VNPAY.",
    "Manage product variants, stock and payments.",
    "管理商品规格、库存与支付。",
  ),
  repository: "https://github.com/MarcusTr98/Marcus-electronics",
  gallery: [
    t("Danh mục sản phẩm", "Product catalog", "商品列表"),
    t("Chi tiết sản phẩm", "Product details", "商品详情"),
    t("Giỏ hàng", "Shopping cart", "购物车"),
    t("Trang chủ", "Home", "首页"),
  ],
  mobileCard: "card.webp",
  mobile: [
    t("Danh mục", "Catalog", "目录"),
    t("Cấu hình", "Options", "配置"),
    t("Giỏ hàng", "Cart", "购物车"),
  ],
  challenge: t(
    "Một mẫu máy có nhiều cấu hình. Tôi tách giá và tồn kho theo SKU để đơn hàng luôn gắn với đúng phiên bản khách chọn.",
    "One model can have several configurations. Per-SKU pricing and inventory tie each order to the variant the buyer chose.",
    "同一型号有多种配置。我按 SKU 管理价格与库存，确保订单对应买家选择的版本。",
  ),
  architecture: [
    t("Cửa hàng web & quản trị", "Web store & administration", "网店与管理"),
    [
      [
        "Monitor",
        t("Giao diện & biểu đồ", "Interface & charts", "界面与图表"),
        ["Vue 3", "Chart.js"],
      ],
      [
        "Network",
        t("Kết nối API & xác thực", "API client & authentication", "接口与认证"),
        ["Axios", "JWT"],
      ],
      [
        "Server",
        t("Máy chủ ứng dụng", "Application server", "应用服务器"),
        ["Spring Boot 4", "Java 21"],
      ],
      ["Database", t("Lưu trữ dữ liệu", "Data storage", "数据存储"), ["SQL Server"]],
    ],
  ],
});
export default project;
