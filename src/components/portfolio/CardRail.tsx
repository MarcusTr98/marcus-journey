import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
export function CardRail({
  title,
  language,
  showTitle = false,
  children,
  count,
  kind,
}: {
  title: string;
  language: Language;
  showTitle?: boolean;
  children: ReactNode;
  count: number;
  kind: "featured" | "academic";
}) {
  const t = translator(language);
  const rail = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 0, last: 0 });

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
  const controls = range.first > 0 || range.last < count - 1;
  return (
    <div className={"projectRail " + kind} role="region" aria-label={title}>
      {showTitle && (
        <div className="railHeading">
          <h2 className="moreWork">
            {title}
            <span>.</span>
          </h2>
        </div>
      )}
      <div className="railBody">
        {controls && (
          <div className="railActions">
            <button
              type="button"
              disabled={range.first === 0}
              aria-label={t("Dự án trước", "Previous project", "上一个项目")}
              onClick={() => move(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              disabled={range.last === count - 1}
              aria-label={t("Dự án tiếp theo", "Next project", "下一个项目")}
              onClick={() => move(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
        <div className="cards" ref={rail}>
          {children}
        </div>
      </div>
    </div>
  );
}
