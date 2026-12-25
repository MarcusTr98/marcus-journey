import type { Language } from "@/types";
import { allExperience } from "./i18n";
import { portfolio } from "./portfolio";
export function career(language: Language) {
  const { t, projects, cases, simulation, ongoing } = portfolio(language);
  const experience = allExperience(language);
  const response = projects.find((p) => p.id === "response")!;
  const mastery = projects.find((p) => p.id === "mastery")!;
  const events = cases.find((c) => c.id === "events")!;
  const timeline = [
    ["12/2026", response.title, response.steps![0] + " " + response.intro, ["response"]],
    [
      "2026",
      t("Sản phẩm thương mại", "Commercial products", "商业产品"),
      t(
        "Đầu năm viết hai ứng dụng bằng Java. Cuối năm nâng cấp bằng Go và C#, mở trang tải riêng trên GitHub Pages.",
        "Built two paid Java apps early in the year. Later rebuilt them in Go and C# and published download pages.",
        "年初用 Java 开发两款商业应用，年底用 Go 和 C# 升级并发布下载页面。",
      ),
      ["tasks", "sentry"],
    ],
    [
      "2026",
      t("Giáo dục cộng đồng", "Community education", "社区教育"),
      mastery.intro +
        " " +
        t(
          "Các học liệu cộng đồng khác đang được phát triển.",
          "More community resources are in progress.",
          "更多社区课程正在开发中。",
        ),
      ["mastery"],
    ],
    [
      ongoing,
      t("Giảng dạy công nghệ", "Technology instructor", "技术教学"),
      experience.find((m) => m.id === "teaching")!.summary,
      ["programming", "digital-technology"],
    ],
    [
      ongoing,
      "Freelance Software Developer",
      t(
        "Nhận phát triển website và phần mềm theo yêu cầu, từ phân tích quy trình đến triển khai và nâng cấp.",
        "Building custom websites and software from workflow analysis through delivery and upgrades.",
        "从流程分析到交付升级，为客户定制网站和软件。",
      ),
      ["tasks", "sentry", "response"],
    ],
    [
      "2024 – 09/2026",
      t("Chủ nhiệm CLB IT", "IT Club chair", "IT 俱乐部主席"),
      experience.find((m) => m.id === "workshop")!.summary,
      ["quiz"],
    ],
    [events.date, "VHunter Event Company", events.steps.join(" "), ["events"]],
    [
      "09/2023 – 09/2026",
      "FPT Polytechnic · Hải Phòng",
      t(
        "Tốt nghiệp Phát triển phần mềm, GPA 3.9/4.0. Sinh viên xuất sắc nhiều kỳ, Ong Vàng SP26 – Top 1 Hải Phòng. Gemini Certified Educator.",
        "Software Development graduate, GPA 3.9/4.0. Multiple academic distinctions, Golden Bee SP26 – first in Hải Phòng. Gemini Certified Educator.",
        "软件开发毕业，GPA 3.9/4.0。多学期优秀学生，SP26 金蜂奖海防第一名。Gemini 认证教育者。",
      ),
      ["video", "electronics", "store"],
    ],
    [
      "11/2016 – 09/2023",
      "Toyota Boshoku · Hải Phòng",
      t(
        "2016 nhân viên sản xuất, 2017 trợ lý quản lý sản xuất, 2018–2023 phụ trách dữ liệu và Kaizen tại Cutting–Inspection. Điều phối nhân lực, vật tư, Kanban và báo cáo KPI.",
        "Production operator in 2016, management assistant in 2017, data and Kaizen at Cutting–Inspection from 2018 to 2023. Coordinated staffing, materials, Kanban and KPIs.",
        "2016 年生产员工，2017 年生产管理助理，2018–2023 年负责裁剪检验部门数据与改善，协调人员、物料、看板和 KPI。",
      ) +
        " " +
        simulation +
        " " +
        t(
          "Khoảng 40 máy laser, 400 người/ca, lỗi nghiêm trọng dưới 0,01%.",
          "About 40 laser cutters, 400 people per shift, serious defects below 0.01%.",
          "约 40 台激光切割机，每班 400 人，严重缺陷率低于 0.01%。",
        ),
      ["waste", "training", "tpm"],
    ],
  ] as const;
  return timeline;
}
