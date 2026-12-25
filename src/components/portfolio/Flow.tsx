import { useState, useEffect } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { Language } from "@/types";
import { translator, type portfolio } from "@/data/portfolio";
import TechLogo from "./TechLogo";

export type Project = ReturnType<typeof portfolio>["projects"][number];
// Representative paths use indices into the project's published stack.
const paths: Record<string, number[][]> = {
  tasks: [
    [1, 0, 4],
    [4, 0, 7],
  ],
  sentry: [
    [5, 4, 2],
    [4, 0, 3],
  ],
  response: [
    [3, 1, 2],
    [2, 1, 4],
  ],
  mastery: [
    [0, 1, 2],
    [2, 0, 3],
  ],
  store: [
    [2, 1, 3],
    [2, 1, 6],
  ],
  electronics: [
    [2, 1, 3],
    [3, 1, 6],
  ],
  video: [
    [2, 1, 3],
    [3, 4, 2],
  ],
  quiz: [
    [0, 1, 2],
    [2, 1, 0],
  ],
};
export function Flow({ p, language }: { p: Project; language: Language }) {
  const t = translator(language);
  const [mode, select] = useState(0),
    [step, set] = useState(0),
    [running, play] = useState(false);
  const flows: Record<string, string[][]> = {
    tasks: [
      ["Giao việc", "Assign", "分配"],
      ["Xuất báo cáo", "Export", "导出"],
    ],
    sentry: [
      ["Nhận diện USB", "Detect USB", "检测 USB"],
      ["Thông báo", "Notify", "通知"],
    ],
    response: [
      ["Gửi vị trí", "Send location", "发送位置"],
      ["Cập nhật", "Updates", "更新"],
    ],
    mastery: [
      ["Đọc bài", "Read", "阅读"],
      ["Xuất bản", "Publish", "发布"],
    ],
    store: [
      ["Đặt hàng", "Order", "下单"],
      ["Tư vấn AI", "AI advice", "AI 导购"],
    ],
    electronics: [
      ["Đặt hàng", "Order", "下单"],
      ["Thống kê", "Analytics", "统计"],
    ],
    video: [
      ["Gửi yêu cầu", "Request", "请求"],
      ["Danh sách phim", "List videos", "视频列表"],
    ],
    quiz: [
      ["Gửi đáp án", "Submit", "提交"],
      ["Xem điểm", "Score", "成绩"],
    ],
  };
  const roles = [
    t("Đầu vào", "Input", "输入"),
    t("Xử lý", "Processing", "处理"),
    t("Đích đến", "Destination", "目标"),
  ];
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (step < 2) set(step + 1);
      else play(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [running, step]);
  return (
    <div className="flow">
      <div className="tools">
        {flows[p.id].map((labels, i) => (
          <button
            key={i}
            aria-pressed={mode === i}
            onClick={() => {
              select(i);
              set(0);
              play(false);
            }}
          >
            {labels[{ vi: 0, en: 1, zh: 2 }[language]]}
          </button>
        ))}
      </div>
      <div className={"nodes" + (running ? " playing" : "")}>
        {paths[p.id][mode].map((index, i) => {
          const name = p.stack[index];
          return (
            <button
              key={i}
              title={roles[i] + " · " + name}
              aria-pressed={i === step}
              onClick={() => {
                play(false);
                set(i);
              }}
            >
              <TechLogo name={name} />
              {name}
              <small>{roles[i]}</small>
            </button>
          );
        })}
      </div>
      <div className="tools">
        <button
          onClick={() => {
            if (step === 2) set(0);
            play(!running);
          }}
        >
          {running ? <Pause /> : <Play />}
          {running ? t("Dừng", "Pause", "暂停") : t("Chạy", "Play", "播放")}
        </button>
        <button
          aria-label={t("Chạy lại", "Replay", "重播")}
          onClick={() => {
            set(0);
            play(true);
          }}
        >
          <RotateCcw />
        </button>
        <span aria-live="polite">
          {step + 1}/3 · {roles[step]}
        </span>
      </div>
    </div>
  );
}
export function Compare({
  language,
  steps,
  metric,
}: {
  language: Language;
  steps?: string[];
  metric?: string;
}) {
  const t = translator(language),
    [split, set] = useState(100),
    [sample, change] = useState(0),
    [custom, edit] = useState("");
  const before = t("Trước", "Before", "之前"),
    after = t("Sau", "After", "之后");
  const examples = [
    t("Báo cáo ca", "Shift report", "班次报告"),
    t("Kiểm tra máy", "Machine check", "检查设备"),
  ];
  const manual = [
    t("Gửi tin nhắn", "Message", "发送消息"),
    t("Hỏi tiến độ", "Ask for updates", "询问进度"),
    t("Tổng hợp tay", "Compile manually", "手动汇总"),
  ];
  const digital = [
    t("Giao qua LAN", "Assign via LAN", "局域网分配"),
    t("Nhắc hạn", "Reminder", "提醒"),
    sample
      ? t("Duyệt kết quả", "Review result", "审核结果")
      : t("Xuất báo cáo", "Export report", "导出报告"),
  ];
  return (
    <section className="compare">
      {!steps && (
        <div className="tools">
          {examples.map((name, i) => (
            <button
              key={name}
              aria-pressed={sample === i}
              onClick={() => {
                change(i);
                edit("");
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {!steps && (
        <input
          className="sampleText"
          type="text"
          maxLength={48}
          aria-label={t("Việc mẫu", "Sample task", "示例任务")}
          placeholder={examples[sample]}
          value={custom}
          onChange={(e) => edit(e.target.value)}
        />
      )}
      <div className="contrast" key={sample}>
        {[before, after].map((label, i) => (
          <div
            key={label}
            style={i ? { clipPath: "inset(0 " + (100 - split) + "% 0 0)" } : undefined}
          >
            <strong>
              {label} ·{" "}
              {steps
                ? i
                  ? metric
                  : metric === "15 → 7"
                    ? "15"
                    : "100%"
                : custom || examples[sample]}
            </strong>
            {steps ? (
              <span>{steps[i ? 2 : 0]}</span>
            ) : (
              (i ? digital : manual).map((s, j) => (
                <span key={s} style={{ animationDelay: j * 130 + "ms" }}>
                  {j + 1}. {s}
                </span>
              ))
            )}
          </div>
        ))}
        <i style={{ left: split + "%" }} />
      </div>
      <input
        aria-label={before + " / " + after}
        type="range"
        value={split}
        onChange={(e) => set(+e.target.value)}
      />
      <div className="tools">
        <button onClick={() => set(0)}>{before}</button>
        <button onClick={() => set(100)}>{after}</button>
      </div>
    </section>
  );
}
