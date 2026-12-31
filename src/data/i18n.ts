import type { Language, Milestone } from "@/types";
import { portfolio } from "./portfolio";
import { milestones, milestoneCatalog } from "./milestones";
export { copy } from "./copy";
type L = [string, string, string[]];
const vi: L[] = [
  [
    "Quản lý & Điều phối Sản xuất – Chất lượng",
    "Điều phối sản xuất và chất lượng tại nhà máy, trong ca có quy mô khoảng 400 nhân sự, bao gồm hoạt động Laser Cutting CNC và đội ngũ sản xuất.",
    [
      "Chuẩn hóa thao tác, Check Sheet, Pareto và Q-Point → Zero Defect",
      "Điều hành QCC/Kaizen, phân tích 5W1H–5 Why → giảm khoảng 30% lãng phí vận hành",
      "Triển khai TPM, 5S và Safety Dojo → giảm 50% sự cố thiết bị, thời gian đào tạo hội nhập giảm tương đương 53.3%, từ 15 xuống 7 ngày",
      "Quản lý hồ sơ, phân tích dữ liệu và số hóa quy trình báo cáo",
    ],
  ],
  [
    "Phát triển Phần mềm · GPA 3.9/4.0",
    "Chuyển từ vận hành nhà máy sang phát triển phần mềm qua đào tạo chính quy, dự án thực tế và tự học liên tục.",
    [
      "Chuyển hướng từ sản xuất sang phát triển phần mềm",
      "Xây nền tảng có hệ thống với Java, cơ sở dữ liệu và công nghệ web",
      "Kết hợp Java, web và tư duy Kaizen trong các dự án thực hành",
      "Tốt nghiệp GPA 3.9/4.0 · Ong vàng SP26 — Top 1 Hải Phòng · Chủ nhiệm CLB IT",
    ],
  ],
  [
    "Chuyên viên Tổ chức & Quản lý Sự kiện",
    "Tổ chức sự kiện doanh nghiệp tại VHunter Event.",
    [
      "Khảo sát và đo mặt bằng",
      "Thiết kế layout",
      "Xây dựng proposal và báo giá",
      "Phối hợp vận hành hiện trường",
    ],
  ],
  [
    "Lập trình viên Java Full-stack",
    "Thiết kế và phát triển nền tảng video Java Web theo kiến trúc phân lớp DAO–service–controller, bao phủ khám phá nội dung, tương tác người dùng, quản trị vận hành và giao tiếp thời gian thực.",
    [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket chat · yêu thích · lịch sử xem · chia sẻ",
      "BCrypt, bộ lọc xác thực và email khôi phục mật khẩu",
      "Dashboard JSP/JSTL, biểu đồ và quản trị nội dung",
    ],
  ],
  [
    "Giải pháp số hoá, bảo mật máy tính nội bộ và cá nhân",
    "Triển khai hai sản phẩm thực tế: hệ thống quản lý công việc trên mạng LAN và ứng dụng Windows giám sát thiết bị ngoại vi, hỗ trợ phản ứng với sự kiện bảo mật.",
    [
      "Quản lý công việc: giao và thu hồi nhiệm vụ, xác nhận tiếp nhận, cập nhật tiến độ và báo cáo hoàn thành",
      "USB Guardian: phát hiện USB và thiết bị di động, cảnh báo và thực hiện biện pháp bảo vệ máy tính",
      "Java Spring Boot · Thymeleaf · SQLite cho hệ thống quản lý công việc",
      "Java Swing · Windows API · PowerShell · WMI cho ứng dụng bảo mật Windows",
      "Hai sản phẩm được nghiệm thu và triển khai phục vụ sử dụng nội bộ",
    ],
  ],
  [
    "Lập trình viên Sản phẩm Full-stack",
    "Thiết kế hệ thống thương mại điện tử full-stack với luồng nghiệp vụ xuyên suốt từ catalog, tồn kho SKU và checkout đến vận hành đơn hàng, báo cáo quản trị và thanh toán COD/VNPAY.",
    [
      "Java 21 · Spring Boot 4.0.1 · SQL Server",
      "Vue 3.5 · Vite 7 · Axios · Chart.js",
      "JWT/Spring Security · luồng khách hàng và quản trị",
      "SKU/options, tồn kho, lịch sử giá, COD và VNPAY",
    ],
  ],
  [
    "Chủ nhiệm CLB IT · Mentor · Người xây dựng",
    "Điều hành CLB, tổ chức workshop kỹ thuật, cố vấn dự án thực hành và xây dựng công cụ học tập như SQL Quiz.",
    [
      "Điều phối hoạt động CLB IT",
      "Xây dựng SQL Quiz bằng Vue 3",
      "Hướng dẫn dự án lập trình thực tế",
      "Chia sẻ lộ trình học tập có cấu trúc",
    ],
  ],
  [
    "Trưởng nhóm · Kiến trúc sư Giải pháp",
    "Tôi dẫn dắt nhóm 5 thành viên, chọn giải pháp và thực hiện phần lớn dự án. Tôi review mã nguồn, tích hợp các phần việc và duyệt chức năng trước khi bàn giao.",
    [
      "Hướng tới cửa hàng đa ngành, cho phép chủ shop tự thiết lập danh mục và dữ liệu sản phẩm trên SQL Server",
      "Gemini tư vấn bám catalog, phản hồi streaming và AI phân tích kinh doanh",
      "Storefront/CMS quản trị động, hỗ trợ thời gian thực và trải nghiệm cấu hình được",
      "Checkout an toàn giao dịch, VNPAY, tự động hóa GHN, hoàn tiền và bảo hành",
    ],
  ],
  [
    "Giảng viên · Nhà giáo dục ứng dụng AI · Lập trình viên",
    "Giảng dạy lập trình và kỹ năng số, đồng thời phát triển phần mềm, website và ứng dụng AI có kiểm soát trong thiết kế học liệu.",
    [
      "lập trình và năng lực số",
      "Microsoft Office & Google Workspace",
      "Thiết kế bài giảng và cá nhân hóa bằng AI",
      "Phát triển phần mềm/website freelance",
    ],
  ],
  [
    "Sản xuất × Chất lượng × Phần mềm × AI",
    "Kết hợp kinh nghiệm hiện trường, Kaizen, dữ liệu chất lượng và tự động hóa để nâng cao hiệu suất. Ứng dụng AI có trách nhiệm, lấy con người làm trung tâm.",
    [
      "Số hóa sản xuất và chất lượng",
      "Kaizen dựa trên dữ liệu & tự động hóa",
      "AI có trách nhiệm cho vận hành/đào tạo",
      "Ứng dụng công nghệ lấy con người làm trung tâm",
    ],
  ],
  [
    "Tốt nghiệp Phát triển Phần mềm · GPA 3.9/4.0",
    "Hoàn thành chương trình Phát triển Phần mềm sau ba năm chuyển hướng từ sản xuất, với thành tích học tập, vai trò lãnh đạo và các sản phẩm thực tế.",
    [
      "GPA 3.9/4.0",
      "Ong vàng SP26 — Top 1 FPT Polytechnic Hải Phòng",
      "Sinh viên xuất sắc các kỳ",
      "Chủ nhiệm CLB IT · Gemini Certified Educator",
    ],
  ],
];
const zh: L[] = [
  [
    "生产与质量管理协调",
    "协调工厂生产与质量工作，每班约400人，涵盖Laser Cutting CNC工序及生产团队。",
    [
      "标准作业 · 检查表 · 帕累托 · Q-Point → Zero Defect",
      "QCC · 改善 · 5W1H/5Why → 运营浪费降低约30%",
      "TPM → 设备故障减少50% · Safety Dojo/5S → 入职培训时间从15天缩短至7天，约减少53.3%",
      "数据分析、报表数字化与档案管理",
    ],
  ],
  [
    "软件开发 · GPA 3.9/4.0",
    "从工厂运营走向数字产品开发的三年转型，将系统学习、校内项目、个人研发、真实部署、领导力与持续自学融为一体。",
    [
      "从制造业转向软件开发",
      "系统学习Java、数据库与Web工程基础",
      "将Java、Web与改善思维用于实践项目",
      "GPA 3.9/4.0毕业 · SP26 Golden Bee海防校区第一名 · IT俱乐部主席",
    ],
  ],
  [
    "活动组织与管理专员",
    "在 VHunter Event 策划企业活动。",
    ["场地测量", "布局设计", "方案和报价", "现场协调"],
  ],
  [
    "Java全栈开发者",
    "使用Jakarta Servlet/JSP构建分层视频平台，涵盖内容发现、用户互动、后台管理与实时通信。",
    [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket聊天 · 收藏 · 观看历史 · 分享",
      "BCrypt、认证过滤器与密码恢复邮件",
      "JSP/JSTL后台、图表与内容管理",
    ],
  ],
  [
    "数字化解决方案 · 内部与个人计算机安全",
    "交付两项实际产品：局域网任务管理系统，以及用于监控外接设备并响应安全事件的Windows应用。",
    [
      "任务系统：发布与撤回任务、接收确认、进度更新和完成报告",
      "USB Guardian：检测USB及移动设备、发出提醒并执行电脑保护措施",
      "任务系统使用Java Spring Boot、Thymeleaf和SQLite",
      "Windows安全应用使用Java Swing、Windows API、PowerShell和WMI",
      "两项产品均通过验收并投入内部使用",
    ],
  ],
  [
    "全栈产品开发者",
    "开发覆盖商品目录、SKU库存、客户结账、订单运营、报表以及COD/VNPAY支付的全栈电子商务系统。",
    [
      "Java 21 · Spring Boot 4.0.1 · SQL Server",
      "Vue 3.5 · Vite 7 · Axios · Chart.js",
      "JWT/Spring Security · 客户端与管理端流程",
      "SKU/options、库存、价格历史、COD与VNPAY",
    ],
  ],
  [
    "IT俱乐部主席 · 导师 · 创作者",
    "通过俱乐部领导、技术工作坊、实践项目和SQL Quiz等互动工具，将个人学习转化为社区能力。",
    ["组织IT俱乐部活动", "使用Vue 3开发SQL Quiz", "指导实践编程项目", "分享结构化学习路径"],
  ],
  [
    "团队负责人 · 解决方案架构师",
    "我带领五人团队，负责技术选型和大部分开发工作，审查代码、集成模块并验收功能。",
    [
      "目标是让不同行业的商家自行配置商品分类与数据，数据库采用 SQL Server",
      "基于商品目录的Gemini顾问、流式响应与AI商业分析",
      "动态商城与管理CMS、实时支持及可配置体验",
      "交易安全结账、VNPAY、GHN自动化、退款与保修流程",
    ],
  ],
  [
    "讲师 · AI赋能教育者 · 开发者",
    "教授编程和办公技术，同时为客户开发软件与网站；将生成式AI作为受控协作工具用于课程研究、教案设计、练习生成、分层教学和个性化反馈。",
    [
      "编程与数字素养",
      "Microsoft Office与Google Workspace",
      "AI辅助课程设计和个性化",
      "自由职业软件与网站交付",
    ],
  ],
  [
    "生产 × 质量 × 软件 × AI",
    "长期目标是把生产现场知识、改善、质量数据、软件自动化与负责任的AI融合为提升运营并赋能人员的系统。",
    ["生产与质量流程数字化", "数据驱动改善与自动化", "运营/培训中的负责任AI", "以人为本的技术应用"],
  ],
  [
    "软件开发毕业生 · GPA 3.9/4.0",
    "完成从制造运营到软件工程的三年转型，将优异学业、领导力、真实产品交付与审慎的AI辅助学习融为一体。",
    [
      "GPA 3.9/4.0",
      "SP26 Golden Bee — 海防FPT Polytechnic第一名",
      "多个学期获评优秀学生",
      "IT俱乐部主席 · Gemini认证教育者",
    ],
  ],
];
const upgrades = {
  vi: [
    "Standard Work · QCC · Pareto · Q-Point · TPM · Safety Dojo",
    "Học lập trình phần mềm, website",
    "Lãnh đạo · Đàm phán · Vận hành sự kiện",
    "Java Web · Hibernate · WebSocket · Bảo mật ứng dụng",
    "Khảo sát khách hàng · Kiến trúc giải pháp · Triển khai LAN · Bảo mật đầu cuối",
    "REST API · Spring Security · VNPAY · Cơ sở dữ liệu 3NF",
    "Lãnh đạo CLB IT · Mentoring · Vue 3",
    "Kiến trúc AI Commerce · Gemini · Toàn vẹn giao dịch · Analytics",
    "Giáo dục ứng dụng AI · Phát triển freelance",
    "Process Digitalization & EdTech · Tự động hóa · Dữ liệu · AI có trách nhiệm",
    "Thành tích học thuật · Lãnh đạo · Học tập suốt đời",
  ],
  zh: [
    "标准作业 · QCC · 帕累托 · Q-Point · TPM · Safety Dojo",
    "学习软件与网站开发",
    "领导力 · 谈判 · 活动运营",
    "Java Web · Hibernate · WebSocket · 应用安全",
    "客户调研 · 解决方案架构 · 局域网交付 · 终端安全",
    "REST API · Spring Security · VNPAY · 3NF数据库",
    "IT俱乐部领导力 · 指导 · Vue 3",
    "AI电商架构 · Gemini · 交易完整性 · 数据分析",
    "AI辅助教育 · 自由职业交付",
    "流程数字化与在线教育 · 自动化 · 数据 · 负责任AI",
    "学术卓越 · 领导力 · 终身学习",
  ],
};
const localizationOrder = [
  "toyota",
  "fpt",
  "vhunter",
  "video",
  "solutions",
  "electronics",
  "workshop",
  "store",
  "teaching",
  "future",
  "graduation",
];
const localizedContent = {
  vi: Object.fromEntries(localizationOrder.map((id, index) => [id, vi[index]])),
  zh: Object.fromEntries(localizationOrder.map((id, index) => [id, zh[index]])),
} satisfies Record<Exclude<Language, "en">, Record<string, L>>;
const localizedUpgrades = {
  vi: Object.fromEntries(localizationOrder.map((id, index) => [id, upgrades.vi[index]])),
  zh: Object.fromEntries(localizationOrder.map((id, index) => [id, upgrades.zh[index]])),
} satisfies Record<Exclude<Language, "en">, Record<string, string>>;

const localizedTitles: Record<Exclude<Language, "en">, Record<string, string>> = {
  vi: {
    vhunter: "Tổ chức hội nghị và đêm gala",
    video: "Dự án website Marcus Video",
    solutions: "Sản phẩm thực tế",
    electronics: "Dự án website Marcus Electronics",
    store: "Dự án tốt nghiệp · Marcus Store",
    graduation: "Tốt nghiệp FPT Polytechnic",
    teaching: "Đào tạo công nghệ\nPhát triển phần mềm",
    future: "Định hướng nghề nghiệp\nProcess Digitalization & EdTech",
  },
  zh: {
    vhunter: "会议与晚宴策划",
    video: "Marcus Video网站项目",
    solutions: "实际产品",
    electronics: "Marcus Electronics电商网站项目",
    store: "毕业项目 · Marcus Store",
    graduation: "FPT Polytechnic毕业",
    teaching: "科技教育\n软件开发",
    future: "职业方向\n流程数字化与在线教育",
  },
};

const localizedShortTitles: Record<Exclude<Language, "en">, Record<string, string>> = {
  vi: {
    toyota: "Sản xuất",
    fpt: "Học tập",
    vhunter: "Trải nghiệm thực tế",
    video: "Dự án cá nhân",
    solutions: "Sản phẩm thực tế",
    electronics: "Dự án số",
    workshop: "Cộng đồng",
    store: "Dự án tốt nghiệp",
    graduation: "Tốt nghiệp",
    teaching: "Giảng dạy",
    future: "Định hướng",
  },
  zh: {
    toyota: "制造业",
    fpt: "学习经历",
    vhunter: "实践经历",
    video: "个人项目",
    solutions: "实际产品",
    electronics: "数字项目",
    workshop: "社区活动",
    store: "毕业项目",
    graduation: "毕业",
    teaching: "教学经历",
    future: "职业方向",
  },
};

export function getMilestones(language: Language, items: Milestone[] = milestones) {
  const { projects, cases, toyota, ongoing, t } = portfolio(language);
  const mastery = projects.find((p) => p.id === "mastery")!;
  const money = projects.find((p) => p.id === "money")!;
  const products = projects.filter((p) => p.category === "commercial");
  const localized =
    language === "en"
      ? items
      : items.map((m) => {
          const [role, summary, highlights] = localizedContent[language][m.id];
          return {
            ...m,
            role,
            summary,
            highlights,
            title: localizedTitles[language][m.id] ?? m.title,
            shortTitle: localizedShortTitles[language][m.id] ?? m.shortTitle,
            upgrade: localizedUpgrades[language][m.id],
          };
        });
  return localized.map((m) => {
    if (m.id === "toyota")
      return {
        ...m,
        role: t("Dữ liệu sản xuất và Kaizen", "Production data and Kaizen", "生产数据与改善"),
        summary: toyota,
      };
    if (m.id === "vhunter") {
      const event = cases.find((c) => c.id === "events")!;
      return {
        ...m,
        title: event.title,
        summary: event.steps[0],
        projectLinks: [{ label: event.title, url: "/" + language + "/work/events" }],
      };
    }
    if (m.id === "solutions")
      return {
        ...m,
        period: "2026",
        summary: t(
          "Ba sản phẩm cá nhân phục vụ điều phối cứu hộ, giao việc nội bộ và kiểm soát thiết bị USB.",
          "Three personal projects for rescue coordination, local task management and USB device control.",
          "三个个人项目分别用于救援调度、局域网任务管理和 USB 设备管控。",
        ),
        highlights: [
          ...products.map((p) => p.title + " · " + p.intro),
          t(
            "Thiết kế giao diện cho từng vai trò và tình huống mất mạng.",
            "Designing for different roles and connectivity interruptions.",
            "按角色与断网场景设计界面。",
          ),
        ],
        projectLinks: products.map((p) => ({
          label: p.title,
          url: "/" + language + "/work/" + p.id,
        })),
      };
    if (m.id === "teaching")
      return {
        ...m,
        period: ongoing,
        projectLinks: [{ label: mastery.title, url: "/" + language + "/work/mastery" }],
        highlights: [...m.highlights.slice(0, 3), mastery.title + " · " + mastery.intro],
      };
    if (m.id === "future")
      return {
        ...m,
        period: "2026 →",
        projectLinks: [{ label: money.title, url: "/" + language + "/work/" + money.id }],
        summary: t(
          "Số hóa quy trình và xây dựng hệ thống dạy học trực tuyến.",
          "Digitising workflows and building online teaching systems.",
          "推动流程数字化，开发在线教学系统。",
        ),
        highlights: [
          money.title + " · " + money.intro,
          "Business Automation",
          "EdTech",
          "Community Education",
        ],
      };
    return m;
  });
}
export const allExperience = (language: Language) => getMilestones(language, milestoneCatalog);
