import type { Language } from "@/types";
import { teachingStudies } from "./teachingStudies";
import { profile } from "./profile";

export function translator(language: Language) {
  return (vi: string, en: string, zh: string) => ({ vi, en, zh })[language];
}
export const source = (name: string) => profile.github + "/" + name;
export const downloads = [
  {
    name: "Giao Việc Nhanh",
    version: "Windows · 0.3.0-beta.1",
    url: source("giao-viec-nhanh/releases"),
  },
  {
    name: "USB Sentry",
    version: "Windows x64 · 2.3 preview",
    url: "https://marcustr98.github.io/USB-Sentry-Download/",
  },
];
export function portfolio(language: Language) {
  const t = translator(language);
  const simulation = t(
    "Số liệu mô phỏng để bảo mật dữ liệu vận hành.",
    "Simulated figures protect operational data.",
    "为保护运营数据，以下指标均为模拟值。",
  );
  const school = t("Trong thời gian học FPT", "During studies at FPT", "在 FPT 就读期间");
  const ongoing = t("Từ khi học tại FPT đến nay", "Since studying at FPT", "在 FPT 就读期间至今");
  const commercial = t("Thương mại", "Commercial", "商业项目"),
    academic = t("Học tập", "Academic", "课程项目"),
    community = t("Cộng đồng", "Community", "社区");
  const upgrade = t("Đầu → cuối 2026", "Early → late 2026", "2026 年初至年底");
  const projects = [
    {
      id: "tasks",
      title: downloads[0].name,
      group: commercial,
      date: upgrade,
      stack: [
        "Go",
        "Vue 3",
        "TypeScript",
        "Wails",
        "SQLite",
        "PrimeVue",
        "Tailwind CSS",
        "Excelize",
        "Go PDF",
      ],
      url: downloads[0].url,
      intro: t(
        "Giao việc và theo dõi tiến độ ngay trong mạng nội bộ.",
        "Assign tasks and track progress on a local network.",
        "在局域网内分配任务并跟进进度。",
      ),
      steps: [
        t(
          "Người giao việc cần biết ai đã nhận nhiệm vụ và việc nào đang chờ duyệt.",
          "Supervisors need to distinguish acknowledged tasks from work awaiting approval.",
          "负责人需要区分已接收和待审核的任务。",
        ),
        t(
          "Bản đầu dùng Java, Spring Boot, Thymeleaf và SQLite. Người nhận xác nhận, cập nhật tiến độ và báo cáo hoàn thành.",
          "The original Java, Spring Boot, Thymeleaf and SQLite app supports acknowledgment, progress updates and completion reports.",
          "初版采用 Java、Spring Boot、Thymeleaf 和 SQLite，支持签收、进度更新及完工报告。",
        ),
        t(
          "Cuối năm chuyển sang Go và Wails, bổ sung xuất Excel, PDF và sao lưu SQLite. Bản Windows công khai đang thử nghiệm, chỉ dùng dữ liệu mẫu.",
          "The late-year Go and Wails rebuild adds Excel and PDF exports and SQLite backups. The public Windows beta is for sample data only.",
          "年底改用 Go 和 Wails，支持导出 Excel、PDF 和备份 SQLite。公开测试版仅限示例数据。",
        ),
      ],
    },
    {
      id: "sentry",
      title: "USB Sentry",
      group: commercial,
      date: upgrade,
      stack: ["C#", ".NET 10", "WPF", "Windows Forms", "Windows Service", "WMI"],
      url: downloads[1].url,
      intro: t(
        "Giám sát thiết bị USB trên Windows khi không có Internet.",
        "Monitor USB devices on Windows without internet access.",
        "离线监测 Windows 上的 USB 设备。",
      ),
      steps: [
        t(
          "Máy tính nội bộ cần nhận diện thiết bị lạ ngay cả khi ngoại tuyến.",
          "Internal computers need to detect unfamiliar devices offline.",
          "内部电脑需要离线识别陌生设备。",
        ),
        t(
          "USB Guardian dùng Java Swing, JNA, Windows API và PowerShell. Bản 2.3 chuyển sang C# và .NET 10, tách dịch vụ nền khỏi giao diện.",
          "USB Guardian used Java Swing, JNA, Windows APIs and PowerShell. Version 2.3 separates a C# background service from the desktop UI.",
          "初版使用 Java Swing、JNA、Windows API 和 PowerShell。2.3 版改用 C#，将后台服务与界面分离。",
        ),
        t(
          "Ứng dụng theo dõi thiết bị và yêu cầu khóa màn hình. Khả năng hạn chế truy cập tùy phiên bản Windows.",
          "The app monitors devices and requests a screen lock. Access restrictions vary by Windows edition.",
          "应用监测设备并请求锁屏。访问限制取决于 Windows 版本。",
        ),
      ],
    },
    {
      id: "response",
      title: t("Điều phối dân sự", "Civil coordination", "民防调度"),
      date: "12/2026",
      group: commercial,
      stack: [
        "JavaScript",
        "Node.js 24",
        "PostgreSQL",
        "Leaflet",
        "SSE",
        "Vite",
        "Web Push",
        "Zod",
      ],
      intro: t(
        "Theo dõi yêu cầu hỗ trợ và tiến độ xử lý trên bản đồ.",
        "Map requests for assistance and follow their progress.",
        "在地图上跟踪求助信息和处理进度。",
      ),
      steps: [
        t(
          "Khách hàng đặt phát triển hệ thống vào tháng 12/2026.",
          "Commissioned in December 2026.",
          "2026 年 12 月受托开发。",
        ),
        t(
          "Kết nối tiếp nhận thông tin, phân công và cập nhật trạng thái trên cùng bản đồ.",
          "Connect intake, assignment and status updates on a shared map.",
          "在同一地图上整合信息接收、任务分配和状态更新。",
        ),
        t(
          "SSE chuyển cập nhật từ máy chủ tới màn hình điều hành mà không cần tải lại trang.",
          "SSE delivers updates to the dashboard without a page refresh.",
          "SSE 将更新推送至看板，无需刷新页面。",
        ),
      ],
    },
    {
      id: "store",
      title: "Marcus Store",
      group: academic,
      date: "05/2026 – 09/2026",
      url: source("DATN-MarcusStore"),
      stack: [
        "Java 21",
        "Spring Boot",
        "Vue 3",
        "PostgreSQL",
        "Pinia",
        "WebSocket",
        "Gemini",
        "Spring Security",
        "JWT",
        "Cloudinary",
        "Leaflet",
      ],
      image: "marcus-store",
      milestone: "store",
      intro: t(
        "Đồ án tốt nghiệp về thương mại điện tử có trợ lý AI.",
        "Graduation project with an AI shopping assistant.",
        "带有 AI 导购的电商毕业项目。",
      ),
    },
    {
      id: "electronics",
      title: "Marcus Electronics",
      group: academic,
      date: "01/2026 – 04/2026",
      url: source("Marcus-electronics"),
      stack: ["Java 21", "Spring Boot 4", "Vue 3", "SQL Server", "JWT", "Axios", "Chart.js"],
      image: "marcus-electronics",
      milestone: "electronics",
      intro: t(
        "Quản lý biến thể sản phẩm, tồn kho và thanh toán.",
        "Manage product variants, stock and payments.",
        "管理商品规格、库存与支付。",
      ),
    },
    {
      id: "video",
      title: "Marcus Video",
      group: academic,
      date: "12/2025 – 04/2026",
      url: source("Marcus-video"),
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
      image: "marcus-video",
      milestone: "video",
      intro: t(
        "Nền tảng video có lịch sử xem và trò chuyện trực tiếp.",
        "Video platform with watch history and live chat.",
        "提供观看历史和实时聊天的视频平台。",
      ),
    },
    {
      id: "quiz",
      title: "SQL Master Quiz",
      date: school,
      group: academic,
      url: source("Quiz-clb-sql"),
      stack: ["Vue 3", "JavaScript", "Firebase", "Vite"],
      intro: t(
        "Ứng dụng thi SQL cho thành viên CLB IT.",
        "SQL competitions for IT Club members.",
        "IT 俱乐部的 SQL 竞赛应用。",
      ),
      steps: [
        t(
          "Khi làm Chủ nhiệm CLB IT, tôi cần một cách để các thành viên cùng ôn SQL.",
          "As IT Club chair, I wanted members to practise SQL together.",
          "担任 IT 俱乐部主席期间，我希望成员一起练习 SQL。",
        ),
        t(
          "Tôi xây dựng ứng dụng trắc nghiệm bằng Vue và Firebase cho các cuộc thi của CLB.",
          "I built a Vue and Firebase quiz app for club competitions.",
          "我用 Vue 和 Firebase 开发了俱乐部竞赛应用。",
        ),
      ],
    },
    {
      id: "mastery",
      title: "GitHub Mastery",
      group: community,
      date: "2026",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      url: "https://marcustr98.github.io/github-mastery/",
      intro: t(
        "Tự học Git qua một dự án từ commit đầu đến bản phát hành.",
        "Learn Git through one project, from first commit to release.",
        "通过一个项目从首次提交学到发布。",
      ),
      steps: [
        t(
          "Người mới cần thực hành Git trong bối cảnh một sản phẩm cụ thể.",
          "Beginners need a concrete project to practise Git.",
          "初学者需要通过实际项目练习 Git。",
        ),
        t(
          "Giáo trình tiếng Việt theo sát một ứng dụng xuất hóa đơn, học trực tuyến hoặc tải về học ngoại tuyến.",
          "The Vietnamese course follows an invoicing app online or offline.",
          "越南语课程围绕开票应用展开，支持在线和离线学习。",
        ),
        t(
          "23 chương, 9 bài thực hành và 62 ý tưởng tự luyện.",
          "23 chapters, 9 labs and 62 practice ideas.",
          "23 章、9 次实验和 62 个练习思路。",
        ),
      ],
    },
  ];
  const cases = [
    {
      id: "waste",
      title: t("Giảm lãng phí toàn bộ phận", "Department-wide waste reduction", "部门减浪费改善"),
      date: "2018 – 2020",
      metric: "−30%",
      steps: [
        t(
          "Thời gian chờ, di chuyển thừa và bố trí vật tư ảnh hưởng đến nhịp sản xuất.",
          "Waiting, extra movement and material layout disrupted production flow.",
          "等待、多余搬运和物料布局影响生产节奏。",
        ),
        t(
          "Phân loại 11 nhóm cải tiến, sắp xếp ưu tiên qua 3 giai đoạn với Pareto và PDCA.",
          "Prioritised 11 improvement groups over three phases with Pareto and PDCA.",
          "用帕累托分析和 PDCA 分三个阶段推进 11 组改善。",
        ),
        t(
          "Tổng lãng phí giảm 30%, chu kỳ sản xuất giảm 35%, thời gian di chuyển giảm 25%.",
          "Waste fell 30%, cycle time 35% and travel time 25%.",
          "总浪费降低 30%，生产周期缩短 35%，移动时间减少 25%。",
        ),
      ],
    },
    {
      id: "training",
      title: t("Đào tạo theo vị trí", "Role-based training", "按岗位培训"),
      date: "2019 – 2020",
      metric: "15 → 7",
      steps: [
        t(
          "Đào tạo đồng loạt khiến người mới ít thời gian luyện thao tác khó.",
          "General onboarding left too little practice time for difficult tasks.",
          "统一入职培训导致难点练习时间不足。",
        ),
        t(
          "Phân luồng theo vị trí, chuẩn hóa hướng dẫn và đánh giá năng lực tại chỗ.",
          "Grouped training by role, standardised instructions and checked skills on site.",
          "按岗位分流，标准化指导并进行现场技能评估。",
        ),
        t(
          "Thời gian đào tạo giảm từ 15 xuống 7 ngày, tương đương 53,3%.",
          "Training fell from 15 to 7 days, a 53.3% reduction.",
          "培训从 15 天缩至 7 天，减少 53.3%。",
        ),
      ],
    },
    {
      id: "tpm",
      title: t("Giảm sự cố thiết bị", "Preventing equipment failures", "减少设备故障"),
      date: "2020 – 2021",
      metric: "−50%",
      steps: [
        t(
          "Sự cố tái diễn làm gián đoạn dây chuyền từ 20 đến 50 phút mỗi máy mỗi ngày.",
          "Recurring failures cost 20–50 minutes per machine per day.",
          "反复故障导致每台设备每天停机 20 至 50 分钟。",
        ),
        t(
          "Phân loại lỗi, kiểm tra điểm vệ sinh bị bỏ sót và chuẩn hóa bàn giao ca bằng checklist.",
          "Classified faults, identified missed cleaning points and standardised shift handover with checklists.",
          "分类故障，查找清洁遗漏点，并用清单规范交接班。",
        ),
        t(
          "Sự cố máy móc và dụng cụ giảm 50% trong mô hình 40 máy.",
          "Machine and tool incidents fell 50% in the 40-machine scenario.",
          "在 40 台设备的模拟情景中，故障减少 50%。",
        ),
      ],
    },
    {
      id: "events",
      title: "VHunter · Gala",
      date: "09/2024 – 09/2025",
      metric: "",
      steps: [
        t(
          "Tổ chức hội nghị và gala cho 2.000 khách với ngân sách khoảng 800 triệu đồng.",
          "Deliver a conference and gala for 2,000 guests with about VND 800 million.",
          "为 2,000 人筹办会议和晚宴，预算约 8 亿越南盾。",
        ),
        t(
          "Tham gia thắng thầu, đàm phán với nhà cung cấp và điều phối các bộ phận tại hiện trường.",
          "Helped win the bid, negotiated with suppliers and coordinated teams on site.",
          "参与中标、供应商谈判和现场协调。",
        ),
        t(
          "Chi phí tổ chức giảm 20%, mức độ hài lòng đạt 98%.",
          "Costs fell 20% and attendee satisfaction reached 98%.",
          "活动费用降低 20%，满意度达到 98%。",
        ),
      ],
    },
    ...teachingStudies[language].map((s) => ({
      id: s.slug,
      title: s.title,
      date: ongoing,
      metric: "",
      steps: [s.intro, s.topics.join(" · "), s.outcome],
    })),
  ];
  return { t, projects, cases, simulation, ongoing, groups: [commercial, academic, community] };
}
