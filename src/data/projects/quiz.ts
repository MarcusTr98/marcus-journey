import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "quiz",
  title: "SQL Master Quiz",
  date: t("Trong thời gian học FPT", "During studies at FPT", "在 FPT 就读期间"),
  category: "academic",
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
  repository: "https://github.com/MarcusTr98/Quiz-clb-sql",
  coverIndex: 2,
  gallery: [
    t("Làm bài", "Quiz", "答题"),
    t("Tham gia", "Join", "参与"),
    t("Kết quả", "Results", "成绩"),
    t("Ôn tập", "Review", "复习"),
  ],
  mobileCard: "card.webp",
  mobile: [
    t("Làm bài", "Quiz", "答题"),
    t("Kết quả", "Result", "成绩"),
    t("Ôn tập", "Review", "复习"),
  ],
  challenge: t(
    "Khi hai người cùng số câu đúng, bảng xếp hạng cần một tiêu chí phụ. Tôi dùng thời gian hoàn thành để phân hạng các lượt thi bằng điểm.",
    "Tied scores needed a predictable ranking. Completion time breaks ties between attempts with the same number of correct answers.",
    "答对题数相同时，我按完成时间排列名次。",
  ),
  architecture: [
    t("Ứng dụng web kết nối Firebase", "Firebase-backed web app", "Firebase 网页应用"),
    [
      ["Monitor", t("Giao diện", "Interface", "界面"), ["Vue 3"]],
      [
        "Blocks",
        t("Xử lý bài thi trên trình duyệt", "Quiz logic in the browser", "浏览器答题逻辑"),
        ["JavaScript"],
      ],
      [
        "Database",
        t("Dữ liệu thi & bảng xếp hạng", "Quiz data & leaderboard", "答题数据与排名"),
        ["Firebase"],
      ],
      ["Server", t("Công cụ đóng gói", "Build tooling", "构建工具"), ["Vite"]],
    ],
  ],
});
export default project;
