import type { Language } from "@/types";
import { teachingStudies } from "./teachingStudies";

export function translator(language: Language) {
  return (vi: string, en: string, zh: string) => ({ vi, en, zh })[language];
}
export const downloads = [
  {
    name: "Giao Việc Nhanh",
    version: "Windows · 0.3.0-beta.1",
    url: "https://marcustr98.github.io/giao-viec-nhanh/",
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
    academic = t("Bài tập", "Coursework", "课程项目"),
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
        "Từ lúc giao việc đến khi duyệt kết quả, cả nhóm làm việc trên một bảng chung qua mạng LAN. Lịch tháng cho biết ngày nào tập trung nhiều hạn chót.",
        "Assign tasks and track progress on a local network.",
        "在局域网内分配任务并跟进进度。",
      ),
      steps: [
        t(
          "Đầu ca, người phụ trách lọc bảng theo trạng thái để biết việc nào chưa có người xác nhận. Cuối ca, danh sách chờ duyệt cho biết kết quả nào cần kiểm tra trước khi bàn giao.",
          "Supervisors need to distinguish acknowledged tasks from work awaiting approval.",
          "负责人需要区分已接收和待审核的任务。",
        ),
        t(
          "Người nhận mở thẻ công việc để xem tài liệu, xác nhận và báo cáo tiến độ. Bốn cột trên bảng thể hiện trạng thái của từng nhiệm vụ. Khi cần đối chiếu hạn, cả nhóm chuyển sang chế độ lịch mà vẫn dùng cùng dữ liệu.",
          "The original Java, Spring Boot, Thymeleaf and SQLite app supports acknowledgment, progress updates and completion reports.",
          "初版采用 Java、Spring Boot、Thymeleaf 和 SQLite，支持签收、进度更新及完工报告。",
        ),
        t(
          "Đầu năm 2026 tôi xây dựng phiên bản Java, Spring Boot, Thymeleaf và SQLite. Cuối năm tôi chuyển sang Go và Wails, bổ sung xuất Excel, PDF và sao lưu SQLite. Bản Windows công khai đang thử nghiệm, chỉ dùng dữ liệu mẫu.",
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
        "Ứng dụng Windows chạy nền, nhận diện ổ USB và thiết bị di động lạ ngay cả khi ngoại tuyến. Nhật ký được giữ trên máy.",
        "Monitor USB devices on Windows without internet access.",
        "离线监测 Windows 上的 USB 设备。",
      ),
      steps: [
        t(
          "Máy tính dùng chung có thể bị cắm ổ lưu trữ hoặc điện thoại khi người dùng rời bàn. USB Sentry theo dõi kết nối ngay trên máy và yêu cầu khóa màn hình khi phát hiện thiết bị lạ.",
          "Internal computers need to detect unfamiliar devices offline.",
          "内部电脑需要离线识别陌生设备。",
        ),
        t(
          "USB Guardian dùng Java Swing, JNA, Windows API và PowerShell. Bản 2.3 chuyển sang C# và .NET 10, tách dịch vụ nền khỏi giao diện.",
          "USB Guardian used Java Swing, JNA, Windows APIs and PowerShell. Version 2.3 separates a C# background service from the desktop UI.",
          "初版使用 Java Swing、JNA、Windows API 和 PowerShell。2.3 版改用 C#，将后台服务与界面分离。",
        ),
        t(
          "Trên Windows Home, khóa màn hình không ngăn truy cập tệp sau khi mở khóa. Các phiên bản Windows được hỗ trợ có thể hạn chế ổ rời theo chính sách hệ thống. Bản 2.3 dùng bộ cài ngoại tuyến, không gửi nhật ký hay tự tải bản cập nhật.",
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
        "Một bản đồ chung cho ba câu hỏi khi điều phối cứu trợ. Ai cần hỗ trợ? Đội nào đang đến? Điểm sơ tán nào còn chỗ?",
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
    },
    {
      id: "mastery",
      title: "GitHub Mastery",
      group: community,
      date: "2026",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      url: "https://marcustr98.github.io/github-mastery/",
      intro: t(
        "Học Git bằng cách đưa một ứng dụng xuất hóa đơn từ commit đầu tiên đến bản phát hành. Giáo trình tiếng Việt có thể mở ngay trên web hoặc học ngoại tuyến.",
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
          "Người mới đi theo từng bước lưu mã, kiểm thử, đóng gói và phát hành. Người đã dùng Git có thể vào Kho công thức để tra cách xử lý tình huống đang gặp, rồi quay lại bài thực hành để thử trên dự án mẫu.",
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
    {
      id: "store",
      title: "Marcus Store",
      group: academic,
      date: "05/2026 – 09/2026",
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
        "Cửa hàng thiết bị công nghệ với trợ lý Gemini tư vấn theo danh mục. Một đơn hàng đi từ khâu chọn máy đến thanh toán, giao hàng và bảo hành trên cùng hệ thống.",
        "Graduation project with an AI shopping assistant.",
        "带有 AI 导购的电商毕业项目。",
      ),
    },
    {
      id: "electronics",
      title: "Marcus Electronics",
      group: academic,
      date: "01/2026 – 04/2026",
      stack: ["Java 21", "Spring Boot 4", "Vue 3", "SQL Server", "JWT", "Axios", "Chart.js"],
      image: "marcus-electronics",
      milestone: "electronics",
      intro: t(
        "Cùng một mẫu máy, mỗi cấu hình có giá và tồn kho riêng. Marcus Electronics theo dõi từng SKU từ lúc khách chọn phiên bản đến khi cửa hàng xử lý đơn COD hoặc VNPAY.",
        "Manage product variants, stock and payments.",
        "管理商品规格、库存与支付。",
      ),
    },
    {
      id: "video",
      title: "Marcus Video",
      group: academic,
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
      image: "marcus-video",
      milestone: "video",
      intro: t(
        "Xem, lưu và chia sẻ video trong lúc trò chuyện trực tiếp. Các thao tác tương tác dùng Fetch và WebSocket để người xem không phải tải lại trang.",
        "Video platform with watch history and live chat.",
        "提供观看历史和实时聊天的视频平台。",
      ),
    },
    {
      id: "quiz",
      title: "SQL Master Quiz",
      date: school,
      group: academic,
      stack: ["Vue 3", "JavaScript", "Firebase", "Vite"],
      intro: t(
        "Biến buổi ôn SQL thành cuộc thi trắc nghiệm trên trình duyệt. Tôi phát triển ứng dụng cho các thành viên khi làm Chủ nhiệm CLB IT.",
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
          "Tôi dùng Vue 3 để trình bày câu hỏi và lựa chọn trả lời, kết nối Firebase để hỗ trợ cuộc thi. Mỗi câu hỏi là điểm khởi đầu để cả nhóm thảo luận vì sao một truy vấn cho ra kết quả đó.",
          "I built a Vue and Firebase quiz app for club competitions.",
          "我用 Vue 和 Firebase 开发了俱乐部竞赛应用。",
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
  return { t, projects, cases, simulation, ongoing, groups: [commercial, community, academic] };
}
