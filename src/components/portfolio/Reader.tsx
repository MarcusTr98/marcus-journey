import { useState, useEffect, useRef } from "react";
import { ArrowUp, ArrowLeft, ArrowRight } from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
export default function Reader({
  language,
  ids,
  id,
}: {
  language: Language;
  ids: string[];
  id: string;
}) {
  const [headings, set] = useState<HTMLElement[]>([]),
    [active, mark] = useState(0);
  const t = translator(language),
    touch = useRef<number[]>([]);
  useEffect(() => {
    const article = document.querySelector(".detail")!,
      frame = article.querySelector<HTMLIFrameElement>(".kaizenReport");
    function collect() {
      set(
        Array.from((frame?.contentDocument || article).querySelectorAll<HTMLElement>("h2")).filter(
          (el) => el.offsetHeight,
        ),
      );
    }
    collect();
    frame?.addEventListener("load", collect);
    return () => frame?.removeEventListener("load", collect);
  }, []);
  useEffect(() => {
    const top = (el: HTMLElement) =>
      el.getBoundingClientRect().top +
      (el.ownerDocument.defaultView?.frameElement?.getBoundingClientRect().top || 0);
    const sync = () => mark(Math.max(0, headings.filter((el) => top(el) <= 175).length - 1));
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [headings]);
  const link = (d: number) =>
    "/" + language + "/work/" + ids[(ids.indexOf(id) + ids.length + d) % ids.length];
  return (
    <aside
      className="tools reader"
      onTouchStart={(e) => {
        touch.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current[0];
        if (
          Math.abs(dx) > 80 &&
          Math.abs(dx) > 2 * Math.abs(e.changedTouches[0].clientY - touch.current[1])
        )
          location.assign(link(dx < 0 ? 1 : -1));
      }}
    >
      <a aria-label={t("Bài trước", "Previous article", "上一篇")} href={link(-1)}>
        <ArrowLeft />
      </a>
      {headings.length > 0 && (
        <select
          aria-label={t("Mục lục", "Contents", "目录")}
          value={active}
          onChange={(e) => {
            const el = headings[+e.target.value];
            scrollBy({
              top:
                el.getBoundingClientRect().top +
                (el.ownerDocument.defaultView?.frameElement?.getBoundingClientRect().top || 0) -
                144,
            });
          }}
        >
          {headings.map((el, i) => (
            <option key={i} value={i}>
              {i + 1}. {el.textContent}
            </option>
          ))}
        </select>
      )}
      <a aria-label={t("Bài tiếp", "Next article", "下一篇")} href={link(1)}>
        <ArrowRight />
      </a>
      <button aria-label={t("Đầu trang", "Top", "顶部")} onClick={() => scrollTo(0, 0)}>
        <ArrowUp />
      </button>
    </aside>
  );
}
