import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { translator, type portfolio } from "@/data/portfolio";
import type { Language } from "@/types";
import TechLogo from "./TechLogo";

export default function ProjectRail({
  language,
  work,
  projects,
  showTitle,
}: {
  language: Language;
  work: string;
  projects: ReturnType<typeof portfolio>["projects"];
  showTitle: boolean;
}) {
  const t = translator(language);
  const rail = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 0, last: 0 });
  const count = projects.length;
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    function update() {
      const track = rail.current;
      if (!track) return;
      const start = track.getBoundingClientRect().left;
      const visible = Array.from(track.children)
        .map((child) => child.getBoundingClientRect())
        .map((r) => r.left + r.width / 2 - start);
      const first = visible.findIndex((x) => x >= 0),
        last = visible.filter((x) => x < track.clientWidth).length - 1;
      setRange((prev) => (prev.first === first && prev.last === last ? prev : { first, last }));
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [count]);
  if (!count) return null;
  const move = (delta: number) => {
    const el = rail.current;
    if (!el) return;
    const next = el.children[range.first + delta] as HTMLElement | undefined;
    if (next) el.scrollTo({ left: next.offsetLeft });
  };
  const title = t("Các dự án khác", "More projects", "其他项目");
  const controls = range.first > 0 || range.last < count - 1;
  return (
    <div className="projectRail" role="region" aria-label={title}>
      {(showTitle || controls) && (
        <div className="railHeading">
          {showTitle && (
            <h2 className="moreWork">
              {title}
              <span>.</span>
            </h2>
          )}
          {controls && (
            <div className="railActions">
              <span aria-live="polite">
                {range.first + 1}
                {range.last !== range.first && "–" + (range.last + 1)} / {count}
              </span>
              <button
                type="button"
                disabled={range.first === 0}
                aria-label={t("Dự án trước", "Previous project", "上一个项目")}
                onClick={() => move(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                disabled={range.last === count - 1}
                aria-label={t("Dự án tiếp theo", "Next project", "下一个项目")}
                onClick={() => move(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      )}
      <div className="cards" ref={rail}>
        {projects.map((p) => (
          <a className="tile project" key={p.id} href={work + p.id}>
            <div className={`productArt ${p.id}`}>
              <Image
                className="projectCover"
                src={`/products/${p.id}/0-small.webp`}
                alt=""
                fill
                unoptimized
              />
            </div>
            <div className="productCopy">
              <small>
                {p.group} · {p.date}
              </small>
              <h3>
                {p.title}
                <ArrowUpRight size={21} />
              </h3>
              <p>{p.intro}</p>
              <div className="tags">
                {p.stack.slice(0, 4).map((s) => (
                  <span key={s}>
                    <TechLogo name={s} />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
