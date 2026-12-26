import { CardRail } from "./CardRail";
import { PhoneMockup } from "./PhoneMockup";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Download, Maximize2, X } from "lucide-react";
import { translator, type portfolio } from "@/data/portfolio";
import type { Language } from "@/types";
import TechLogo from "./TechLogo";
import "./showcase.css";

export const featured = ["response", "tasks", "sentry", "mastery"];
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
export function responseShots(language: Language) {
  const t = translator(language);
  return [
    t("Bản đồ chung", "Public map", "公共地图"),
    t("Cổng thông tin", "Citizen portal", "居民门户"),
    t("Báo tình trạng", "Status report", "状态上报"),
    t("Điểm sơ tán", "Evacuation sites", "疏散点"),
  ];
}
export function Showcase({ projects, language }: { projects: Product[]; language: Language }) {
  const t = translator(language);
  const items = featured.flatMap((id) => projects.filter((p) => p.id === id));
  return (
    <CardRail
      kind="featured"
      key={items.map((p) => p.id).join()}
      title={t("Sản phẩm nổi bật", "Featured products", "精选产品")}
      language={language}
      count={items.length}
    >
      {items.map((p) => {
        const id = p.id;
        const desktop = id === "tasks" || id === "sentry";
        const src = id === "response" ? "/products/response/0.webp" : "/products/" + id + ".webp";
        return (
          <article className={"tile showcase " + id} key={id}>
            <a className="project productLink" href={"/" + language + "/work/" + id}>
              <div className="productArt">
                <span className="displayShell">
                  <Image
                    src={
                      id === "response"
                        ? "/products/response/map-card.webp"
                        : "/products/" + id + "-card.webp"
                    }
                    priority={id === "response"}
                    alt=""
                    fill
                    unoptimized
                  />
                </span>
                <PhoneMockup id={id} compact />
              </div>
              <div className="productCopy">
                <small>
                  {desktop
                    ? id === "tasks"
                      ? "Windows · Beta"
                      : "Windows · 2.3"
                    : id === "mastery"
                      ? "Web · GitHub Pages"
                      : "Web · " + t("Bản trình diễn", "Demo", "演示版")}
                </small>
                <h3>
                  {p.title}
                  <ArrowUpRight size={21} />
                </h3>
                <p>{p.intro}</p>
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
            <Zoom src={src} title={p.title} language={language} />{" "}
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
    </CardRail>
  );
}
