import type { ProjectDefinition } from "./types";

const project: ProjectDefinition = (t) => ({
  id: "money",
  title: "MoneyMarcusMoney",
  category: "community",
  date: "12/2026",
  stack: [
    "Nuxt",
    "Vue 3",
    "TypeScript",
    "PostgreSQL",
    "Tesseract.js",
    "VietQR",
    "Web Locks",
    "IndexedDB",
    "Service Worker",
  ],
  url: "https://marcustr98.github.io/MoneyMarcusMoney/",
  action: "visit",
  embed: true,
  cardImage: "card.webp",
  badge: t("Web · Miễn phí", "Web · Free", "网页 · 免费"),
  role: "Full-stack Developer",
  intro: t(
    "Chia hóa đơn theo món, quản lý quỹ chuyến đi và theo dõi chi tiêu cá nhân. Dùng miễn phí bằng tiếng Việt hoặc tiếng Anh, không cần đăng ký.",
    "Split bills by item, manage a trip fund and track personal spending. Free in Vietnamese and English, with no sign-up required.",
    "按菜品分账、管理旅行公款并跟踪个人开支。支持越南语和英语，免费且无需注册。",
  ),
  gallery: [
    t("Chia nhanh", "Quick split", "快速分账"),
    t("Sổ nhóm trên máy", "Local group ledger", "本地小组账本"),
    t("Nhóm chung", "Shared groups", "共享小组"),
    t("Ví cá nhân", "Personal wallet", "个人钱包"),
  ],
  steps: [
    t(
      "Một bữa ăn chỉ cần chia tiền một lần. Một chuyến đi lại có nhiều người ứng trước, có khoản chi từ quỹ chung và có món chỉ vài người dùng. Tôi tách Chia nhanh khỏi Sổ nhóm để người dùng chọn cách ghi phù hợp.",
      "Dinner may need one split. A trip can involve several payers, a shared fund and costs that only some people share. I separated Quick split from the group ledger to support both cases.",
      "聚餐只需分账一次，旅行则涉及多人垫付、公共资金及部分成员的消费。因此我将快速分账和小组账本分开。",
    ),
    t(
      "Ứng dụng nhận dạng hóa đơn trên máy và phân bổ cả phần tiền lẻ để tổng các phần khớp hóa đơn. Sổ nhóm lưu trên một trình duyệt. Với Nhóm chung, người dùng mời nhau bằng liên kết, phân quyền và xác nhận khoản đã nhận. VietQR giúp điền thông tin chuyển khoản.",
      "On-device OCR reads receipts. The split distributes rounding remainders so every share adds up. A local ledger stays in one browser. Shared groups support invite links, roles and receipt confirmation. VietQR fills transfer details.",
      "本机识别小票并分配舍入余数，确保各份相加与账单一致。本地账本保存在一个浏览器中，共享小组支持邀请链接、角色分配和收款确认。VietQR 可填写转账信息。",
    ),
    t(
      "Ví cá nhân theo dõi thu chi, khoản vay, ngân sách và mục tiêu tiết kiệm. Người dùng có thể ghim ứng dụng lên điện thoại và mở lại khi ngoại tuyến. Nhóm chung cần kết nối để đồng bộ.",
      "The wallet tracks income, expenses, loans, budgets and savings goals. Install the app on a phone to reopen it offline. Shared groups need a connection to sync.",
      "个人钱包记录收支、借贷、预算和储蓄目标。添加至手机主屏幕后可离线打开，共享小组同步需要网络。",
    ),
  ],
  challenge: t(
    "Ở nhánh thử nghiệm ver2, tôi kiểm tra phiên bản sổ trước khi ghi để hai tab không ghi đè thay đổi của nhau. Bản này hỗ trợ sao lưu nhiều sổ cùng lúc và nhập lại sổ từ ver1.",
    "In the ver2 development branch, I check ledger revisions before saving so two tabs cannot silently overwrite each other. This version supports multi-ledger backups and imports from ver1.",
    "在 ver2 测试分支中，我在保存前核对账本版本，避免两个标签页互相覆盖。该版本支持多账本备份及导入 ver1 账本。",
  ),
  mobileCard: "card.webp",
  mobile: [
    t("Chia nhanh", "Quick split", "快速分账"),
    t("Sổ nhóm trên máy", "Local group ledger", "本地小组账本"),
    t("Nhóm chung", "Shared groups", "共享小组"),
    t("Ví cá nhân", "Personal wallet", "个人钱包"),
  ],
  architecture: [
    t("Dữ liệu cá nhân và nhóm chung", "Personal and shared data", "个人与共享数据"),
    [
      ["Monitor", t("Giao diện", "Interface", "界面"), ["Nuxt", "Vue 3", "TypeScript"]],
      [
        "Blocks",
        t("Hóa đơn và chuyển khoản", "Receipts and transfers", "小票与转账"),
        ["Tesseract.js", "VietQR"],
      ],
      [
        "ShieldCheck",
        t("Điều phối ghi trên máy", "Local write coordination", "本地写入协调"),
        ["Web Locks", "IndexedDB"],
      ],
      ["Network", t("Mở lại ngoại tuyến", "Offline access", "离线访问"), ["Service Worker"]],
      ["Database", t("Nhóm chung", "Shared groups", "共享小组"), ["PostgreSQL"]],
    ],
  ],
});
export default project;
