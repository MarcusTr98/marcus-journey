"use client";
import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { milestones } from "@/data/milestones";
import { copy, getMilestones } from "@/data/i18n";
import { useJourneyStore } from "@/stores/journeyStore";
import QuickProfile from "@/components/portfolio/QuickProfile";
import CvCenter from "@/components/portfolio/CvCenter";
import { profile } from "@/data/profile";
import { getStageLabel, stageOrder } from "@/data/stages";
import { useRouter } from "next/navigation";
import type { Language } from "@/types";
import { useJourneyNavigation } from "@/hooks/useJourneyNavigation";
import ArrowIcon from "@/components/ArrowIcon";
import JourneyAlbum from "@/components/journey/JourneyAlbum";
import type { Milestone } from "@/types";
const Experience = dynamic(() => import("@/components/world/Experience"), {
  ssr: false,
  loading: () => null,
});
const ACTION_LABEL = {
  vi: "XEM CASE STUDY",
  en: "VIEW CASE STUDY",
  zh: "查看案例",
};
const SOURCE_LABEL = {
  vi: "XEM SOURCE CODE",
  en: "VIEW SOURCE CODE",
  zh: "查看源代码",
};
const IT_CLUB_MILESTONE: Record<Language, Milestone> = {
  vi: {
    id: "it-club",
    shortTitle: "MỐC LÃNH ĐẠO CỘNG ĐỒNG",
    title: "Chủ nhiệm CLB IT · Cộng đồng Công nghệ",
    period: "2024 — 09/2026",
    role: "ĐIỀU HÀNH CLB · TỔ CHỨC SỰ KIỆN · ĐÀO TẠO AI",
    summary:
      "Dẫn dắt hoạt động CLB IT, xây dựng kế hoạch và điều phối workshop, sự kiện cùng các dự án thực hành. Đồng thời hỗ trợ cộng đồng tiếp cận AI an toàn, hiệu quả và huấn luyện giáo viên ứng dụng AI có kiểm soát vào giáo án, bài tập và học liệu.",
    highlights: [
      "Điều hành CLB, phân công đội ngũ và duy trì chương trình hoạt động",
      "Tổ chức workshop, sự kiện công nghệ và mentoring dự án thực tế",
      "Hỗ trợ cộng đồng tiếp cận, sử dụng AI an toàn và hiệu quả",
      "Training giáo viên ứng dụng AI vào giảng dạy và thiết kế học liệu",
    ],
    accent: "#005eb8",
    position: [0, 0, 0],
    upgrade: "Lãnh đạo cộng đồng · Tổ chức sự kiện · AI Enablement · Teacher Training",
    stage: "transformation",
    projectLinks: [],
  },
  en: {
    id: "it-club",
    shortTitle: "COMMUNITY LEADERSHIP CHECKPOINT",
    title: "IT Club Chairman · Technology Community",
    period: "2024 — 09/2026",
    role: "CLUB OPERATIONS · EVENTS · AI TRAINING",
    summary:
      "Led IT Club operations, planned and coordinated workshops, events and hands-on projects. Also supported responsible AI adoption in the community and trained teachers to use AI with human oversight for lesson plans, assignments and learning materials.",
    highlights: [
      "Led the club team, delegated responsibilities and maintained its activity program",
      "Organized technology workshops and events while mentoring practical projects",
      "Helped the community adopt AI safely and effectively",
      "Trained teachers to apply AI in instruction and learning-content design",
    ],
    accent: "#005eb8",
    position: [0, 0, 0],
    upgrade: "Community Leadership · Event Operations · AI Enablement · Teacher Training",
    stage: "transformation",
    projectLinks: [],
  },
  zh: {
    id: "it-club",
    shortTitle: "社区领导力节点",
    title: "IT俱乐部负责人 · 科技社区",
    period: "2024 — 09/2026",
    role: "俱乐部运营 · 活动组织 · AI培训",
    summary:
      "负责IT俱乐部运营，策划并统筹技术工作坊、社群活动和实践项目；同时推动社区安全、高效地使用AI，并培训教师在人类监督下将AI应用于教案、作业与学习材料设计。",
    highlights: [
      "统筹俱乐部团队、任务分工与持续活动计划",
      "组织技术工作坊与活动，并指导实践项目",
      "帮助社区安全、有效地使用AI工具",
      "培训教师将AI应用于教学与学习材料设计",
    ],
    accent: "#005eb8",
    position: [0, 0, 0],
    upgrade: "社区领导力 · 活动运营 · AI赋能 · 教师培训",
    stage: "transformation",
    projectLinks: [],
  },
};
const MARCUS_VIDEO_MILESTONE: Record<Language, Milestone> = {
  vi: {
    id: "video-learning",
    shortTitle: "MỐC DỰ ÁN CÁ NHÂN",
    title: "Dự án website Marcus Video",
    period: "12/2025 — 04/2026",
    role: "LẬP TRÌNH VIÊN JAVA FULL-STACK",
    summary:
      "Tự thiết kế và phát triển nền tảng video Java Web theo kiến trúc phân lớp DAO–service–controller, bao phủ khám phá nội dung, tương tác người dùng, quản trị vận hành và giao tiếp thời gian thực.",
    highlights: [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket chat, yêu thích, lịch sử xem và chia sẻ nội dung",
      "BCrypt, bộ lọc xác thực và khôi phục mật khẩu qua email",
      "Dashboard quản trị JSP/JSTL, biểu đồ và quản lý nội dung",
    ],
    accent: "#f46300",
    position: [0, 0, 0],
    upgrade: "Java Web · Hibernate · WebSocket · Bảo mật ứng dụng",
    stage: "transformation",
    projectLinks: [{ label: "XEM SOURCE CODE", url: "https://github.com/MarcusTr98/Marcus-video" }],
  },
  en: {
    id: "video-learning",
    shortTitle: "PERSONAL PROJECT CHECKPOINT",
    title: "Marcus Video Website Project",
    period: "12/2025 — 04/2026",
    role: "FULL-STACK JAVA DEVELOPER",
    summary:
      "Independently designed and built a Java Web video platform with a layered DAO–service–controller architecture spanning content discovery, user interaction, operations administration and real-time communication.",
    highlights: [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket chat, favorites, watch history and content sharing",
      "BCrypt authentication filters and email password recovery",
      "JSP/JSTL administration dashboard, charts and content management",
    ],
    accent: "#f46300",
    position: [0, 0, 0],
    upgrade: "Java Web · Hibernate · WebSocket · Application Security",
    stage: "transformation",
    projectLinks: [
      { label: "VIEW SOURCE CODE", url: "https://github.com/MarcusTr98/Marcus-video" },
    ],
  },
  zh: {
    id: "video-learning",
    shortTitle: "个人项目节点",
    title: "Marcus Video网站项目",
    period: "12/2025 — 04/2026",
    role: "JAVA全栈开发者",
    summary:
      "独立设计并开发采用DAO–service–controller分层架构的Java Web视频平台，涵盖内容发现、用户互动、运营管理与实时通信。",
    highlights: [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket聊天、收藏、观看历史与内容分享",
      "BCrypt身份验证过滤器与邮件密码恢复",
      "JSP/JSTL管理仪表板、图表与内容管理",
    ],
    accent: "#f46300",
    position: [0, 0, 0],
    upgrade: "Java Web · Hibernate · WebSocket · 应用安全",
    stage: "transformation",
    projectLinks: [{ label: "查看源代码", url: "https://github.com/MarcusTr98/Marcus-video" }],
  },
};
export default function JourneyApp({
  initialLanguage,
  children,
  journeyMode = false,
}: {
  initialLanguage: Language;
  children?: ReactNode;
  journeyMode?: boolean;
}) {
  const router = useRouter();
  const [quick, setQuick] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [albumOpen, setAlbumOpen] = useState(false);
  // Keep the scene ready behind the page so the 3D invitation can start immediately.
  const [threeDEnabled, setThreeDEnabled] = useState(journeyMode);
  const [panelCollapsed, setPanelCollapsed] = useState(true);
  const [dismissedPanelId, setDismissedPanelId] = useState<string | null>(null);
  const [showJourneyGuide, setShowJourneyGuide] = useState(journeyMode);
  const [canUseThreeD, setCanUseThreeD] = useState(true);
  const [learningCurveProgress, setLearningCurveProgress] = useState<{
    minor: number;
    video: number;
  } | null>(null);
  const { goToMilestone } = useJourneyNavigation();
  const { vehicleProgress, currentMilestone, started, language, visitedMilestones, setLanguage } =
    useJourneyStore();
  useEffect(() => {
    const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
    const syncCapability = () => setCanUseThreeD(!motionPreference.matches);
    syncCapability();
    motionPreference.addEventListener("change", syncCapability);
    return () => {
      motionPreference.removeEventListener("change", syncCapability);
    };
  }, []);
  useEffect(() => {
    if (!threeDEnabled) return;
    let active = true;
    void import("@/components/world/Road").then((road) => {
      if (active) {
        setLearningCurveProgress({
          minor: road.minorLearningCurveProgress,
          video: road.videoLearningCurveProgress,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [threeDEnabled]);
  useEffect(() => {
    if (!canUseThreeD) {
      setThreeDEnabled(false);
      setLearningCurveProgress(null);
    }
  }, [canUseThreeD]);
  useEffect(() => {
    const journey = useJourneyStore.getState();
    journey.resetJourney();
    if (journeyMode) journey.start();
  }, [journeyMode]);
  useEffect(() => {
    if (!journeyMode) return;
    setShowJourneyGuide(true);
    const hideGuide = () => setShowJourneyGuide(false);
    const hideOnWheel = (event: WheelEvent) => {
      if (event.deltaY !== 0) hideGuide();
    };
    const hideOnScroll = () => {
      if (scrollY > 0) hideGuide();
    };
    addEventListener("wheel", hideOnWheel, { passive: true });
    addEventListener("touchmove", hideGuide, { passive: true });
    addEventListener("scroll", hideOnScroll, { passive: true });
    return () => {
      removeEventListener("wheel", hideOnWheel);
      removeEventListener("touchmove", hideGuide);
      removeEventListener("scroll", hideOnScroll);
    };
  }, [journeyMode]);
  useEffect(() => {
    void Promise.resolve(useJourneyStore.persist.rehydrate()).then(() => {
      setLanguage(initialLanguage);
    });
    document.documentElement.lang = initialLanguage === "zh" ? "zh-CN" : initialLanguage;
  }, [initialLanguage, setLanguage]);
  const isItClubCheckpoint =
    started &&
    learningCurveProgress !== null &&
    Math.abs(vehicleProgress - learningCurveProgress.minor) < 0.004;
  const isMarcusVideoCheckpoint =
    started &&
    learningCurveProgress !== null &&
    Math.abs(vehicleProgress - learningCurveProgress.video) < 0.004;
  const isSupplementaryCheckpoint = isItClubCheckpoint || isMarcusVideoCheckpoint;
  const journeyActive = journeyMode && started;
  const t = copy[language],
    items = getMilestones(language),
    active = isSupplementaryCheckpoint
      ? isItClubCheckpoint
        ? IT_CLUB_MILESTONE[language]
        : MARCUS_VIDEO_MILESTONE[language]
      : currentMilestone >= 0
        ? items[currentMilestone]
        : null,
    activeStageItems = active ? items.filter(({ stage }) => stage === active.stage) : [],
    activeStageStop = isSupplementaryCheckpoint
      ? isItClubCheckpoint
        ? 2
        : 3
      : active
        ? activeStageItems.findIndex(({ id }) => id === active.id) + 1
        : 0;
  useEffect(() => {
    setPanelCollapsed(true);
    setDismissedPanelId(null);
  }, [active?.id]);
  if (quick)
    return (
      <>
        <QuickProfile onClose={() => setQuick(false)} />
        <button className="floating-return" onClick={() => setQuick(false)}>
          {t.returnToPortfolio} <ArrowIcon />
        </button>
      </>
    );
  return (
    <div className={`journey-shell ${journeyActive ? "is-started" : ""}`}>
      <header className="topbar">
        <a className="logo" href={`/${language}`}>
          <b>M</b>
          <span>
            MARCUSTRAN <i>PORTFOLIO</i>
          </span>
        </a>
        <nav aria-label="Portfolio navigation">
          <a href={journeyMode ? `/${language}#case-studies` : "#case-studies"}>{t.projects}</a>
          <a href={journeyMode ? "#journey-track" : `/${language}/journey`}>{t.journeyNav}</a>
          <button onClick={() => setCvOpen(true)}>{t.viewCv}</button>
          <a className="topbar-contact" href={`mailto:${profile.email}`}>
            {t.contact}
          </a>
        </nav>
        <div className="controls">
          <select
            value={language}
            onChange={(e) => {
              const nextLanguage = e.target.value as Language;
              setLanguage(nextLanguage);
              router.push(`/${nextLanguage}${journeyMode ? "/journey" : ""}${location.hash}`);
            }}
            aria-label="Language"
          >
            <option value="vi">🇻🇳 VI</option>
            <option value="en">🇬🇧 EN</option>
            <option value="zh">🇨🇳 中文</option>
          </select>
        </div>
      </header>
      {!journeyMode && (
        <>
          <section id="garage" className="garage">
            <div className="garage-lines" />
            <div className="hero-copy">
              <span className="kicker">{t.tagline}</span>
              <h1>
                MARCUS
                <br className="hero-name-break" />
                <i>TRAN</i>
              </h1>
              <p className="hero-subtitle">{t.subtitle}</p>
              <div className="hero-actions">
                <a className="main-cta" href="#case-studies">
                  {t.caseStudies} <ArrowIcon direction="right" />
                </a>
                <a className="download-cta" href={`/${language}/journey`}>
                  {t.experience3d} <ArrowIcon direction="right" />
                </a>
              </div>
            </div>
          </section>
          {children}
        </>
      )}
      {journeyMode ? (
        <>
          <div id="journey-start" className="journey-start-anchor" aria-hidden="true" />
          <section className="journey-screen-intro" aria-label={t.journeyInviteTitle}>
            {showJourneyGuide && (
              <>
                <div className="journey-screen-copy">
                  <span className="kicker">{t.journeyInviteLabel}</span>
                  <h1 id="journey-screen-title">{t.journeyInviteTitle}</h1>
                  <p>{t.journeyControlHint}</p>
                </div>
                <div className="journey-motion-hint">
                  <span>{t.scroll}</span>
                  {canUseThreeD ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowJourneyGuide(false);
                        scrollBy({
                          top: Math.round(innerHeight * 0.55),
                          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                            ? "auto"
                            : "smooth",
                        });
                      }}
                    >
                      {t.driveForward} <ArrowIcon direction="down" />
                    </button>
                  ) : (
                    <span className="journey-unavailable">{t.experience3dUnavailable}</span>
                  )}
                </div>
              </>
            )}
          </section>
          {threeDEnabled && <Experience />}
        </>
      ) : (
        <section className="journey-invite journey-home-teaser">
          <div className="journey-invite-copy">
            <span className="kicker">{t.journeyInviteLabel}</span>
            <h2>
              {t.journeyInviteTitle.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p>{t.journeyInviteBody}</p>
          </div>
          <a className="journey-start-button" href={`/${language}/journey`}>
            {t.experience3d} <ArrowIcon />
          </a>
        </section>
      )}
      {journeyActive && vehicleProgress < 0.985 && (
        <>
          <JourneyAlbum
            language={language}
            items={items}
            visited={visitedMilestones}
            open={albumOpen}
            onOpen={() => setAlbumOpen(true)}
            onClose={() => setAlbumOpen(false)}
            onNavigate={goToMilestone}
            triggerSide={
              currentMilestone >= 0 &&
              (items[currentMilestone].id === "graduation" || currentMilestone % 2 === 0)
                ? "left"
                : "right"
            }
          />
          <aside className="progress-ui">
            <div className="progress-track">
              <span style={{ height: `${vehicleProgress * 100}%` }} />
            </div>
            <div>
              <small>{t.journey}</small>
              <strong>{String(Math.round(vehicleProgress * 100)).padStart(2, "0")}%</strong>
            </div>
          </aside>
          <nav className="milestone-dots" aria-label="Journey milestones">
            {stageOrder.map((stage, stageIndex) => (
              <div className="dot-stage" key={stage}>
                <em>
                  {stageIndex + 1}. {getStageLabel(language, stage)}
                </em>
                <div>
                  {items.map((item, index) =>
                    item.stage === stage ? (
                      <button
                        key={item.id}
                        className={index === currentMilestone ? "is-active" : ""}
                        style={{ "--dot": item.accent } as React.CSSProperties}
                        onClick={() => goToMilestone(index)}
                        aria-label={`${index + 1}. ${item.title}`}
                        title={`${index + 1}. ${item.title}`}
                      >
                        <span />
                        <small>{String(index + 1).padStart(2, "0")}</small>
                      </button>
                    ) : null,
                  )}
                </div>
              </div>
            ))}
          </nav>
          {active && !dismissedPanelId && (
            <aside
              key={active.id}
              className={`milestone-panel ${active.id !== "graduation" && currentMilestone % 2 === 1 ? "is-left" : "is-right"}`}
              style={{ "--accent": active.accent } as React.CSSProperties}
            >
              <div className="milestone-panel-actions">
                <button
                  type="button"
                  className="milestone-panel-close"
                  onClick={() => setDismissedPanelId(active.id)}
                  aria-label={t.closePopup}
                  title={t.closePopup}
                >
                  ×
                </button>
              </div>
              <div className="stage-context">
                {String(stageOrder.indexOf(active.stage) + 1).padStart(2, "0")}/
                {String(stageOrder.length).padStart(2, "0")} ·{" "}
                {getStageLabel(language, active.stage)}
                <span>
                  {activeStageStop}/{activeStageItems.length}
                </span>
              </div>
              <span className="panel-index">
                {isSupplementaryCheckpoint
                  ? isItClubCheckpoint
                    ? "03A"
                    : "03B"
                  : String(currentMilestone + 1).padStart(2, "0")}{" "}
                / {String(milestones.length).padStart(2, "0")}
              </span>
              <span className="chapter-title">{active.shortTitle}</span>
              <span className="kicker">{active.period}</span>
              <h2>{active.title}</h2>
              <h3>{active.role}</h3>
              <p className="milestone-summary">{active.summary}</p>
              <div className="milestone-panel-details" hidden={panelCollapsed}>
                <ul>
                  {active.highlights.slice(0, 4).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="upgrade">
                  {t.unlocked} <b>{active.upgrade}</b>
                </div>
                {(
                  active.projectLinks ??
                  (active.projectUrl
                    ? [{ label: SOURCE_LABEL[language], url: active.projectUrl }]
                    : [{ label: ACTION_LABEL[language], url: "#case-studies" }])
                ).map((link) => (
                  <a
                    key={link.url}
                    className="milestone-cta"
                    href={link.url}
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel={link.url.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {link.label} <ArrowIcon />
                  </a>
                ))}
              </div>
              <button
                type="button"
                className="milestone-panel-more"
                onClick={() => setPanelCollapsed((collapsed) => !collapsed)}
                aria-expanded={!panelCollapsed}
              >
                {panelCollapsed ? t.viewDetails : t.collapseDetails}
              </button>
            </aside>
          )}
          {active && dismissedPanelId === active.id && (
            <button
              type="button"
              className="milestone-reopen"
              onClick={() => setDismissedPanelId(null)}
            >
              {t.showPopup}
            </button>
          )}
        </>
      )}
      {journeyActive && <div id="journey-track" className="scroll-space" aria-hidden="true" />}
      {journeyActive && (
        <section
          id="projects"
          className={`final-cta ${vehicleProgress < 0.985 ? "is-waiting" : ""}`}
        >
          <span className="kicker">{t.destination}</span>
          <h2>
            {t.finalTitle.split("\n").map((x, i) => (
              <span key={x}>
                {i === 1 ? <i>{x}</i> : x}
                {i === 0 && <br />}
              </span>
            ))}
          </h2>
          <p>
            {t.promise.split("\n").map((x) => (
              <span key={x}>
                {x}
                <br />
              </span>
            ))}
          </p>
          <div>
            <button onClick={() => setCvOpen(true)}>
              {t.cv} <ArrowIcon />
            </button>
            <button onClick={() => setQuick(true)}>
              {t.projects} <ArrowIcon />
            </button>
            <a href={`mailto:${profile.email}`}>
              {t.contact} <ArrowIcon />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {t.github} <ArrowIcon />
            </a>
          </div>
          <button
            className="journey-back-top"
            onClick={() => {
              useJourneyStore.getState().resetJourney();
              scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <ArrowIcon direction="up" /> {t.backToTop}
          </button>
        </section>
      )}
      <footer className="site-footer">
        <a className="footer-brand" href={`/${language}`}>
          MARCUS TRAN <span>PORTFOLIO</span>
        </a>
        <p className="footer-tagline">
          {language === "vi"
            ? "Kỹ thuật quy trình · Kaizen · Chất lượng"
            : language === "en"
              ? "Process Engineering · Kaizen · Quality"
              : "工艺工程 · 持续改善 · 质量"}
        </p>
        <a className="footer-contact" href={`mailto:${profile.email}`}>
          {t.contact} <ArrowIcon />
        </a>
        <small>© {new Date().getFullYear()} Marcus Tran</small>
      </footer>
      {cvOpen && <CvCenter language={language} onClose={() => setCvOpen(false)} />}
    </div>
  );
}
