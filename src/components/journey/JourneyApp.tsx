"use client";
import { useEffect, useState, useMemo } from "react";
import { Flag, FolderOpen, FileDown, Mail, RotateCcw } from "lucide-react";
import { Share } from "./Ending";
import { translator } from "@/data/portfolio";
import dynamic from "next/dynamic";
import { milestones } from "@/data/milestones";
import { allExperience, copy, getMilestones } from "@/data/i18n";
import { useJourneyStore } from "@/stores/journeyStore";
import QuickProfile from "@/components/portfolio/QuickProfile";
import CvCenter from "@/components/portfolio/CvCenter";
import { profile } from "@/data/profile";
import { journeyHighlights } from "@/data/journeyHighlights";

import type { Language } from "@/types";
import { useJourneyNavigation } from "@/hooks/useJourneyNavigation";
import ArrowIcon from "@/components/ArrowIcon";
import { IT_CLUB_MILESTONE, MARCUS_VIDEO_MILESTONE } from "@/data/learningCheckpoints";
const Experience = dynamic(() => import("@/components/world/Experience"), {
  ssr: false,
  loading: () => null,
});
export default function JourneyApp({ initialLanguage }: { initialLanguage: Language }) {
  const [quick, setQuick] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [threeDEnabled, setThreeDEnabled] = useState<boolean | null>(null);
  const [panelCollapsed, setPanelCollapsed] = useState(true);
  const [dismissedPanelId, setDismissedPanelId] = useState<string | null>(null);
  const [showJourneyGuide, setShowJourneyGuide] = useState(true);

  const [stopPositions, setStopPositions] = useState<{
    main: number[];
    minor: number;
    video: number;
  } | null>(null);
  useJourneyNavigation();
  const vehicleProgress = useJourneyStore((s) => s.vehicleProgress);
  const currentMilestone = useJourneyStore((s) => s.currentMilestone);
  const started = useJourneyStore((s) => s.started);
  const language = initialLanguage;
  const setLanguage = useJourneyStore((s) => s.setLanguage);
  useEffect(() => {
    const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
    const syncCapability = () => {
      if (motionPreference.matches) {
        setThreeDEnabled(false);
        return;
      }
      const gl = document.createElement("canvas").getContext("webgl2");
      setThreeDEnabled(!!gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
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
        setStopPositions({
          main: road.milestoneCurveProgress,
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
    const journey = useJourneyStore.getState();
    journey.resetJourney();
    journey.start();
    const id = new URLSearchParams(location.search).get("stop");
    const index = milestones.findIndex((m) => m.id === id);
    if (index >= 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      journey.requestMilestone(index);
  }, []);
  useEffect(() => {
    if (useJourneyStore.getState().requestedMilestone !== null) {
      setShowJourneyGuide(false);
      return;
    }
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
  }, []);
  useEffect(() => {
    setLanguage(initialLanguage);
    document.documentElement.lang = initialLanguage === "zh" ? "zh-CN" : initialLanguage;
  }, [initialLanguage, setLanguage]);
  const t = copy[language];
  const items = useMemo(() => getMilestones(language), [language]);
  const stops = useMemo(() => {
    if (!stopPositions) return [];
    const route = items.map((item, i) => ({ item, at: stopPositions.main[i] }));
    route.push(
      { item: IT_CLUB_MILESTONE[language], at: stopPositions.minor },
      { item: MARCUS_VIDEO_MILESTONE[language], at: stopPositions.video },
    );
    return route.sort((a, b) => a.at - b.at);
  }, [items, language, stopPositions]);
  // Cards follow the nearest stop in either direction. Keep the open road clear.
  const stopIndex = stops.findIndex(({ at }) => Math.abs(vehicleProgress - at) < 0.012) + 1;
  const active = stops[stopIndex - 1]?.item;
  const highlights = useMemo(() => journeyHighlights(language), [language]);
  useEffect(() => {
    setPanelCollapsed(true);
    setDismissedPanelId(null);
  }, [active?.id]);
  const tr = translator(language);
  useEffect(() => {
    if (threeDEnabled !== false) return;
    const stop = new URLSearchParams(location.search).get("stop");
    if (stop) document.getElementById("stop-" + stop)?.scrollIntoView({ behavior: "instant" });
  }, [threeDEnabled]);
  if (threeDEnabled === false)
    return (
      <div className="journey-shell staticJourney">
        <a className="exitDrive" href={"/" + language + "#about"}>
          ← {t.returnToPortfolio}
        </a>
        <section>
          <small>2016 — 2026 · Marcus Tran</small>
          <h1>{tr("Hành trình của tôi", "My journey", "我的历程")}</h1>
          {allExperience(language).map((m) => (
            <article key={m.id} id={"stop-" + m.id}>
              <small>{m.period}</small>
              <h2>{m.title}</h2>
              <strong>{m.role}</strong>
              <p>{m.summary}</p>
              <details>
                <summary>{tr("Xem thêm", "Details", "更多")}</summary>
                <ul>
                  {m.highlights.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </details>
              {m.projectLinks?.map((link) => (
                <a key={link.url} href={link.url}>
                  {link.label} ↗
                </a>
              ))}
              {["video", "electronics", "store"].includes(m.id) && (
                <a href={`/${language}/work/${m.id}`}>{t.projects} ↗</a>
              )}
              {m.id === "toyota" && <a href={`/${language}#case-studies`}>Kaizen · TPM ↗</a>}
              {m.id === "future" && (
                <a href={`/${language}/work/response`}>
                  {tr("Phòng thủ dân sự", "Civil defence", "民防系统")} ↗
                </a>
              )}
            </article>
          ))}
          <a href={"/" + language + "#contact"}>{t.contact} ↗</a> <Share language={language} />
        </section>
      </div>
    );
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
    <div className={`journey-shell ${started ? "is-started" : ""}`}>
      <a className="exitDrive" href={`/${language}#about`}>
        ← {t.returnToPortfolio}
      </a>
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
            </div>
          </>
        )}
      </section>
      {threeDEnabled && <Experience onUnavailable={() => setThreeDEnabled(false)} />}
      {started && vehicleProgress < 0.985 && (
        <>
          <aside className="progress-ui">
            <div className="progress-track">
              <span style={{ "--distance": `${vehicleProgress * 100}%` } as React.CSSProperties} />
            </div>
            <div>
              <small>{t.journey}</small>
              <strong>{String(Math.round(vehicleProgress * 100)).padStart(2, "0")}%</strong>
            </div>
          </aside>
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
              <h2>
                <button
                  type="button"
                  className="milestone-panel-more"
                  onClick={() => setPanelCollapsed((value) => !value)}
                  aria-controls="stopStory"
                  aria-expanded={!panelCollapsed}
                  title={panelCollapsed ? t.viewDetails : t.collapseDetails}
                >
                  {active.title}
                </button>
              </h2>
              <div className="upgrade">
                {t.unlocked}{" "}
                <b>{active.id === "future" ? "Process Digitalization & EdTech" : active.upgrade}</b>
              </div>
              <div className="milestone-panel-details" id="stopStory" hidden={panelCollapsed}>
                <div className="stopMeta">
                  <span>
                    {String(stopIndex).padStart(2, "0")} / {stops.length}
                  </span>
                  {active.period}
                </div>
                <p className="stopTeaser">{active.summary}</p>
                <ul>
                  {" "}
                  {(highlights[active.id] ?? active.highlights).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {(active.id === "future"
                  ? [
                      {
                        label: tr("Phòng thủ dân sự", "Civil defence", "民防系统"),
                        url: `/${language}/work/response`,
                      },
                    ]
                  : (active.projectLinks ?? [])
                ).map((link) => (
                  <a
                    key={link.url}
                    className="milestone-cta"
                    href={link.url}
                    onClick={() => {
                      if (!milestones.some((m) => m.id === active.id) || !link.url.startsWith("/"))
                        return;
                      const url = new URL(location.href);
                      url.searchParams.set("stop", active.id);
                      history.replaceState(history.state, "", url);
                    }}
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel={link.url.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {link.label} <ArrowIcon />
                  </a>
                ))}
              </div>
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
      {started && <div id="journey-track" className="scroll-space" aria-hidden="true" />}
      {started && vehicleProgress >= 0.985 && (
        <>
          {" "}
          <div className="arrivalSparkles" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i}>
                {Array.from({ length: 10 }, (_, j) => (
                  <i key={j} style={{ rotate: j * 36 + "deg" }} />
                ))}
              </span>
            ))}
          </div>
          <section className="finishCard" aria-labelledby="arrivalTitle">
            <header>
              <div className="finishStamp">
                <Flag size={23} aria-hidden />
              </div>
              <div>
                <small>2016 — 2026 · MARCUS TRAN</small>
                <h2 id="arrivalTitle">
                  {tr("10 năm, 11 điểm dừng", "10 years, 11 stops", "十年，十一站")}
                </h2>
              </div>
            </header>
            <div className="finishLinks">
              <button className="finishPrimary" onClick={() => setQuick(true)}>
                <FolderOpen />
                {t.projects}
              </button>
              <button onClick={() => setCvOpen(true)}>
                <FileDown />
                {t.cv}
              </button>
              <a href={`mailto:${profile.email}`}>
                <Mail />
                {t.contact}
              </a>
              <a href={`/${language}/journey`}>
                <RotateCcw />
                {tr("Lái lại", "Replay", "重新出发")}
              </a>
            </div>
          </section>
        </>
      )}
      {cvOpen && <CvCenter language={language} onClose={() => setCvOpen(false)} />}
    </div>
  );
}
