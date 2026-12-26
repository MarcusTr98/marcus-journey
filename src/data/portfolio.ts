import type { Language } from "@/types";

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
    "Kết quả thực tế được ghi ở đầu bài. Để bảo mật thông tin doanh nghiệp, các chỉ số phụ, sơ đồ và dữ liệu chi tiết bên dưới dùng số liệu minh họa. Công thức và hồ sơ vận hành gốc không được công bố.",
    "The headline result is real. Secondary measures, diagrams and detailed figures are illustrative to protect confidential records and internal formulas.",
    "工作经历和主要成果属实。为保护企业机密，图表使用模拟数据，不披露原始运营记录。",
  );
  const school = t("Trong thời gian học FPT", "During studies at FPT", "在 FPT 就读期间");
  const ongoing = t("Từ khi học tại FPT đến nay", "Since studying at FPT", "在 FPT 就读期间至今");
  const commercial = t("Thương mại", "Commercial", "商业项目"),
    graduation = t("Dự án tốt nghiệp", "Graduation project", "毕业设计"),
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
      migration: {
        from: "Java · Spring Boot · Thymeleaf",
        to: "Go · Wails · Vue 3",
        note: t(
          "Cuối năm 2026, tôi chuyển ứng dụng sang Go và Wails, giữ SQLite để lưu dữ liệu và bổ sung sao lưu, xuất Excel và PDF.",
          "In late 2026 I rebuilt the app with Go and Wails, kept SQLite and added backups and Excel and PDF exports.",
          "2026 年底，我改用 Go 和 Wails，保留 SQLite，并增加备份及 Excel、PDF 导出。",
        ),
      },
      intro: t(
        "Giao việc, nhắc hạn và duyệt kết quả trên máy tính qua mạng LAN. Cả đơn vị dùng chung một bảng công việc ngay cả khi không có Internet.",
        "Assign tasks and track progress on a local network.",
        "在局域网内分配任务并跟进进度。",
      ),
      steps: [
        t(
          "Trước đây, yêu cầu và phản hồi nằm rải rác trong các cuộc trò chuyện Zalo. Muốn biết ai đã nhận việc, người phụ trách phải đọc lại từng tin. Máy tính của đơn vị chỉ kết nối mạng nội bộ nên không thể dùng các dịch vụ giao việc trực tuyến.",
          "Scattered Zalo messages made assignments hard to follow. With LAN-only PCs, staff needed a simple way to confirm work and check deadlines without an online service.",
          "任务分散在 Zalo 消息中，办公电脑只能连接局域网。员工需要简单的签收、提醒和汇报流程。",
        ),
        t(
          "Tôi thiết kế quy trình bắt đầu bằng ba thao tác quen thuộc: mở việc, xác nhận và báo hoàn thành. Nhân viên lớn tuổi, người bận rộn hoặc ít dùng phần mềm có thể làm quen từng bước. Bảng trạng thái giúp người quản lý theo dõi việc đang chờ, còn lịch tháng giúp cả nhóm chủ động nhắc nhau trước hạn.",
          "The original Java, Spring Boot, Thymeleaf and SQLite app supports acknowledgment, progress updates and completion reports.",
          "初版采用 Java、Spring Boot、Thymeleaf 和 SQLite，支持签收、进度更新及完工报告。",
        ),
        t(
          "Bản Windows công khai đang thử nghiệm. Chỉ dùng dữ liệu mẫu.",
          "The public Windows beta is for sample data only.",
          "公开测试版仅限示例数据。",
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
      migration: {
        from: "Java Swing · JNA · PowerShell",
        to: "C# · .NET 10 · WPF",
        note: t(
          "Từ USB Guardian đến USB Sentry 2.3, tôi tách phần giám sát thành Windows Service. Dịch vụ tiếp tục ghi nhận kết nối khi người dùng đóng cửa sổ quản lý.",
          "Moving from USB Guardian to USB Sentry 2.3, I separated monitoring into a Windows Service so it keeps recording connections when the window is closed.",
          "从 USB Guardian 到 USB Sentry 2.3，我将监控拆分为独立的 Windows 服务，关闭管理窗口后仍可记录连接。",
        ),
      },
      intro: t(
        "Bảo vệ dữ liệu trên máy tính cá nhân tại cơ quan. USB Sentry theo dõi thiết bị USB và điện thoại kết nối với Windows, kể cả khi máy ngoại tuyến.",
        "Monitor USB devices on Windows without internet access.",
        "离线监测 Windows 上的 USB 设备。",
      ),
      steps: [
        t(
          "Hồ sơ nội bộ, báo cáo chưa công bố và tài liệu mật có thể nằm trên cùng máy tính làm việc. Khi chủ máy rời bàn, một thiết bị lưu trữ lạ có thể tạo ra nguy cơ sao chép dữ liệu. USB Sentry nhận diện kết nối ngay trên máy, yêu cầu khóa màn hình và giữ nhật ký tại chỗ.",
          "Personal work PCs hold confidential records. USB Sentry monitors unfamiliar devices locally, even offline.",
          "个人办公电脑存有保密资料，需要离线识别陌生设备，降低数据泄露风险。",
        ),
        t(
          "Ứng dụng theo dõi thiết bị USB và điện thoại kết nối, hiển thị cảnh báo và lưu nhật ký trên máy.",
          "The app monitors USB and phone connections, shows alerts and keeps a local log.",
          "应用监控 USB 和手机连接，显示警报并在本机记录日志。",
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
      title: t("Hệ thống Phòng thủ dân sự", "Civil defence system", "民防系统"),
      url: "https://ptds-hongbang.onrender.com",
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
    },
    {
      id: "mastery",
      title: "GitHub Mastery",
      group: community,
      date: "2026",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      url: "https://marcustr98.github.io/github-mastery/",
      intro: t(
        "Tôi xây dựng GitHub Mastery như một thư viện số và bộ giáo án tiếng Việt để người mới có thể tự học Git, còn người dạy có sẵn bài thực hành cho lớp.",
        "I built GitHub Mastery as a Vietnamese digital library and a set of lesson plans for people learning and teaching Git.",
        "我把 GitHub Mastery 建成越南语数字图书馆，既方便初学者自学 Git，也为教师提供数字教案和课堂练习。",
      ),
      steps: [
        t(
          "Tra cứu kiến thức theo chương, tên tệp hoặc đoạn mã. Mỗi chủ đề gắn với một việc cụ thể, từ lưu thay đổi đầu tiên đến phát hành ứng dụng.",
          "Look up concepts by chapter, filename or code snippet. Each topic starts with a real task, from saving a first change to publishing an app.",
          "可按章节、文件名或代码片段查找知识点。每个主题对应一项具体任务，从首次提交到发布应用。",
        ),
        t(
          "Các bài học cùng xoay quanh một ứng dụng xuất hóa đơn. Người học lần lượt ghi nhận lỗi, sửa trên nhánh riêng, mở Pull Request rồi cùng nhau duyệt mã.",
          "One invoicing app connects the lessons. Learners report a bug, fix it on a branch, open a pull request and review each other’s work.",
          "课程围绕同一款开票应用展开。学员依次记录问题、在分支中修复、提交拉取请求并互相审查代码。",
        ),
        t(
          "23 chương, 9 bài thực hành và 62 ý tưởng tự luyện. Người học có thể lưu tiến độ và tiếp tục học ngoại tuyến.",
          "23 chapters, 9 labs and 62 practice ideas. Learners can save their progress and continue offline.",
          "包含 23 章、9 次实验和 62 个练习思路。学员可保存进度并离线继续学习。",
        ),
      ],
    },
    {
      id: "store",
      title: "Marcus Store",
      group: graduation,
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
    },
    {
      id: "electronics",
      title: "Marcus Electronics",
      group: academic,
      date: "01/2026 – 04/2026",
      stack: ["Java 21", "Spring Boot 4", "Vue 3", "SQL Server", "JWT", "Axios", "Chart.js"],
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
        "Trắc nghiệm SQL dành cho CLB IT. Sau khi nộp bài, người chơi xem kết quả trên bảng thành tích. Cùng số câu đúng, ai hoàn thành nhanh hơn sẽ thắng.",
        "An SQL quiz for the IT Club. The leaderboard shows results after submission, with faster times breaking ties.",
        "为 IT 俱乐部开发的 SQL 选择题竞赛。提交后可查看排行榜，答对题数相同时用时更短者获胜。",
      ),
      steps: [
        t(
          "Khi làm Chủ nhiệm CLB IT, tôi muốn các thành viên cùng ôn SQL qua những lượt thi ngắn ngay trên trình duyệt.",
          "As IT Club chair, I wanted members to practise SQL in short browser-based rounds.",
          "担任 IT 俱乐部主席时，我希望成员通过浏览器上的短时竞赛一起练习 SQL。",
        ),
        t(
          "Người chơi chọn đáp án rồi nộp bài để xem kết quả và thời gian hoàn thành. Tôi dùng Vue 3 cho giao diện trắc nghiệm và Firebase để lưu kết quả thi.",
          "Players choose answers and submit to see their score and time. I used Vue 3 for the quiz and Firebase for results.",
          "选择答案并提交后即可查看成绩和用时。我用 Vue 3 构建答题界面，用 Firebase 保存成绩。",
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
          "Lãng phí vận hành giảm khoảng 30%.",
          "Operational waste fell by about 30%.",
          "运营浪费减少约 30%。",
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
          "Sự cố tái diễn làm gián đoạn dây chuyền và kéo dài thời gian dừng máy.",
          "Recurring equipment failures interrupted production.",
          "设备反复故障导致生产中断。",
        ),
        t(
          "Phân loại lỗi, kiểm tra điểm vệ sinh bị bỏ sót và chuẩn hóa bàn giao ca bằng checklist.",
          "Classified faults, identified missed cleaning points and standardised shift handover with checklists.",
          "分类故障，查找清洁遗漏点，并用清单规范交接班。",
        ),
        t(
          "Sự cố máy móc và dụng cụ giảm 50% trên khoảng 40 máy.",
          "Machine and tool incidents fell 50% across about 40 machines.",
          "在约 40 台设备中，故障减少 50%。",
        ),
      ],
    },
    {
      id: "events",
      summary: t(
        "Trong thời gian học lập trình tại FPT Polytechnic, tôi chủ động tìm thêm cơ hội làm việc trong ngành sự kiện. Công việc trải dài từ trình bày ý tưởng, thương lượng chi phí đến điều phối các đội tại hiện trường.",
        "While studying software development at FPT Polytechnic, I pursued work in events, pitching ideas, negotiating costs and coordinating teams on site.",
        "在 FPT Polytechnic 学习软件开发期间，我主动寻找活动策划领域的工作机会，负责提案、费用协商及现场团队协调。",
      ),
      title: t("Chuyên viên tổ chức sự kiện", "Event specialist", "活动策划专员"),
      date: "09/2024 – 09/2025",
      metric: "",
      steps: [
        t(
          "Tại VHunter Event, tôi đồng hành cùng khách hàng doanh nghiệp từ lúc nhận yêu cầu đến khi kết thúc chương trình. Với mỗi lễ khai trương, lễ khởi công, hội nghị, hội thảo hay tiệc cuối năm, tôi bắt đầu bằng việc làm rõ mục tiêu, đối tượng khách mời và ngân sách.",
          "At VHunter Event, I supported corporate clients from the initial brief to the close of each event. For openings, groundbreaking ceremonies, conferences, seminars and year-end parties, I first clarified the goals, audience and budget.",
          "在 VHunter Event，我从需求沟通到活动收尾全程对接企业客户。筹备开业、奠基仪式、会议、研讨会或年会时，我会先明确目标、来宾构成和预算。",
        ),
        t(
          "Tôi trực tiếp khảo sát, đo đạc mặt bằng và thiết kế sơ đồ sân khấu, khu vực khách mời cùng các lối di chuyển. Tôi đưa bản vẽ và bảng đơn giá từng hạng mục vào hồ sơ đề xuất, trình bày phương án trước khách hàng rồi đàm phán để thống nhất phạm vi công việc và chi phí. Với các hạng mục cần đối tác, tôi mời thầu và đối chiếu báo giá với yêu cầu triển khai.",
          "I measured venues and mapped out the stage, guest areas and circulation routes. I turned those plans and itemised quotes into proposals, pitched them to clients and negotiated scope and pricing. For outsourced work, I invited bids and reviewed quotes against delivery requirements.",
          "我实地测量场地，规划舞台、来宾区和动线，将平面图与分项报价编入方案，向客户提案并协商工作范围与费用。需要外部合作的项目由我组织邀标，并按执行要求核对报价。",
        ),
        t(
          "Tôi lập lịch triển khai từ khi dựng sân khấu đến lúc bàn giao mặt bằng, chia đầu việc cho từng đội và chốt người phụ trách ở mỗi mốc. Trong ngày diễn ra sự kiện, tôi bám sát kịch bản, điều phối nhân sự và nhà cung cấp, xử lý phát sinh và cập nhật trực tiếp cho khách hàng đến khi hoàn tất chương trình.",
          "I built a timeline from setup to venue handover, assigned crews and named a lead for each milestone. On the day, I followed the run of show, coordinated staff and suppliers, handled changes and kept the client informed through wrap-up.",
          "我制定从搭建到场地交还的时间表，分配各组任务并明确每个节点的负责人。活动当天，我按流程协调人员和供应商，处理突发情况，并持续向客户同步进展直至结束。",
        ),
      ],
    },
  ];
  const toyota = t(
    "Khởi đầu ở bộ phận Cutting–Inspection năm 2016, chuyển sang trợ lý quản lý sản xuất năm 2017. Từ 2018 đến 2023, phụ trách dữ liệu, số hóa báo cáo và cải tiến Kaizen cho xưởng có khoảng 40 máy cắt laser và 400 người mỗi ca.",
    "Joined Cutting–Inspection in 2016 and became a production management assistant in 2017. From 2018 to 2023, led data analysis, digital reporting and Kaizen initiatives in a workshop with about 40 laser cutters and 400 people per shift.",
    "2016 年加入裁剪与检验部门，2017 年担任生产管理助理。2018 至 2023 年负责生产数据、报表数字化及改善工作，车间约有 40 台激光切割机，每班约 400 人。",
  );
  const fpt = t(
    "Tôi tốt nghiệp ngành Phát triển phần mềm với GPA 3.9/4.0, đạt danh hiệu Sinh viên xuất sắc nhiều kỳ và Ong Vàng SP26 – Top 1 Hải Phòng. Với vai trò Chủ nhiệm CLB IT, tôi điều hành CLB, tổ chức workshop kỹ thuật, cố vấn dự án thực hành và xây dựng SQL Master Quiz cho các cuộc thi của thành viên.",
    "I graduated in Software Development with a 3.9/4.0 GPA, multiple academic distinctions and the SP26 Golden Bee award, ranking first in Hải Phòng. As IT Club chair, I ran technical workshops, mentored projects and built SQL Master Quiz for club competitions.",
    "软件开发专业毕业，GPA 3.9/4.0，多次获优秀学生称号，SP26 金蜂奖海防第一名。担任 IT 俱乐部主席期间，我组织技术工作坊、指导实践项目，并为会员竞赛开发 SQL Master Quiz。",
  );
  return {
    toyota,
    fpt,
    t,
    projects,
    cases,
    simulation,
    ongoing,
    groups: [commercial, community, graduation, academic],
  };
}
