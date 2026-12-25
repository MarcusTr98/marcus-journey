export const teachingStudies = {
  vi: [
    {
      slug: "programming",
      title: "Lập trình thực hành",
      label: "XƯỞNG CODE",
      image: "lesson-programming",
      intro: "Học bằng cách làm: biến một bài toán nhỏ thành chương trình chạy được.",
      topics: [
        "Tách bài toán thành bước rõ ràng",
        "Viết code, chạy thử và sửa lỗi",
        "Hoàn thiện mini project để chia sẻ",
      ],
      outcome: "Đầu ra: một sản phẩm nhỏ do người học tự xây dựng.",
      cta: "Mở chuyên đề",
    },
    {
      slug: "digital-technology",
      title: "Công nghệ số",
      label: "KỸ NĂNG SỐ",
      image: "lesson-digital",
      intro: "Dùng công cụ số để học tập, cộng tác và xử lý công việc hằng ngày.",
      topics: [
        "Tạo tài liệu, bảng tính và bài trình bày",
        "Lưu trữ, chia sẻ và cộng tác trực tuyến",
        "An toàn số và sử dụng AI có trách nhiệm",
      ],
      outcome: "Đầu ra: một bộ học liệu số gọn gàng, dễ dùng và dễ chia sẻ.",
      cta: "Mở chuyên đề",
    },
  ],
  en: [
    {
      slug: "programming",
      title: "Practical programming",
      label: "CODE LAB",
      image: "lesson-programming",
      intro: "Learn by making: turn a small problem into a working program.",
      topics: [
        "Break a problem into clear steps",
        "Write, run and debug code",
        "Finish a mini project and share it",
      ],
      outcome: "Takeaway: a small product built by the learner.",
      cta: "Open lesson",
    },
    {
      slug: "digital-technology",
      title: "Digital technology",
      label: "DIGITAL SKILLS",
      image: "lesson-digital",
      intro: "Use digital tools to learn, collaborate and handle everyday work.",
      topics: [
        "Create documents, spreadsheets and presentations",
        "Store, share and collaborate online",
        "Practice digital safety and responsible AI use",
      ],
      outcome: "Takeaway: a tidy digital learning kit that is easy to reuse and share.",
      cta: "Open lesson",
    },
  ],
  zh: [
    {
      slug: "programming",
      title: "编程实践",
      label: "代码工坊",
      image: "lesson-programming",
      intro: "从动手开始：把一个小问题变成可运行的程序。",
      topics: ["将问题拆解为清晰步骤", "编写、运行并调试代码", "完成并分享一个迷你项目"],
      outcome: "成果：由学习者亲手完成的小作品。",
      cta: "查看课程",
    },
    {
      slug: "digital-technology",
      title: "数字技术",
      label: "数字技能",
      image: "lesson-digital",
      intro: "运用数字工具学习、协作并处理日常工作。",
      topics: ["制作文档、表格与演示文稿", "在线保存、分享与协作", "学习数字安全与负责任地使用AI"],
      outcome: "成果：一套整洁、易用且方便分享的数字学习资料。",
      cta: "查看课程",
    },
  ],
} as const;

export type TeachingStudyLanguage = keyof typeof teachingStudies;
export type TeachingStudy = (typeof teachingStudies)[TeachingStudyLanguage][number];
