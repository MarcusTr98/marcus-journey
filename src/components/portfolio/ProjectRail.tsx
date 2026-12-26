import { CardRail } from "./CardRail";
import { PhoneMockup } from "./PhoneMockup";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { translator, type portfolio } from "@/data/portfolio";
import type { Language } from "@/types";
import TechLogo from "./TechLogo";

export default function ProjectRail({
  language,
  work,
  projects,
  showTitle,
}: {
  language: Language;
  work: string;
  projects: ReturnType<typeof portfolio>["projects"];
  showTitle: boolean;
}) {
  const t = translator(language);
  const title = t(
    "Dự án khi học tập tại FPT Polytechnic",
    "Projects at FPT Polytechnic",
    "FPT Polytechnic 在校项目",
  );
  return (
    <CardRail
      kind="academic"
      count={projects.length}
      title={title}
      language={language}
      showTitle={showTitle}
    >
      {projects.map((p) => (
        <a className="tile project" key={p.id} href={work + p.id}>
          <div className={`productArt ${p.id}`}>
            <span className="displayShell">
              <Image
                className="projectCover"
                src={`/products/${p.id}/${p.id === "quiz" ? 2 : 0}-small.webp`}
                alt=""
                fill
                unoptimized
              />
            </span>
            <PhoneMockup id={p.id} compact />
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
        </a>
      ))}
    </CardRail>
  );
}
