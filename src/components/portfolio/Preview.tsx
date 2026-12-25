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
  Database,
} from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
export default function Preview({
  id,
  language,
  blocked,
}: {
  id: string;
  language: Language;
  blocked: boolean;
}) {
  const t = translator(language);
  const [step, set] = useState(0),
    [paused, pause] = useState(false);
  const [answer, answerWith] = useState("");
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
    quiz: ["SELECT ___ FROM users", "COUNT(*)", "SELECT COUNT(*) FROM users"],
  };
  return (
    <div ref={ref} className={"demo demo-" + id}>
      <div>
        <span>● {t("Mô phỏng", "Demo", "演示")}</span>
        <button
          aria-label={paused ? t("Phát", "Play", "播放") : t("Tạm dừng", "Pause", "暂停")}
          onClick={() => {
            answerWith("");
            pause(!paused);
          }}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      {id === "quiz" ? (
        <div className="sqlDemo">
          <strong>
            {t("Đếm số dòng", "Count rows", "统计行数")} · SELECT {answer || "___"} FROM users
          </strong>
          <span>
            {["COUNT(*)", "MAX(id)"].map((value) => (
              <button
                key={value}
                aria-pressed={answer === value}
                onClick={() => {
                  pause(true);
                  answerWith(value);
                }}
              >
                {value}
              </button>
            ))}
          </span>
          <span aria-live="polite">
            {answer
              ? answer === "COUNT(*)"
                ? t("Chính xác", "Correct", "正确")
                : t("Thử lại", "Try again", "再试一次")
              : ["users", "users · 3", "users · 3 rows"][step]}
          </span>
        </div>
      ) : (
        <button className="scene" onClick={next} title={t("Bước tiếp", "Next step", "下一步")}>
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
          ) : id === "video" ? (
            <span className="film" style={{ backgroundPosition: step * 50 + "% center" }}>
              <Play size={21} />
              <i style={{ width: step * 45 + 8 + "%" }} />
            </span>
          ) : (
            <>
              <Database />
              {step === 2 ? <Check /> : "SQL"}
            </>
          )}
          <strong key={step}>
            {labels[id][step]} <ArrowRight size={13} />
          </strong>
        </button>
      )}
    </div>
  );
}
