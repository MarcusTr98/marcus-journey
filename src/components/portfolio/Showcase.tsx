import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Download, Maximize2, X } from "lucide-react";
import { translator, type portfolio } from "@/data/portfolio";
import type { Language } from "@/types";
import TechLogo from "./TechLogo";
import "./showcase.css";

export const featured = ["tasks", "response", "sentry", "mastery"];
export function Zoom({
  src,
  title,
  language,
  portrait = false,
}: {
  src: string;
  title: string;
  language: Language;
  portrait?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const t = translator(language);
  return (
    <>
      <button
        type="button"
        className={portrait ? "portraitZoom" : "shotZoom"}
        aria-label={t("Phóng to ", "Enlarge ", "放大") + title}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {portrait && <Image src={src} width={921} height={921} alt={title} unoptimized />}
        <Maximize2 size={16} />
      </button>
      {open && (
        <dialog
          onClose={() => setOpen(false)}
          ref={(node) => {
            if (node && !node.open) node.showModal();
          }}
          className="imageViewer"
          aria-label={title}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          <Image
            src={src}
            width={portrait ? 921 : 1440}
            height={portrait ? 921 : 900}
            unoptimized
            alt={title}
          />
          <button
            onClick={(e) => e.currentTarget.closest("dialog")?.close()}
            aria-label={t("Đóng", "Close", "关闭")}
          >
            <X />
          </button>
        </dialog>
      )}
    </>
  );
}

type Product = ReturnType<typeof portfolio>["projects"][number];
export function action(id: string, language: Language) {
  const t = translator(language);
  return id === "response"
    ? t("Xem bản demo", "View demo", "查看演示")
    : id === "mastery"
      ? t("Trải nghiệm", "Start learning", "开始学习")
      : t("Tải ứng dụng", "Download app", "下载应用");
}
export function Showcase({ projects, language }: { projects: Product[]; language: Language }) {
  const t = translator(language);
  return (
    <div className="showGrid">
      {featured.map((id) => {
        const p = projects.find((item) => item.id === id);
        if (!p) return null;
        const desktop = id === "tasks" || id === "sentry";
        const src = "/products/" + id + ".webp";
        return (
          <article className={"tile showcase " + id} key={id}>
            <a className="project productLink" href={"/" + language + "/work/" + id}>
              <div className="productArt">
                <Image src={"/products/" + id + "-card.webp"} alt="" fill unoptimized />
              </div>
              <div className="productCopy">
                <small>
                  {desktop
                    ? id === "tasks"
                      ? "Windows · Beta"
                      : "Windows"
                    : id === "mastery"
                      ? "Web · GitHub Pages"
                      : "Web · " + t("Bản trình diễn", "Demo", "演示版")}
                </small>
                <h3>
                  {p.title}
                  <ArrowUpRight size={21} />
                </h3>
                <p>
                  {id === "tasks"
                    ? t(
                        "Giao việc qua Zalo, quản lý phải đọc lại từng tin để biết ai đã nhận. Tôi xây bảng công việc dùng chung qua mạng LAN, ngay cả khi không có Internet.",
                        "Managers had to search Zalo chats to see who accepted each task. I built a shared task board that runs on a local network without internet access.",
                        "主管曾需要翻查 Zalo 消息才能确认谁已接单。我开发了无需互联网即可在局域网使用的共享任务看板。",
                      )
                    : p.intro}
                </p>
                <div className="tags">
                  {p.stack.slice(0, 3).map((name) => (
                    <span key={name}>
                      <TechLogo name={name} />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </a>
            {id === "tasks" && <TaskDemo language={language} />}
            <Zoom src={src} title={p.title} language={language} />
            <div className="productActions">
              <a className="cta" href={p.url} target="_blank" rel="noopener noreferrer">
                {desktop ? <Download size={16} /> : <ArrowUpRight size={17} />}
                {action(id, language)}
              </a>
              <span>Marcus Tran · {desktop ? "Desktop" : "Full-stack"}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function TaskDemo({ language }: { language: Language }) {
  const t = translator(language);
  const [step, setStep] = useState(0);
  const states = [
    [t("Chưa giao", "Unassigned", "待分配"), t("Giao cho An", "Assign to An", "分配给安")],
    [
      t("An · Chờ xác nhận", "An · Pending acceptance", "安 · 待确认"),
      t("Nhận việc", "Accept", "接单"),
    ],
    [
      t("An · Đang kiểm tra", "An · Checking", "安 · 检查中"),
      t("Báo hoàn thành", "Submit report", "提交完成报告"),
    ],
    [t("An · Chờ duyệt", "An · Awaiting review", "安 · 待审核"), t("Duyệt", "Approve", "批准")],
    [t("Đã duyệt ✓", "Approved ✓", "已批准 ✓"), t("Thử lại", "Replay", "重试")],
  ];
  return (
    <div className="taskDemo">
      <div>
        <small>{t("Mô phỏng", "Simulation", "模拟")} · LAN / 01</small>
        <b>{t("Kiểm tra máy đầu ca", "Check equipment at shift start", "班前设备检查")}</b>
      </div>
      <div role="status">
        {states[step][0]}
        <div className="steps" aria-hidden>
          {states.slice(1).map((_, i) => (
            <i key={i} data-done={i < step} />
          ))}
        </div>
      </div>
      <button className="cta" onClick={() => setStep((step + 1) % states.length)}>
        {states[step][1]} →
      </button>
    </div>
  );
}
