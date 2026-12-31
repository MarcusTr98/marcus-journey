import { CardRail } from "./CardRail";
import { PhoneMockup } from "./PhoneMockup";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Download, Maximize2, X } from "lucide-react";
import { translator, type portfolio } from "@/data/portfolio";
import type { Language } from "@/types";
import TechLogo from "./TechLogo";
import "./showcase.css";

import { projectMedia } from "@/data/projects/media";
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
export function action(p: Product, language: Language) {
  const t = translator(language);
  if (p.action === "visit") return t("Trải nghiệm", "Explore app", "体验应用");
  return p.action === "download"
    ? t("Tải ứng dụng", "Download app", "下载应用")
    : p.action === "learn"
      ? t("Trải nghiệm", "Start learning", "开始学习")
      : t("Xem bản demo", "View demo", "查看演示");
}
export function Showcase({ projects, language }: { projects: Product[]; language: Language }) {
  const t = translator(language);
  const items = projects.filter((p) => p.featured);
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
        const desktop = p.action === "download";
        const { cover: src, card } = projectMedia(p);
        return (
          <article className={"tile showcase " + id} key={id}>
            <a className="project productLink" href={"/" + language + "/work/" + id}>
              <div className="productArt">
                <span className="displayShell">
                  <Image src={card} priority={p === items[0]} alt="" fill unoptimized />
                </span>
                <PhoneMockup project={p} compact />
              </div>
              <div className="productCopy">
                <small>{p.badge ?? p.group + " · " + p.date}</small>{" "}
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
              {p.url ? (
                <a className="cta" href={p.url} target="_blank" rel="noopener noreferrer">
                  {desktop ? <Download size={16} /> : <ArrowUpRight size={17} />}
                  {action(p, language)}
                </a>
              ) : (
                <a className="cta" href={"/" + language + "/work/" + id}>
                  {t("Xem chi tiết", "View project", "项目详情")}
                </a>
              )}
              <span>Marcus Tran · {desktop ? "Desktop" : "Full-stack"}</span>
            </div>
          </article>
        );
      })}
    </CardRail>
  );
}
