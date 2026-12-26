import type { Project } from "@/data/projects/types";
import TechLogo from "./TechLogo";
import { Monitor, Server, Database, Network, ShieldCheck, Blocks } from "lucide-react";
const icons = { Monitor, Server, Database, Network, ShieldCheck, Blocks };
export function Flow({ p }: { p: Project }) {
  if (!p.architecture) return null;
  const [title, layers] = p.architecture;
  return (
    <section className="architecture">
      <h3>
        <Network size={22} aria-hidden />
        {title}
      </h3>
      <dl>
        {layers.map(([icon, label, technologies]) => {
          const Icon = icons[icon];
          return (
            <div key={label}>
              <dt>
                <Icon size={20} />
                {label}
              </dt>
              <dd>
                {technologies.map((tech) => (
                  <span key={tech}>
                    <TechLogo name={tech} />
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
