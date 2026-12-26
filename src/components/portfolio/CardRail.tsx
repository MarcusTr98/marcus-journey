import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Hand, Play, Pause } from "lucide-react";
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
  kind: "featured" | "academic" | "production";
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
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduce, setReduce] = useState(true);
  const controls = range.first > 0 || range.last < count - 1;
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(media.matches);
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.3),
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, [count]);
  useEffect(() => {
    if (!controls || reduce || paused || hover || focused || !inView) return;
    const timer = setInterval(() => {
      const el = rail.current;
      if (
        !el ||
        document.hidden ||
        document.querySelector("dialog[open],[role=dialog]") ||
        el.matches(":active")
      )
        return;
      const next = el.children[range.last >= count - 1 ? 0 : range.first + 1] as
        HTMLElement | undefined;
      if (next)
        el.scrollTo({
          left: next.offsetLeft - (el.children[0] as HTMLElement).offsetLeft,
          behavior: "smooth",
        });
    }, 6000);
    return () => clearInterval(timer);
  }, [count, controls, range, paused, hover, focused, reduce, inView]);
  if (!count) return null;
  const end = range.last === count - 1;
  const move = (delta: number) => {
    const el = rail.current;
    if (!el) return;
    const next = el.children[range.first + delta] as HTMLElement | undefined;
    if (next) el.scrollTo({ left: next.offsetLeft - (el.children[0] as HTMLElement).offsetLeft });
  };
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
      <div
        className="railBody"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onFocusCapture={(e) => setFocused(!(e.target as HTMLElement).closest(".railPause"))}
        onBlurCapture={() => setFocused(false)}
        onTouchStart={(e) => {
          if (!(e.target as HTMLElement).closest(".railPause")) setPaused(true);
        }}
      >
        {controls && !reduce && (
          <button
            type="button"
            className="railPause"
            aria-label={
              paused
                ? t("Tự chuyển thẻ", "Start slideshow", "自动轮播")
                : t("Dừng tự chuyển", "Pause slideshow", "暂停轮播")
            }
            onClick={() => setPaused((v) => !v)}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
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
        {controls && (
          <div
            className="railHint"
            data-end={end}
            data-animate={inView && !paused && !focused && !hover && !reduce}
          >
            <span>
              {range.first + 1}
              {range.last > range.first && "–" + (range.last + 1)} / {count}
            </span>
            <div aria-hidden>
              {Array.from({ length: count }, (_, i) => (
                <i key={i} data-visible={i >= range.first && i <= range.last} />
              ))}
            </div>
            <span className="swipeHint">
              <Hand aria-hidden size={16} />
              {end
                ? t("Vuốt sang phải", "Swipe right", "向右滑动")
                : t("Vuốt sang trái", "Swipe left", "向左滑动")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
