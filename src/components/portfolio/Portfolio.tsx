"use client";
import { articles } from "@/data/articles";

import Image from "next/image";
import { Gallery, repository } from "./Gallery";
import { Compare } from "./Compare";
import Skills from "./Skills";
import ProductionSkills from "./ProductionSkills";
import TechLogo from "./TechLogo";
import { Showcase, featured, Zoom, action } from "./Showcase";
import { useEffect, useRef, useState } from "react";
import {
  ChartNoAxesCombined,
  GraduationCap,
  Settings2,
  Tickets,
  ArrowUpRight,
  ArrowDownToLine,
  Copy,
  Mail,
  Phone,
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
} from "lucide-react";
import { career } from "@/data/career";
import { portfolio } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { copy } from "@/data/copy";
import type { Milestone } from "@/types";
import type { Language } from "@/types";
import dynamic from "next/dynamic";

import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import Navigation from "./Navigation";
import { Indicator, Effects, spotlight, useAppear } from "./Effects";
import { Drive, Road, follow, reset } from "./Drive";
import Dock from "./Dock";
const Report = dynamic(() => import("./Report"));
const Preview = dynamic(() => import("./Preview"), { ssr: false });
const Commands = dynamic(() => import("./Commands").then((m) => m.Commands), { ssr: false });
const Flow = dynamic(() => import("./Flow").then((m) => m.Flow));

const CopyNotice = dynamic(() => import("./CopyNotice"), { ssr: false });
const CvCenter = dynamic(() => import("./CvCenter"), { ssr: false });
const normalize = (tech: string) => tech.replace(/ \d+$/, "");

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
  return (
    <time>
      <span key={time}>{time}</span>
    </time>
  );
}
export default function Portfolio({
  language,
  slug,
  report,
  engineering,
  original,
}: {
  language: Language;
  slug?: string;
  report?: string;
  engineering?: string;
  original?: Pick<Milestone, "role" | "summary" | "highlights">;
}) {
  const { t, projects, cases, groups, simulation, ongoing } = portfolio(language);

  useAppear();
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [skill, setSkill] = useState("");
  const matches = (p: (typeof projects)[number], name: string) =>
    p.stack.some((x) => normalize(x) === normalize(name));
  const drag = useRef<[number, number] | null>(null);
  const [direction, setDirection] = useState(1);

  const [copied, setCopied] = useState(0);
  const [cv, setCv] = useState(false);

  const [filter, setFilter] = useState("");
  const home = "/" + language;
  const work = home + "/work/";
  const nav = [
    ["projects", t("Dự án phần mềm", "Software projects", "软件项目")],
    ["about", t("Hành trình", "Experience", "经历")],
    ["case-studies", t("Kinh nghiệm ngoài lập trình", "Beyond programming", "编程之外的经历")],
    ["contact", copy[language].contact],
  ];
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
  const [search, find] = useState(false);
  const visible = projects.filter((p) =>
    skill ? matches(p, skill) : !filter || p.group === filter,
  );
  function filterProjects(group = "", tech = "") {
    setSkill(tech);
    setFilter(group);
    const url = new URL(location.href);
    url.searchParams.delete("skill");
    url.searchParams.delete("group");
    if (tech) url.searchParams.set("skill", tech);
    if (group) url.searchParams.set("group", group);
    history.replaceState(history.state, "", url);
  }
  function select(i: number, j = 0) {
    setDirection(i > chapter ? 1 : -1);
    setChapter(i);
    setPage(j);
  }
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const savedSkill = params.get("skill"),
      savedGroup = params.get("group");
    if (savedSkill && projects.some((p) => matches(p, savedSkill))) setSkill(savedSkill);
    else if (savedGroup && groups.includes(savedGroup)) setFilter(savedGroup);
    const i = Number(params.get("chapter")),
      j = Number(params.get("page"));
    if (
      params.has("chapter") &&
      Number.isInteger(i) &&
      Number.isInteger(j) &&
      chapters[i]?.rows[j]
    ) {
      setChapter(i);
      setPage(j);
    }
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector('[role="dialog"],dialog[open]')) {
          find((x) => !x);
        }
      }
    }
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
    // Read deep links on entry only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const rows = chapters[chapter].rows;
  const size = 1;
  const pages = Math.ceil(rows.length / size);
  function move(next: number) {
    if (next < 0 || next >= pages || next === page) return;
    setDirection(next > page ? 1 : -1);
    setPage(next);
  }
  return (
    <Effects>
      <div className="folio" id="top">
        {search && (
          <Commands
            language={language}
            nav={nav}
            close={() => find(false)}
            cv={() => setCv(true)}
            chapter={
              slug
                ? undefined
                : (i, j) => {
                    select(i, j);
                    document.getElementById("about")?.scrollIntoView();
                  }
            }
          />
        )}
        <Dock
          home={home}
          nav={nav}
          open={() => find(true)}
          search={t("Tìm kiếm", "Search", "搜索")}
          label={t("Trang chủ", "Home", "首页")}
        />
        <Navigation open={() => find(true)} language={language} slug={slug} nav={nav} />
        <main className="wrap">
          {item ? (
            <article className="detail">
              <BlurFade blur="3px" duration={0.35}>
                <a href={home + (project ? "#projects" : article ? "#blog" : "#case-studies")}>
                  <ArrowLeft size={18} /> {project ? nav[0][1] : article ? "Blog" : nav[2][1]}
                </a>
                <div className="tile">
                  <div className="productHead">
                    <ProjectIcon id={item.id} />
                    {project && repository(project.id) && (
                      <a
                        className="cta repoLink"
                        href={repository(project.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <TechLogo name="GitHub" /> GitHub <ArrowUpRight />
                      </a>
                    )}
                    {project?.url && (
                      <a className="cta" href={project.url} target="_blank" rel="noreferrer">
                        {action(project.id, language)}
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
                      <p className="roleLine">
                        Marcus Tran ·{" "}
                        <span>
                          {project.id === "mastery"
                            ? t("Biên soạn học liệu số", "Digital learning author", "数字教材编写")
                            : project.id === "store"
                              ? "Team Lead & Full-Stack Developer"
                              : project.id === "sentry" || project.id === "tasks"
                                ? "Independent Desktop Developer"
                                : "Independent Full-Stack Developer"}
                        </span>
                      </p>
                      <p>{project.description ?? project.intro}</p>
                      {project.features && (
                        <dl className="storeFeatures">
                          {project.features.map(({ name, text }) => (
                            <div key={name}>
                              <dt>{name}</dt>
                              <dd>{text}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      {project.id === "response" && (
                        <p className="note">
                          {t(
                            "Bản demo chạy trên Render, lần mở đầu có thể chậm. Chỉ dùng dữ liệu thử.",
                            "The Render demo may take a moment to start. Use test data only.",
                            "演示版首次启动可能较慢，请仅使用测试数据。",
                          )}
                        </p>
                      )}
                      {repository(project.id) && (
                        <Gallery
                          key={project.id}
                          id={project.id}
                          title={project.title}
                          language={language}
                        />
                      )}
                      {featured.includes(project.id) && (
                        <figure className="detailImage">
                          <Image
                            src={`/products/${project.id}.webp`}
                            alt={project.title}
                            width={1440}
                            height={900}
                            unoptimized
                            priority
                          />
                          <Zoom
                            src={`/products/${project.id}.webp`}
                            language={language}
                            title={project.title}
                          />
                        </figure>
                      )}
                      {project.id !== "mastery" && (
                        <>
                          {(!repository(project.id) || project.id === "quiz") && (
                            <div className="projectLab">
                              <div className="demoSlot">
                                <Preview
                                  id={project.id}
                                  language={language}
                                  blocked={search || cv}
                                />
                              </div>
                            </div>
                          )}
                          <h2>{t("Công nghệ", "Technology", "技术栈")}</h2>
                          <div className="tags">
                            {project.stack.map((s) => (
                              <span key={s}>
                                <TechLogo name={s} />
                                {s}
                              </span>
                            ))}
                          </div>
                          <h2>{t("Kiến trúc", "Architecture", "架构")}</h2>
                          <Flow p={project} language={language} />
                        </>
                      )}
                    </>
                  )}
                  {study?.metric && (
                    <p className="note">
                      <strong>{study.metric}</strong> · {simulation}
                    </p>
                  )}
                  {study?.metric && (
                    <Compare language={language} steps={study.steps} metric={study.metric} />
                  )}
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
                            (project?.id === "mastery"
                              ? [
                                  t("Thư viện số", "Digital library", "数字图书馆"),
                                  t("Giáo án thực hành", "Practical lessons", "实践教案"),
                                  t("Tự học", "Independent study", "自主学习"),
                                ]
                              : [
                                  project
                                    ? t("Bài toán thực tế", "Use case", "使用场景")
                                    : t("Bối cảnh", "Context", "背景"),
                                  project
                                    ? t("Cách hoạt động", "How it works", "工作原理")
                                    : t("Cách thực hiện", "Approach", "实施"),
                                  project
                                    ? t("Triển khai", "Delivery", "交付")
                                    : study?.id === "events"
                                      ? t(
                                          "Vận hành tại hiện trường",
                                          "On-site delivery",
                                          "现场执行",
                                        )
                                      : t("Kết quả", "Outcome", "成果"),
                                ])[i]
                          }
                        </h2>
                        <p>{s}</p>
                      </section>
                    ))}
                  {project && engineering && (
                    <section>
                      <h2>{t("Thách thức kỹ thuật", "Engineering challenge", "技术难点")}</h2>
                      <p>{engineering}</p>
                    </section>
                  )}
                  {project?.url && (
                    <>
                      {project.id !== "response" && (
                        <div className="previewHolder" aria-busy={!loaded}>
                          <iframe
                            onLoad={() => setLoaded(true)}
                            className="sitePreview"
                            title={project.title}
                            loading="lazy"
                            src={project.url}
                            sandbox="allow-scripts allow-same-origin allow-popups allow-downloads"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </BlurFade>
            </article>
          ) : (
            <>
              <section className="hero">
                <div className="intro tile magic" onPointerMove={spotlight}>
                  <BlurFade blur="3px">
                    <h1>
                      Marcus Tran<span>.</span>
                    </h1>
                    <strong>Full-Stack Developer</strong>
                    <p>
                      {t(
                        "Bảy năm ở nhà máy dạy tôi cách tìm điểm nghẽn. Giờ tôi viết phần mềm để gỡ chúng, từ khâu giao việc trong một ca sản xuất đến cách cả lớp cùng luyện SQL.",
                        "Seven years on the factory floor taught me to spot bottlenecks. Now I build software to remove them, from shift handovers to SQL practice for an entire class.",
                        "七年的工厂经历让我学会发现流程瓶颈。如今，我用软件解决这些问题，从班组任务分配到全班一起练习 SQL。",
                      )}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        className="cta"
                        href="#projects"
                        onPointerMove={follow}
                        onPointerLeave={reset}
                      >
                        {t("Xem sản phẩm", "View products", "查看产品")}
                        <ArrowRight size={18} />
                      </a>
                      <button className="cta secondary" onClick={() => setCv(true)}>
                        <ArrowDownToLine size={18} />
                        {copy[language].cv}
                      </button>
                    </div>
                  </BlurFade>
                </div>
                <a
                  className="ride tile"
                  onPointerMove={follow}
                  onPointerLeave={reset}
                  href={home + "/journey"}
                >
                  <Drive />
                  <small>
                    <Route size={18} />{" "}
                    {t(
                      "Lái xe qua 10 năm của tôi",
                      "Drive through my decade",
                      "驾车穿越我的十年历程",
                    )}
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
              <section id="projects">
                <div className="sectionHead">
                  <h2>
                    {filter || skill
                      ? nav[0][1]
                      : t("Sản phẩm nổi bật", "Featured products", "精选产品")}
                    <span>.</span>
                  </h2>
                  <div className="filters">
                    {skill && (
                      <button aria-pressed="true" onClick={() => filterProjects()}>
                        {skill} ×
                      </button>
                    )}
                    {["", ...groups].map((g) => (
                      <button
                        key={g}
                        aria-pressed={!skill && filter === g}
                        onClick={() => {
                          filterProjects(g);
                        }}
                      >
                        {!skill && filter === g && <Indicator id="filter" />}
                        {g || t("Tất cả", "All", "全部")}
                      </button>
                    ))}
                  </div>
                </div>
                <Showcase language={language} projects={visible} />
                {!filter && !skill && (
                  <>
                    <Skills
                      language={language}
                      countFor={(skill) => projects.filter((p) => matches(p, skill)).length}
                      select={(skill) => {
                        filterProjects("", skill);
                        document.getElementById("projects")?.scrollIntoView();
                      }}
                    />
                    <h2 className="moreWork">
                      {t("Các dự án khác", "More projects", "其他项目")}
                      <span>.</span>
                    </h2>
                  </>
                )}
                <div className="cards">
                  <AnimatePresence initial={false} mode="popLayout">
                    {visible
                      .filter((p) => !featured.includes(p.id))
                      .map((p) => (
                        <m.a
                          href={work + p.id}

                          layout="position"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: reduced ? 0 : 0.24 }}
                          key={p.id}
                          className="tile project magic"
                          onPointerMove={spotlight}
                        >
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
                        </m.a>
                      ))}
                  </AnimatePresence>
                </div>
              </section>
              <section id="about">
                <h2>
                  {nav[1][1]}
                  <span>.</span>
                </h2>
                <Road chapter={chapter} onSelect={select} names={chapters.map((x) => x.name)} />
                <div className="journeyGrid">
                  <div className="chapters">
                    {chapters.map((part, i) => (
                      <button
                        key={part.name}
                        aria-pressed={i === chapter}
                        onClick={() => {
                          select(i);
                        }}
                      >
                        {chapter === i && <Indicator id="chapter" />}
                        <span>0{i + 1}</span>
                        <div>
                          <small>{part.date}</small>
                          {part.name}
                        </div>
                      </button>
                    ))}
                    <a
                      href={
                        home +
                        "/journey?stop=" +
                        [["toyota"], ["fpt", "vhunter"], ["solutions", "teaching", "future"]][
                          chapter
                        ][page]
                      }
                    >
                      <Route size={18} />
                      {copy[language].journeyNav}
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <m.div
                    layout="size"
                    transition={{ duration: 0.28 }}
                    className="pathway"
                    aria-live="polite"
                    onTouchStart={(e) => {
                      drag.current =
                        e.touches.length === 1
                          ? [e.touches[0].clientX, e.touches[0].clientY]
                          : null;
                    }}
                    onTouchEnd={(e) => {
                      if (!drag.current) return;
                      const [x, y] = drag.current;
                      drag.current = null;
                      const dx = e.changedTouches[0].clientX - x;
                      if (
                        Math.abs(dx) > 55 &&
                        Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - y) * 1.5
                      ) {
                        if (dx < 0 && page === pages - 1 && chapter < 2) select(chapter + 1);
                        else if (dx > 0 && !page && chapter > 0)
                          select(chapter - 1, chapters[chapter - 1].rows.length - 1);
                        else move(page + (dx < 0 ? 1 : -1));
                      }
                    }}
                  >
                    {rows.slice(page * size, (page + 1) * size).map(([date, title, text, ids]) => (
                      <m.article
                        key={title}
                        initial={reduced ? false : { x: direction * 14, opacity: 0.45 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.28 }}
                      >
                        <div className="when">
                          <small>{date}</small>
                        </div>
                        <div className="chapter tile">
                          <h3>{title}</h3>
                          <p>{text}</p>
                          {chapter === 0 && <ProductionSkills language={language} />}
                          <div className="related">
                            {ids.map((id) => (
                              <a key={id} href={work + id}>
                                {[...projects, ...cases].find((p) => p.id === id)?.title}
                                <ArrowUpRight size={14} />
                              </a>
                            ))}
                          </div>
                        </div>
                      </m.article>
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
                          onClick={() => move(page - 1)}
                        >
                          <ArrowLeft size={16} />
                        </button>
                        {Array.from({ length: pages }, (_, n) => (
                          <button
                            key={n}
                            aria-label={t("Trang", "Page", "页") + " " + (n + 1)}
                            aria-pressed={page === n}
                            onClick={() => move(n)}
                          >
                            {n === page && <Indicator id="page" />}
                            {n + 1}
                          </button>
                        ))}
                        <button
                          disabled={page === pages - 1}
                          aria-label={t("Trang sau", "Next", "下一页")}
                          onClick={() => move(page + 1)}
                        >
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    )}
                  </m.div>
                </div>
              </section>
              <section id="case-studies">
                <h2>
                  {nav[2][1]}
                  <span>.</span>
                </h2>
                <div className="cards">
                  {cases.map((c) => {
                    const [Icon, unit] = (
                      {
                        waste: [ChartNoAxesCombined, t("Tổng lãng phí", "Total waste", "总浪费")],
                        training: [GraduationCap, t("Ngày đào tạo", "Training days", "培训天数")],
                        tpm: [Settings2, t("Sự cố thiết bị", "Equipment failures", "设备故障")],
                        events: [
                          Tickets,
                          t(
                            "Tư vấn · Mời thầu · Điều phối",
                            "Consulting · Tendering · Coordination",
                            "咨询 · 招标 · 统筹",
                          ),
                        ],
                      } as const
                    )[c.id as "waste" | "training" | "tpm" | "events"];
                    return (
                      <a key={c.id} className={"tile practice " + c.id} href={work + c.id}>
                        <div className="practiceTop">
                          <span>
                            <Icon size={21} />
                          </span>
                          <b className="practiceTag">
                            {c.id === "events"
                              ? t("Sự kiện", "Events", "活动")
                              : t("Sản xuất", "Manufacturing", "生产")}
                          </b>
                          <time>{c.date}</time>
                        </div>
                        <h3>
                          {c.id === "waste" ? "Kaizen · " : c.id === "tpm" ? "TPM · " : ""}
                          {c.title}
                        </h3>
                        <p>{c.summary ?? c.steps[1]}</p>
                        <div className="practiceResult">
                          {c.metric && (
                            <b aria-label={c.metric}>
                              {!reduced && c.metric.includes("%") ? (
                                <>
                                  −<NumberTicker value={parseInt(c.metric.slice(1))} />%
                                </>
                              ) : (
                                c.metric
                              )}
                            </b>
                          )}
                          <span>{unit}</span>
                          <i>
                            <ArrowUpRight size={20} />
                          </i>
                        </div>
                      </a>
                    );
                  })}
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
            <div className="business tile magic" onPointerMove={spotlight}>
              <Zoom language={language} portrait src="/images/marcus.jpg" title="Marcus Tran" />
              <div className="reach">
                <small>Marcus Tran · Full-Stack Developer</small>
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
                        setCopied((n) => n + 1);
                      } catch {
                        window.prompt("Email", profile.email);
                      }
                    }}
                  >
                    <Copy />
                  </button>
                  <a href={profile.phoneHref}>
                    <Phone />
                    {profile.phoneDisplay}
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
        {copied > 0 && <CopyNotice count={copied} message={t("Đã sao chép", "Copied", "已复制")} />}
        {cv && <CvCenter language={language} onClose={() => setCv(false)} />}
      </div>
    </Effects>
  );
}
