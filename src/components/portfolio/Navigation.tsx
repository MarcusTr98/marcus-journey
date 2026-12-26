"use client";
import { Search, Moon, Sun, Menu, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Language } from "@/types";
import { translator } from "@/data/portfolio";
import { Hint, Indicator, useActiveSection, Progress } from "./Effects";

const MobileMenu = dynamic(() => import("./MobileMenu"), {
  ssr: false,
  loading: () => (
    <button className="burger" aria-label="Menu">
      <Menu />
    </button>
  ),
});
const LanguageOptions = dynamic(() => import("./LanguageOptions"), { ssr: false });
export default function Navigation({
  open,
  language,
  slug,
  nav,
}: {
  open: () => void;
  language: Language;
  slug?: string;
  nav: string[][];
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [showMenu, setMenu] = useState(false);
  const [showLanguages, setLanguages] = useState(false);
  const active = useActiveSection();
  const t = translator(language);
  const home = "/" + language;
  useEffect(() => {
    setReady(true);
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
  }, [language]);
  const choices = [
    ["light", Sun, t("Sáng", "Light", "浅色")],
    ["dark", Moon, t("Tối", "Dark", "深色")],
  ] as const;
  return (
    <header className="mast">
      <div className="wrap flex items-center justify-between">
        <a className="brand" href={home}>
          <b>
            M<span>.</span>
          </b>{" "}
          Marcus Journey
        </a>
        <nav>
          {nav.map(([id, name]) => (
            <a
              key={id}
              href={home + "#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
              {active === id && <Indicator id="nav" />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Hint label={t("Tìm kiếm", "Search", "搜索") + " · ⌘/Ctrl K"}>
            <button className="finder" aria-label={t("Tìm kiếm", "Search", "搜索")} onClick={open}>
              <Search size={18} />
            </button>
          </Hint>
          <div className="switch">
            {choices.map(([id, Icon, label]) => (
              <Hint key={id} label={label}>
                <button
                  aria-label={label}
                  aria-pressed={(ready ? resolvedTheme : "light") === id}
                  onClick={(e) => {
                    if (resolvedTheme === id) return;
                    if (
                      !document.startViewTransition ||
                      matchMedia("(prefers-reduced-motion: reduce)").matches
                    ) {
                      setTheme(id);
                      return;
                    }
                    // Persist before the asynchronous snapshot in case navigation interrupts it.
                    try {
                      localStorage.setItem("marcus-appearance", id);
                    } catch {
                      /* Storage is optional. */
                    }
                    const root = document.documentElement;
                    root.style.setProperty("--origin", e.clientX + "px " + e.clientY + "px");
                    root.classList.add("revealing");
                    const transition = document.startViewTransition(() => {
                      root.dataset.theme = id;
                      setTheme(id);
                    });
                    transition.finished.finally(() => root.classList.remove("revealing"));
                  }}
                >
                  <Icon size={16} />
                </button>
              </Hint>
            ))}
          </div>
          {showLanguages ? (
            <LanguageOptions language={language} slug={slug} />
          ) : (
            <button
              className="langStub"
              role="combobox"
              aria-expanded={false}
              aria-controls="language-menu"
              aria-label="Language"
              onClick={() => setLanguages(true)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") setLanguages(true);
              }}
            >
              {language.toUpperCase()}
              <ChevronDown size={16} />
            </button>
          )}
          {showMenu ? (
            <MobileMenu home={home} nav={nav} />
          ) : (
            <button className="burger" aria-label="Menu" onClick={() => setMenu(true)}>
              <Menu />
            </button>
          )}
        </div>
      </div>
      <Progress />
    </header>
  );
}
