"use client";
import { articles } from "@/data/articles";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDownToLine,
  Copy,
  Mail,
  Phone,
  Moon,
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
  Plus,
  Menu,
  X,
} from "lucide-react";
import { career } from "@/data/career";
import { portfolio, downloads, source } from "@/data/portfolio";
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
export default function Portfolio({ language, slug }: { language: Language; slug?: string }) {
  const { t, projects, cases, groups, simulation } = portfolio(language);
  const experience = allExperience(language);
  const [theme, setTheme] = useState("dark");
  const [cv, setCv] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "dark");
    document.documentElement.lang = language;
  }, [language]);
  const home = "/" + language;
  const work = home + "/work/";
  const nav = [
    ["projects", t("Dự án", "Projects", "项目")],
    ["about", t("Hành trình", "Experience", "经历")],
    ["case-studies", t("Chuyên đề", "Case studies", "案例")],
    ["downloads", t("Tải về", "Downloads", "下载")],
    ["contact", copy[language].contact],
  ];
  const themes = [
    ["dark", Moon, t("Tối", "Dark", "深色")],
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
              <ProjectIcon id={item.id} />
              <small>
                {item.date} · {project?.group || (article ? "Blog" : "Case study")}
              </small>
              <h1>{item.title}</h1>
              {article?.content[language].paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
              {project && (
                <>
                  <p>{project.intro}</p>
                  <div className="tags">
                    {project.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </>
              )}
              {study?.metric && <p className="note">{simulation}</p>}
              {project?.image && (
                <Image
                  width={720}
                  height={400}
                  src={"/images/projects/" + project.image + ".svg"}
                  alt={project.title}
                />
              )}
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
              {steps?.map((s, i) => (
                <section key={s}>
                  <h2>
                    {
                      [
                        t("Bối cảnh", "Context", "背景"),
                        t("Cách thực hiện", "Approach", "实施"),
                        t("Kết quả", "Outcome", "成果"),
                      ][i]
                    }
                  </h2>
                  <p>{s}</p>
                </section>
              ))}
              {project?.url && (
                <a className="cta" href={project.url}>
                  {project.group === groups[0]
                    ? nav[3][1]
                    : project.id === "mastery"
                      ? t("Học trực tuyến", "Start learning", "在线学习")
                      : "GitHub"}
                  <ArrowUpRight />
                </a>
              )}
              {project?.id === "mastery" && (
                <a className="cta secondary" href={source("github-mastery")}>
                  GitHub
                </a>
              )}
            </div>
          </article>
        ) : (
          <>
            <section className="hero">
              <div className="intro tile">
                <small className="status">
                  <i />
                  {t("Nhận dự án freelance", "Available for freelance", "可承接自由项目")}
                </small>
                <h1>
                  Marcus Tran<span>.</span>
                </h1>
                <strong>Software Developer</strong>
                <p>
                  {t(
                    "Tôi xây dựng phần mềm số hóa quy trình và công cụ học trực tuyến. Bảy năm làm việc tại nhà máy giúp tôi hiểu những vướng mắc trong công việc hằng ngày.",
                    "I build workflow software and online learning tools. Seven years in manufacturing taught me where everyday processes break down.",
                    "我开发流程数字化软件和在线学习工具。七年制造业经验让我了解日常工作中遇到的实际难题。",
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
            <div className="stack tile">
              {[
                "Java",
                "Spring Boot",
                "Vue 3",
                "TypeScript",
                "Go",
                "C# / .NET",
                "Node.js",
                "PostgreSQL",
                "SQL Server",
                "SQLite",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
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
                          <span key={s}>{s}</span>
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
              {timeline.map(([date, title, text, ids]) => (
                <details key={title}>
                  <summary>
                    <small>{date}</small>
                    <b>{title}</b>
                    <Plus size={18} />
                  </summary>
                  <div>
                    <p>{text}</p>
                    {ids.map((id) => (
                      <a key={id} href={work + id}>
                        {[...projects, ...cases].find((p) => p.id === id)?.title}
                        <ArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>
                </details>
              ))}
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
              <div className="studyLinks">
                {projects
                  .filter((p) => !["electronics", "video"].includes(p.id))
                  .map((p) => (
                    <a className="tile" key={p.id} href={work + p.id}>
                      {p.title}
                      <ArrowUpRight size={18} />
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
            <section id="downloads">
              <h2>
                {nav[3][1]}
                <span>.</span>
              </h2>
              <p>
                {t(
                  "Bản thử nghiệm cho Windows. Chỉ dùng dữ liệu mẫu khi thử Giao Việc Nhanh.",
                  "Windows test releases. Use sample data only with Giao Việc Nhanh.",
                  "Windows 测试版本。Giao Việc Nhanh 仅使用示例数据。",
                )}
              </p>
              {downloads.map((d) => (
                <a className="file tile" key={d.name} href={d.url}>
                  <b>{d.name}</b>
                  <small>{d.version}</small>
                  <ArrowDownToLine />
                </a>
              ))}
            </section>
          </>
        )}
        <section id="contact">
          <h2>
            {nav[4][1]}
            <span>.</span>
          </h2>
          <div className="flex flex-wrap gap-4 items-center">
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
        </section>
      </main>
      {cv && <CvCenter language={language} onClose={() => setCv(false)} />}
    </div>
  );
}
