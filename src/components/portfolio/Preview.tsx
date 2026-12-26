import { useState } from "react";
import { Trophy, Timer } from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
export default function QuizCover({ language }: { language: Language }) {
  const t = translator(language);
  const [start, begin] = useState(0);
  const [score, finish] = useState<number | null>(null);
  const board = [
    { name: "An", ms: 2450 },
    { name: "Minh", ms: 3820 },
  ];
  if (score !== null && score >= 0) board.push({ name: t("Bạn", "You", "你"), ms: score });
  else board.push({ name: "Linh", ms: 5160 });
  board.sort((a, b) => a.ms - b.ms);
  return (
    <div className="demo demo-quiz">
      <header>
        <Trophy size={15} />
        {start
          ? t("Trắc nghiệm SQL", "SQL quiz", "SQL 测验")
          : t("Bảng thành tích", "Leaderboard", "排行榜")}
        <span>{t("Mô phỏng", "Demo", "演示")}</span>
      </header>
      {start ? (
        <section className="quizQuestion">
          <b>{t("Hàm nào đếm số dòng?", "Which function counts rows?", "哪个函数统计行数？")}</b>
          <span>
            {["COUNT(*)", "MAX(id)"].map((value, i) => (
              <button
                key={value}
                onClick={() => {
                  finish(i ? -1 : Math.round(performance.now() - start));
                  begin(0);
                }}
              >
                {value}
              </button>
            ))}
          </span>
        </section>
      ) : (
        <>
          <ol>
            {board.map(({ name, ms }, i) => (
              <li key={name}>
                <b>{i + 1}</b>
                {name}
                <time>{(ms / 1000).toFixed(2)} s</time>
              </li>
            ))}
          </ol>
          <button className="race" onClick={() => begin(performance.now())}>
            <Timer size={16} />
            {score === null
              ? t("Thi thử", "Try quiz", "试答")
              : score < 0
                ? t("Sai · Thử lại", "Retry", "答错了 · 重试")
                : t("Đúng · Thi lại", "Correct · Retry", "正确 · 重试")}
          </button>
        </>
      )}
    </div>
  );
}
