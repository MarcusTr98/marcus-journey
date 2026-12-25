"use client";
import { articles } from "@/data/articles";

import TechLogo from "./TechLogo";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Server,
  PanelsTopLeft as BrowserIcon,
  Database,
  Laptop,
  ArrowUpRight,
  ArrowDownToLine,
  Copy,
  Mail,
  Phone,
  Sun,
  Contrast,
  Check,
  Route,
  MapPin,
  PanelsTopLeft,
  ShieldCheck,
  Map,
  ShoppingBag,
  Monitor,
  Clapperboard,
  Trophy,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { career } from "@/data/career";
import { portfolio } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { allExperience, copy } from "@/data/i18n";
import { languages } from "@/data/locales";
import type { Language } from "@/types";
import CvCenter from "./CvCenter";

const icons = {
  tasks: PanelsTopLeft,
  sentry: ShieldCheck,
  response: Map,
  store: ShoppingBag,
  electronics: Monitor,
  video: Clapperboard,
  quiz: Trophy,
  mastery: BookOpen,
};
function ProjectIcon({ id }: { id: string }) {
  const Icon = icons[id as keyof typeof icons] || BookOpen;
  return (
    <span className={"projectIcon " + id}>
      <Icon size={26} />
    </span>
  );
}
function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Asia/Ho_Chi_Minh",
    });
    const tick = () => set(fmt.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return <time>{time}</time>;
}
export default function Portfolio({
  language,
  slug,
  report,
}: {
  language: Language;
  slug?: string;
  report?: string;
}) {
  const { t, projects, cases, groups, simulation, ongoing } = portfolio(language);
  const experience = allExperience(language);
  const [theme, setTheme] = useState("light");
  const [cv, setCv] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
    document.documentElement.lang = language;
  }, [language]);
  const home = "/" + language;
  const work = home + "/work/";
  const nav = [
    ["projects", t("Dự án phần mềm", "Software projects", "软件项目")],
    ["about", t("Hành trình", "Experience", "经历")],
    ["case-studies", t("Kinh nghiệm thực tiễn", "Field experience", "实践案例")],
    ["contact", copy[language].contact],
  ];
  const themes = [
    ["light", Sun, t("Sáng", "Light", "浅色")],
    ["mono", Contrast, t("Đơn sắc", "Monochrome", "单色")],
  ] as const;
  const project = projects.find((p) => p.id === slug);
  const study = cases.find((p) => p.id === slug);
  const article = articles.find((a) => a.id === slug);
  const item =
    project ||
    study ||
    (article && {
      id: article.id,
      date: article.date,
      title: article.content[language].title,
      steps: undefined,
    });
  const original = experience.find((m) => m.id === project?.milestone);
  const steps = item?.steps;
  const timeline = career(language);
  const chapters = [
    {
      name: t("Sản xuất và Kaizen", "Manufacturing and Kaizen", "制造与改善"),
      date: "2016 – 2023",
      rows: timeline.production,
    },
    {
      name: t(
        "Học tập lập trình và phát triển kỹ năng",
        "Programming and skills development",
        "编程学习与技能发展",
      ),
      date: "2023 – 2026",
      rows: timeline.education,
    },
    {
      name: t(
        "Phần mềm, giảng dạy và cộng đồng",
        "Software, teaching and community",
        "软件、教学与社区",
      ),
      date: ongoing,
      rows: timeline.ongoing,
    },
  ];
  const [chapter, setChapter] = useState(0);
  const [page, setPage] = useState(0);
  const rows = chapters[chapter].rows;
  const size = chapter === 1 ? 1 : 3;
  const pages = Math.ceil(rows.length / size);
  return (
    <div className="folio">
      <header className="mast">
        <div className="wrap flex items-center justify-between">
          <a className="brand" href={home}>
            <b>
              M<span>.</span>
            </b>{" "}
            Marcus Journey
          </a>
          <nav className={menu ? "open" : ""}>
            {nav.map(([id, name]) => (
              <a key={id} href={home + "#" + id} onClick={() => setMenu(false)}>
                {name}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="switch">
              {themes.map(([id, Icon, label]) => (
                <button
                  key={id}
                  aria-label={label}
                  title={label}
                  aria-pressed={theme === id}
                  onClick={() => {
                    setTheme(id);
                    document.documentElement.dataset.theme = id;
                    try {
                      localStorage.setItem("marcus-theme", id);
                    } catch {}
                  }}
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
            <select
              aria-label="Language"
              value={language}
              onChange={(e) =>
                location.assign(
                  "/" + e.target.value + (slug ? "/work/" + slug : "") + location.hash,
                )
              }
            >
              {languages.map((l) => (
                <option value={l} key={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
            <button
              className="burger"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        {item ? (
          <article className="detail">
            <a href={home + (project ? "#projects" : article ? "#blog" : "#case-studies")}>
              <ArrowLeft size={18} /> {project ? nav[0][1] : article ? "Blog" : nav[2][1]}
            </a>
            <div className="tile">
              <div className="productHead">
                <ProjectIcon id={item.id} />
                {project?.url && (
                  <a className="cta" href={project.url} target="_blank" rel="noreferrer">
                    {project.id === "mastery"
                      ? t("Học trực tuyến", "Start learning", "在线学习")
                      : t("Mở trang sản phẩm", "Open product site", "打开产品主页")}
                    <ArrowUpRight />
                  </a>
                )}
              </div>
              <small>
                {item.date} · {project?.group || (article ? "Blog" : "Case study")}
              </small>
              <h1>{item.title}</h1>
              {study?.id === "events" && (
                <a
                  className="eventSite"
                  href="https://event.vhunter.vn/"
                  target="_blank"
                  rel="noreferrer"
                >
                  VHunter Event <ArrowUpRight size={16} />
                </a>
              )}
              {article?.content[language].paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
              {project && (
                <>
                  <p>{project.intro}</p>
                  <div className="tags">
                    {project.stack.map((s) => (
                      <span key={s}>
                        <TechLogo name={s} />
                        {s}
                      </span>
                    ))}
                  </div>
                </>
              )}
              {study?.metric && <p className="note">{simulation}</p>}
              {report && <Report html={report} title={item.title} />}
              {original && (
                <>
                  <h2>{original.role}</h2>
                  <p>{original.summary}</p>
                  <ul>
                    {original.highlights.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </>
              )}
              {(!report || language === "zh") &&
                steps?.map((s, i) => (
                  <section key={s}>
                    <h2>
                      {
                        [
                          project
                            ? t("Bài toán thực tế", "Use case", "使用场景")
                            : t("Bối cảnh", "Context", "背景"),
                          project
                            ? t("Cách hoạt động", "How it works", "工作原理")
                            : t("Cách thực hiện", "Approach", "实施"),
                          project
                            ? t("Triển khai", "Delivery", "交付")
                            : study?.id === "events"
                              ? t("Vận hành tại hiện trường", "On-site delivery", "现场执行")
                              : t("Kết quả", "Outcome", "成果"),
                        ][i]
                      }
                    </h2>
                    <p>{s}</p>
                  </section>
                ))}
              {project?.url && (
                <>
                  {project.id !== "response" && (
                    <iframe
                      className="sitePreview"
                      title={project.title}
                      loading="lazy"
                      src={project.url}
                      sandbox="allow-scripts allow-same-origin allow-popups allow-downloads"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </>
              )}
            </div>
          </article>
        ) : (
          <>
            <section className="hero">
              <div className="intro tile">
                <h1>
                  Marcus Tran<span>.</span>
                </h1>
                <strong>Software Developer</strong>
                <p>
                  {t(
                    "Bảy năm ở nhà máy dạy tôi cách tìm điểm nghẽn. Giờ tôi viết phần mềm để gỡ chúng, từ khâu giao việc trong một ca sản xuất đến cách cả lớp cùng luyện SQL.",
                    "Seven years on the factory floor taught me to spot bottlenecks. Now I build software to remove them, from shift handovers to SQL practice for an entire class.",
                    "七年的工厂经历让我学会发现流程瓶颈。如今，我用软件解决这些问题，从班组任务分配到全班一起练习 SQL。",
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button className="cta" onClick={() => setCv(true)}>
                    <ArrowDownToLine size={18} />
                    {copy[language].cv}
                  </button>
                  <a className="cta secondary" href="#contact">
                    {copy[language].contact}
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
              <a className="ride tile" href={home + "/journey"}>
                <small>
                  <Route size={18} /> {copy[language].journeyNav}
                </small>
                <ArrowUpRight />
              </a>
              <div className="location tile flex items-center justify-between">
                <small>
                  <MapPin size={16} />
                  Hải Phòng, VN
                </small>
                <Clock />
              </div>
            </section>
            <section
              className="skillGrid"
              aria-label={t("Kỹ năng lập trình", "Programming skills", "编程技能")}
            >
              {(
                [
                  ["Backend", Server, ["Java", "Spring Boot", "Go", "Node.js"]],
                  ["Frontend", BrowserIcon, ["Vue 3", "React", "TypeScript", "Tailwind CSS"]],
                  ["Desktop", Laptop, ["C#", ".NET", "WPF", "Wails"]],
                  ["Database", Database, ["PostgreSQL", "SQL Server", "SQLite"]],
                ] as const
              ).map(([group, Icon, skills]) => (
                <div className="tile" key={group}>
                  <h3>
                    <Icon size={14} />
                    {group}
                  </h3>
                  <ul>
                    {skills.map((skill) => (
                      <li key={skill}>
                        <TechLogo name={skill} />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
            <section id="projects">
              <div className="sectionHead">
                <h2>
                  {nav[0][1]}
                  <span>.</span>
                </h2>
                <div className="filters">
                  {["", ...groups].map((g) => (
                    <button key={g} aria-pressed={filter === g} onClick={() => setFilter(g)}>
                      {g || t("Tất cả", "All", "全部")}
                    </button>
                  ))}
                </div>
              </div>
              <div className="cards">
                {projects
                  .filter((p) => !filter || p.group === filter)
                  .map((p) => (
                    <a key={p.id} className="tile project" href={work + p.id}>
                      <div className="flex items-center justify-between">
                        <ProjectIcon id={p.id} />
                        <ArrowUpRight />
                      </div>
                      <small>
                        {p.group} · {p.date}
                      </small>
                      <h3>{p.title}</h3>
                      <p>{p.intro}</p>
                      <div className="tags">
                        {p.stack.slice(0, 4).map((s) => (
                          <span key={s}>
                            <TechLogo name={s} />
                            {s}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
              </div>
            </section>
            <section id="about">
              <h2>
                {nav[1][1]}
                <span>.</span>
              </h2>
              <div className="journeyGrid">
                <div className="chapters">
                  {chapters.map((part, i) => (
                    <button
                      key={part.name}
                      aria-pressed={i === chapter}
                      onClick={() => {
                        setChapter(i);
                        setPage(0);
                      }}
                    >
                      <span>0{i + 1}</span>
                      <div>
                        <small>{part.date}</small>
                        {part.name}
                      </div>
                    </button>
                  ))}
                  <a href={home + "/journey"}>
                    <Route size={18} />
                    {copy[language].journeyNav}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
                <div className="pathway" aria-live="polite">
                  {rows.slice(page * size, (page + 1) * size).map(([date, title, text, ids]) => (
                    <article key={title}>
                      <div className="when">
                        <small>{date}</small>
                      </div>
                      <div className="chapter tile">
                        <h3>{title}</h3>
                        <p>{text}</p>
                        <div className="related">
                          {ids.map((id) => (
                            <a key={id} href={work + id}>
                              {[...projects, ...cases].find((p) => p.id === id)?.title}
                              <ArrowUpRight size={14} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                  {pages > 1 && (
                    <div
                      className="pageTabs"
                      role="group"
                      aria-label={t("Phân trang", "Pagination", "分页")}
                    >
                      <button
                        disabled={!page}
                        aria-label={t("Trang trước", "Previous", "上一页")}
                        onClick={() => setPage(page - 1)}
                      >
                        <ArrowLeft size={16} />
                      </button>
                      {Array.from({ length: pages }, (_, n) => (
                        <button
                          key={n}
                          aria-label={t("Trang", "Page", "页") + " " + (n + 1)}
                          aria-pressed={page === n}
                          onClick={() => setPage(n)}
                        >
                          {n + 1}
                        </button>
                      ))}
                      <button
                        disabled={page === pages - 1}
                        aria-label={t("Trang sau", "Next", "下一页")}
                        onClick={() => setPage(page + 1)}
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>
            <section id="case-studies">
              <h2>
                {nav[2][1]}
                <span>.</span>
              </h2>
              <div className="cards">
                {cases.map((c) => (
                  <a key={c.id} className="tile project" href={work + c.id}>
                    <small>{c.date}</small>
                    <h3>{c.title}</h3>
                    {c.metric ? (
                      <p className="note">
                        {simulation} <b>{c.metric}</b>
                      </p>
                    ) : (
                      <p>{c.steps[0]}</p>
                    )}
                    <ArrowRight />
                  </a>
                ))}
              </div>
            </section>
            {articles.length > 0 && (
              <section id="blog">
                <h2>Blog</h2>
                {articles.map((a) => (
                  <a key={a.id} href={work + a.id} className="file tile">
                    <small>{a.date}</small>
                    {a.content[language].title}
                    <ArrowUpRight />
                  </a>
                ))}
              </section>
            )}
          </>
        )}
        <section id="contact">
          <div className="business tile">
            <Image src="/images/marcus.jpg" width={921} height={921} alt="Marcus Tran" />
            <div className="reach">
              <small>Marcus Tran · Software Developer</small>
              <h2>
                {t("Liên hệ công việc", "Work enquiries", "工作联系")}
                <span>.</span>
              </h2>
              <p>
                {t(
                  "Tôi đồng hành cùng các đơn vị trong quá trình chuyển đổi số, xây dựng giải pháp số hóa quy trình từ giao việc, quản lý hồ sơ đến tự động hóa báo cáo.",
                  "I help organisations digitise everyday workflows, from assigning tasks and managing records to automating reports.",
                  "我为各单位提供数字化转型支持，涵盖任务分配、档案管理和报表自动化。",
                )}
              </p>
              <div className="channels">
                <a href={"mailto:" + profile.email}>
                  <Mail />
                  {profile.email}
                </a>
                <button
                  aria-label={t("Sao chép email", "Copy email", "复制邮箱")}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(profile.email);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2200);
                    } catch {
                      window.prompt("Email", profile.email);
                    }
                  }}
                >
                  {copied ? (
                    <>
                      <Check />
                      {t("Đã sao chép", "Copied", "已复制")}
                    </>
                  ) : (
                    <Copy />
                  )}
                </button>
                <a href={profile.phoneHref}>
                  <Phone />
                  {profile.phoneDisplay}
                </a>
                <a href={profile.github}>
                  GitHub
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      {cv && <CvCenter language={language} onClose={() => setCv(false)} />}
    </div>
  );
}

function Report({ html, title }: { html: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const frame = ref.current!;
    let observer: ResizeObserver | undefined;
    function resize() {
      const main = frame.contentDocument?.querySelector("main");
      if (!main) return;
      observer?.disconnect();
      observer = new ResizeObserver(() => {
        frame.style.height = Math.ceil(main.getBoundingClientRect().height + 30) + "px";
      });
      observer.observe(main);
    }
    frame.addEventListener("load", resize);
    resize();
    return () => {
      observer?.disconnect();
      frame.removeEventListener("load", resize);
    };
  }, [html]);
  return <iframe ref={ref} className="kaizenReport" title={title} srcDoc={html} />;
}
