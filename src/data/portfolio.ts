import { catalog } from "./projects/catalog";
import type { Project } from "./projects/types";
import type { Language } from "@/types";

export function translator(language: Language) {
  return (vi: string, en: string, zh: string) => ({ vi, en, zh })[language];
}
export function portfolio(language: Language) {
  const t = translator(language);
  const simulation = t(
    "Kết quả thực tế được ghi ở đầu bài. Để bảo mật thông tin doanh nghiệp, các chỉ số phụ, sơ đồ và dữ liệu chi tiết bên dưới dùng số liệu minh họa. Công thức và hồ sơ vận hành gốc không được công bố.",
    "The headline result is real. Secondary measures, diagrams and detailed figures are illustrative to protect confidential records and internal formulas.",
    "工作经历和主要成果属实。为保护企业机密，图表使用模拟数据，不披露原始运营记录。",
  );
  const ongoing = t("Từ khi học tại FPT đến nay", "Since studying at FPT", "在 FPT 就读期间至今");
  const commercial = t("Thương mại", "Commercial", "商业项目"),
    graduation = t("Dự án tốt nghiệp", "Graduation project", "毕业设计"),
    academic = t("Bài tập", "Coursework", "课程项目"),
    community = t("Cộng đồng", "Community", "社区");
  const categories = { commercial, community, graduation, academic };
  const projects: Project[] = catalog
    .map((define) => define(t))
    .filter((p) => p.published !== false)
    .map((p) => ({
      ...p,
      group: categories[p.category],
      featured: p.category === "commercial" || p.category === "community",
    }));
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
