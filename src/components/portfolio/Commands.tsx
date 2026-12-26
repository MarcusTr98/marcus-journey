import { useEffect, useRef, useState, type ReactNode } from "react";
import { X, ArrowRight, ChevronsUpDown, Search } from "lucide-react";
import { useTheme } from "next-themes";
import type { Language } from "@/types";
import { portfolio } from "@/data/portfolio";
import { career } from "@/data/career";
import { profile } from "@/data/profile";
import { copy } from "@/data/copy";

function Panel({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    touch = useRef<number[]>([]);
  const [expanded, expand] = useState(false);
  useEffect(() => {
    const el = dialog.current!,
      from = document.activeElement;
    el.showModal();
    el.querySelector("input")?.focus();
    return () => {
      el.close();
      if (from instanceof HTMLElement) from.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={"explore" + (expanded ? " full" : "")}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onTouchStart={(e) => {
        const el = e.target as HTMLElement;
        touch.current =
          e.touches.length === 1 && !el.closest("input")
            ? [e.touches[0].clientX, e.touches[0].clientY, Number(!!el.closest(".panelTop"))]
            : [];
      }}
      onTouchEnd={(e) => {
        const [x, y, handle] = touch.current;
        if (x === undefined) return;
        const dx = e.changedTouches[0].clientX - x,
          dy = e.changedTouches[0].clientY - y;
        if (handle && Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) {
          if (dy > 110 || (dy > 0 && !expanded)) close();
          else expand(dy < 0);
        }
      }}
    >
      <div className="panelTop">
        <button className="snap" onClick={() => expand(!expanded)} aria-label="↕">
          <ChevronsUpDown />
        </button>
        <strong>{title}</strong>
        <button aria-label="Esc" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
export function Commands({
  language,
  nav,
  close,
  cv,
  chapter,
}: {
  language: Language;
  nav: string[][];
  close: () => void;
  cv: () => void;
  chapter?: (i: number, j: number) => void;
}) {
  const { t, projects, cases } = portfolio(language),
    { resolvedTheme, setTheme } = useTheme();
  const [q, query] = useState(""),
    [active, select] = useState(0);
  const base = "/" + language,
    search = t("Tìm kiếm", "Search", "搜索");
  const actions: { name: string; keywords?: string; run: () => void }[] = [
    ...nav.map(([id, name]) => ({ name, run: () => location.assign(base + "#" + id) })),
    { name: copy[language].cv, run: cv },
    { name: "Email · " + profile.email, run: () => location.assign("mailto:" + profile.email) },
    {
      name: t("Đổi sáng / tối", "Light / dark", "明暗切换"),
      run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    },
    ...projects.map((p) => ({
      name: p.title,
      keywords: p.stack.join(" "),
      run: () => location.assign(base + "/work/" + p.id),
    })),
    ...cases.map((p) => ({
      name: p.title,
      keywords: p.steps.join(" "),
      run: () => location.assign(base + "/work/" + p.id),
    })),
    ...Object.values(career(language)).flatMap((rows, i) =>
      rows.map(([, name, text], j) => ({
        name,
        keywords: text,
        run: () =>
          chapter
            ? chapter(i, j)
            : location.assign(base + "?chapter=" + i + "&page=" + j + "#about"),
      })),
    ),
  ].filter((a) =>
    fold(a.name + " " + ("keywords" in a ? a.keywords : "")).includes(fold(q.trim())),
  );
  function run(i: number) {
    if (actions[i]) {
      close();
      actions[i].run();
    }
  }
  return (
    <Panel title={search} close={close}>
      <div className="panelBody commands">
        <label>
          <Search />
          <input
            autoFocus
            placeholder={search + "…"}
            aria-label={search}
            value={q}
            onChange={(e) => {
              query(e.target.value);
              select(0);
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Enter") run(active);
              if (actions.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
                e.preventDefault();
                const i =
                  (active + (e.key === "ArrowDown" ? 1 : -1) + actions.length) % actions.length;
                select(i);
                document.getElementById("result-" + i)?.scrollIntoView({ block: "nearest" });
              }
            }}
          />
        </label>
        {!actions.length && <p>{t("Không có kết quả", "No results", "无结果")}</p>}
        {actions.map((a, i) => (
          <button key={i} id={"result-" + i} aria-current={active === i} onClick={() => run(i)}>
            {a.name}
            <ArrowRight size={16} />
          </button>
        ))}
      </div>
    </Panel>
  );
}
