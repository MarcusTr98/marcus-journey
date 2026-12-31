import type { Language } from "@/types";
import { portfolio } from "./portfolio";

export function career(language: Language) {
  const { t, projects, cases, ongoing, toyota, fpt } = portfolio(language);
  const money = projects.find((p) => p.id === "money")!;
  const mastery = projects.find((p) => p.id === "mastery")!;
  const events = cases.find((c) => c.id === "events")!;
  return {
    production: [
      ["11/2016 – 09/2023", "Toyota Boshoku · Hải Phòng", toyota, ["waste", "training", "tpm"]],
    ],
    education: [
      [
        "09/2023 – 09/2026",
        "FPT Polytechnic · Hải Phòng",
        fpt,
        ["video", "electronics", "store", "quiz"],
      ],
      [events.date, events.title, events.summary ?? events.steps[0], ["events"]],
    ],
    ongoing: [
      [
        ongoing,
        "Freelance Software Developer",
        t(
          "Tôi nhận phát triển website và phần mềm theo yêu cầu, từ khảo sát quy trình đến triển khai và nâng cấp sản phẩm.",
          "I develop custom websites and software, from workflow analysis through delivery and upgrades.",
          "从流程分析到交付升级，为客户定制网站和软件。",
        ),
        ["tasks", "sentry", "response"],
      ],
      [
        ongoing,
        t("Giảng dạy công nghệ", "Technology instructor", "技术教学"),
        t(
          "Tôi dạy lập trình và kỹ năng số, xây dựng bài tập từ tình huống thực tế và ứng dụng AI để thiết kế học liệu. Mỗi nội dung đều được tôi kiểm tra trước khi đưa vào lớp.",
          "I teach programming and digital skills through practical exercises and review AI-assisted materials before using them in class.",
          "我教授编程和数字技能，用实际案例设计练习，并在课堂使用前审核 AI 辅助制作的教材。",
        ),
        [],
      ],
      [
        "2026",
        t("Giáo dục cộng đồng", "Community education", "社区教育"),
        mastery.intro,
        ["mastery"],
      ],
      [money.date, t("Ứng dụng cộng đồng", "Community app", "社区应用"), money.intro, [money.id]],
    ],
  } as const;
}
