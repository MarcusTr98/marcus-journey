import type { ProjectDefinition } from "./types";
const project: ProjectDefinition = (t) => ({
  id: "mastery",
  title: "GitHub Mastery",
  category: "community",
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
  cardImage: "card.webp",
  badge: "Web · GitHub Pages",
  embed: true,
  action: "learn",
  role: t("Biên soạn học liệu số", "Digital learning author", "数字教材编写"),
  mobileCard: "card.webp",
  mobile: [
    t("Trang chủ", "Home", "首页"),
    t("Lộ trình", "Learning path", "学习路径"),
    t("Thực hành", "Practice", "实践"),
  ],
});
export default project;
