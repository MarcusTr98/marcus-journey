import { useState } from "react";
import {
  Server,
  PanelsTopLeft,
  Laptop,
  Database,
  Bot,
  Cloud,
  FlaskConical,
  CodeXml,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
import TechLogo from "./TechLogo";
import { Hint } from "./Effects";

export default function Skills({
  language,
  countFor,
  select,
}: {
  language: Language;
  countFor: (skill: string) => number;
  select: (skill: string) => void;
}) {
  const [page, set] = useState(0);
  const t = translator(language);
  const pages = [
    [
      ["Backend", Server, ["Java", "Spring Boot", "Go", "Node.js"]],
      ["Frontend", PanelsTopLeft, ["Vue 3", "React", "TypeScript", "Tailwind CSS"]],
      ["Desktop", Laptop, ["C#", ".NET", "WPF", "Wails"]],
      ["Database", Database, ["PostgreSQL", "SQL Server", "SQLite", "Firebase"]],
    ],
    [
      [
        "AI & Agents",
        Bot,
        ["Gemini", "AI Agents", "Codex", t("Ứng dụng AI", "AI apps", "AI 应用")],
      ],
      [
        t("Cloud & triển khai", "Cloud & deployment", "云与部署"),
        Cloud,
        ["Vercel", "Render", "CI/CD", "Cloud DB"],
      ],
      [
        t("API & kiểm thử", "APIs & testing", "接口与测试"),
        FlaskConical,
        ["Postman", "REST API", "JUnit", "Playwright"],
      ],
      [t("IDE & công cụ", "IDE & tooling", "开发工具"), CodeXml, ["GitHub", "Git", "Vite", "IDE"]],
    ],
  ] as const;
  return (
    <section
      className="skillsBlock"
      aria-label={t("Kỹ năng lập trình", "Programming skills", "编程技能")}
    >
      <div className="skillsHead">
        <h2>
          {t("Kỹ năng full-stack", "Full-stack skills", "全栈技能")}
          <span>.</span>
        </h2>
        <div className="tools">
          <button
            aria-label={t("Kỹ năng trước", "Previous skills", "上一组技能")}
            onClick={() => set((page + pages.length - 1) % pages.length)}
          >
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {page + 1} / {pages.length}
          </span>
          <button
            aria-label={t("Kỹ năng tiếp theo", "Next skills", "下一组技能")}
            onClick={() => set((page + 1) % pages.length)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="skillGrid" key={page}>
        {pages[page].map(([group, Icon, skills]) => (
          <div className="tile" key={group}>
            <h3>
              <Icon size={16} />
              {group}
            </h3>
            <ul>
              {skills.map((skill) => {
                const count = countFor(skill);
                const label =
                  skill +
                  " · " +
                  count +
                  " " +
                  t("dự án", count === 1 ? "project" : "projects", "个项目");
                const content = (
                  <>
                    <TechLogo name={skill} />
                    {skill}
                  </>
                );
                return (
                  <li key={skill}>
                    {count ? (
                      <Hint label={label}>
                        <button aria-label={label} onClick={() => select(skill)}>
                          {content}
                        </button>
                      </Hint>
                    ) : (
                      <span>{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
