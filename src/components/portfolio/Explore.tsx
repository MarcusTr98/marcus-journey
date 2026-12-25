import { useEffect, useRef, useState, type ReactNode } from "react";
import { X, ArrowLeft, ArrowRight, ArrowUpRight, ChevronsUpDown, Search } from "lucide-react";
import { useTheme } from "next-themes";
import type { Language } from "@/types";
import { portfolio } from "@/data/portfolio";
import { career } from "@/data/career";
import { profile } from "@/data/profile";
import { copy } from "@/data/i18n";
import { Flow, Compare, type Project } from "./Flow";
import TechLogo from "./TechLogo";

function Panel({
  title,
  close,
  children,
  onMove,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  onMove?: (direction: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    touch = useRef<number[]>([]);
  const [expanded, expand] = useState(false);
  useEffect(() => {
    const el = dialog.current!,
      from = document.activeElement;
    el.showModal();
    el.querySelector("input")?.focus();
    if (
      onMove &&
      from instanceof HTMLElement &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const box = from.closest(".project")?.getBoundingClientRect(),
        target = el.getBoundingClientRect();
      if (box)
        el.animate(
          [
            {
              transform:
                "translate(" +
                (box.left - target.left) +
                "px," +
                (box.top - target.top) +
                "px) scale(" +
                box.width / target.width +
                "," +
                box.height / target.height +
                ")",
              opacity: 0.25,
            },
            { transform: "none", opacity: 1 },
          ],
          { duration: 270, easing: "ease-out" },
        );
    }
    return () => {
      el.close();
      if (from instanceof HTMLElement) from.focus({ preventScroll: true });
    };
    // Initial focus and geometry are captured only once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight")
          onMove?.(e.key === "ArrowLeft" ? -1 : 1);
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
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) onMove?.(dx < 0 ? 1 : -1);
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
export default function Explore({
  language,
  items,
  id,
  close,
}: {
  language: Language;
  items: Project[];
  id: string;
  close: () => void;
}) {
  const { t } = portfolio(language);
  const [index, set] = useState(() => items.findIndex((p) => p.id === id)),
    [tab, choose] = useState(0);
  const p = items[index];
  function move(n: number) {
    set((index + n + items.length) % items.length);
    choose(0);
  }
  const tabs = [
    t("Tổng quan", "Overview", "概览"),
    t("Công nghệ", "Stack", "技术"),
    t("Kiến trúc", "Architecture", "架构"),
  ];
  if (p.id === "tasks") tabs.push(t("Quy trình", "Workflow", "流程"));
  return (
    <Panel title={p.title} close={close} onMove={move}>
      <div className="panelBody" key={p.id}>
        <div className="tools">
          {tabs.map((label, i) => (
            <button key={label} aria-pressed={tab === i} onClick={() => choose(i)}>
              {label}
            </button>
          ))}
        </div>
        {tab === 0 ? (
          <>
            <p>{p.intro}</p>
            {p.steps?.[0] && <p>{p.steps[0]}</p>}
          </>
        ) : tab === 1 ? (
          <div className="tags">
            {p.stack.map((name) => (
              <span key={name}>
                <TechLogo name={name} />
                {name}
              </span>
            ))}
          </div>
        ) : tab === 2 ? (
          <>
            <small>{t("Luồng minh họa", "Illustrative flow", "示意流程")}</small>
            <Flow p={p} language={language} />
          </>
        ) : (
          <Compare language={language} />
        )}
      </div>
      <div className="tools panelFoot">
        <button title="←" aria-label="←" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <span>
          {index + 1}/{items.length}
        </span>
        <button title="→" aria-label="→" onClick={() => move(1)}>
          <ArrowRight />
        </button>
        <a href={"/" + language + "/work/" + p.id}>{t("Chi tiết", "Details", "详情")}</a>
        {p.url && (
          <a className="primary" target="_blank" rel="noreferrer" href={p.url}>
            {p.id === "mastery"
              ? t("Học ngay", "Learn", "学习")
              : t("Mở sản phẩm", "Visit", "打开产品")}
            <ArrowUpRight />
          </a>
        )}
      </div>
    </Panel>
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
