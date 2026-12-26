import { useEffect, useRef, useState } from "react";
import {
  Check,
  Pause,
  Play,
  ShieldCheck,
  Usb,
  MapPin,
  GitBranch,
  ShoppingBag,
  Monitor,
  ArrowRight,
  Trophy,
  Timer,
} from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
type PreviewProps = { id: string; language: Language; blocked: boolean; interactive?: boolean };
function QuizCover({ language, interactive }: PreviewProps) {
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
          {interactive && (
            <button className="race" onClick={() => begin(performance.now())}>
              <Timer size={16} />
              {score === null
                ? t("Thi thử", "Try quiz", "试答")
                : score < 0
                  ? t("Sai · Thử lại", "Retry", "答错了 · 重试")
                  : t("Đúng · Thi lại", "Correct · Retry", "正确 · 重试")}
            </button>
          )}
        </>
      )}
    </div>
  );
}
export default function Preview(props: PreviewProps) {
  return props.id === "quiz" ? <QuizCover {...props} /> : <Scene {...props} />;
}
function Scene({ id, language, blocked, interactive }: PreviewProps) {
  const Surface = interactive ? "button" : "span";
  const t = translator(language);
  const [step, set] = useState(0),
    [paused, pause] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (paused || blocked) return;
    const media = matchMedia("(prefers-reduced-motion:reduce), (update: slow)");
    let visible = false,
      timer: number | undefined;
    const update = () => {
      clearInterval(timer);
      if (visible && !document.hidden && !media.matches)
        timer = window.setInterval(() => set((n) => (n + 1) % 3), 3200);
    };
    const observer = new IntersectionObserver(
      ([e]) => {
        visible = e.intersectionRatio >= 0.35;
        update();
      },
      { threshold: 0.35 },
    );
    observer.observe(ref.current!);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();

      clearInterval(timer);
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [paused, blocked]);
  const next = () => {
    pause(true);
    set((step + 1) % 3);
  };
  const labels: Record<string, string[]> = {
    tasks: [
      t("Đã giao", "Assigned", "已分配"),
      t("Đang làm", "In progress", "进行中"),
      t("Hoàn tất", "Done", "完成"),
    ],
    sentry: [
      t("Đang theo dõi", "Monitoring", "监控中"),
      t("Phát hiện USB", "USB detected", "发现 USB"),
      t("Đã ghi nhật ký", "Logged", "已记录"),
    ],
    response: [
      t("Tiếp nhận", "Report", "接报"),
      t("Điều đội", "Dispatch", "调度"),
      t("Đã đến", "Arrived", "到达"),
    ],
    mastery: ["git switch -c demo", "git commit -m 'UI'", "git switch main && git merge demo"],
    store: [
      t("Tìm máy học tập", "Study laptop", "学习电脑"),
      t("AI gợi ý laptop", "AI suggests a laptop", "AI 推荐笔记本"),
      t("Thêm vào giỏ", "Add to bag", "加入购物袋"),
    ],
    electronics: ["8 GB · 256 GB", "16 GB · 512 GB", "32 GB · 1 TB"],
    video: ["00:00", "00:15", "00:30"],
  };
  return (
    <div ref={ref} className={"demo demo-" + id}>
      <div>
        <span>● {t("Mô phỏng", "Demo", "演示")}</span>
        {interactive && (
          <button
            aria-label={paused ? t("Phát", "Play", "播放") : t("Tạm dừng", "Pause", "暂停")}
            onClick={() => {
              pause(!paused);
            }}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}
      </div>
      <Surface
        className="scene"
        onClick={interactive ? next : undefined}
        title={interactive ? t("Bước tiếp", "Next step", "下一步") : undefined}
      >
        {id === "tasks" ? (
          <span className="board">
            {[0, 1, 2].map((i) => (
              <i key={i} />
            ))}
            <b style={{ left: step * 33.33 + "%" }}>{step === 2 ? <Check size={15} /> : "#07"}</b>
          </span>
        ) : id === "response" ? (
          <span className="mapDemo">
            <i style={{ width: (step + 1) * 26 + "%" }} />
            <MapPin size={20} />
          </span>
        ) : id === "sentry" ? (
          <span className="secure">{step === 1 ? <Usb /> : <ShieldCheck />}</span>
        ) : id === "mastery" ? (
          <>
            <GitBranch />
            <svg width="126" height="40" aria-hidden>
              <path
                d="M6 30H120M25 30Q38 30 44 10H80Q90 30 102 30"
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
              />
              {[6, 44, 80, 102].map((x, i) => (
                <circle
                  key={x}
                  cx={x}
                  cy={i === 1 || i === 2 ? 10 : 30}
                  r="5"
                  fill={step + 1 >= i ? "currentColor" : "var(--edge)"}
                />
              ))}
            </svg>
          </>
        ) : id === "store" ? (
          <span className="bag">
            <ShoppingBag />
            {["?", "✦", "+1"][step]}
          </span>
        ) : id === "electronics" ? (
          <>
            <Monitor size={38} />
            <span className="ram">
              {[1, 2, 3].map((i) => (
                <i key={i} style={{ opacity: i <= step + 1 ? 1 : 0.2 }} />
              ))}
            </span>
          </>
        ) : (
          <span className="film" style={{ backgroundPosition: step * 50 + "% center" }}>
            <Play size={21} />
            <i style={{ width: step * 45 + 8 + "%" }} />
          </span>
        )}
        <strong key={step}>
          {labels[id][step]} {interactive && <ArrowRight size={13} />}
        </strong>
      </Surface>
    </div>
  );
}
