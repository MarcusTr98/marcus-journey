import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
import { Zoom } from "./Showcase";
import type { Project } from "@/data/projects/types";
export function Gallery({ project, language }: { project: Project; language: Language }) {
  const { id, title, gallery: shots = [] } = project;
  const t = translator(language);
  const [index, set] = useState(0),
    touch = useRef([0, 0]);
  const move = (delta: number) => set((i) => (i + delta + shots.length) % shots.length);
  const path = "/products/" + id + "/",
    src = path + index + ".webp",
    alt = title + " · " + shots[index];
  return (
    <section
      className="gallery"
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          e.stopPropagation();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <figure
        className="detailImage"
        onTouchStart={(e) => {
          const a = e.touches[0];
          touch.current = [a.clientX, a.clientY];
        }}
        onTouchEnd={(e) => {
          const a = e.changedTouches[0],
            dx = a.clientX - touch.current[0],
            dy = a.clientY - touch.current[1];
          if (!e.touches.length && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4)
            move(dx > 0 ? -1 : 1);
        }}
      >
        <Image src={src} alt={alt} width={1440} height={900} unoptimized priority />
        <Zoom src={src} title={alt} language={language} />
      </figure>
      <div className="galleryNav">
        <button aria-label={t("Ảnh trước", "Previous image", "上一张")} onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        {shots.map((label, i) => (
          <button key={label} aria-label={label} aria-pressed={i === index} onClick={() => set(i)}>
            <Image src={path + i + "-small.webp"} width={240} height={150} alt="" unoptimized />
          </button>
        ))}
        <button aria-label={t("Ảnh sau", "Next image", "下一张")} onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="galleryCaption">
        <span aria-live="polite">
          {index + 1}/{shots.length} · {shots[index]}
        </span>
        {project.sampleData !== false && (
          <span>
            {t("Ảnh chụp với dữ liệu mẫu", "Screenshots with sample data", "截图使用示例数据")}
          </span>
        )}
      </div>
    </section>
  );
}
