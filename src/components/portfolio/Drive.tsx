import { useState, useEffect, useRef } from "react";
import { Factory, GraduationCap, CodeXml, CarFront } from "lucide-react";
import type { PointerEvent } from "react";

export function follow(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const el = e.currentTarget,
    b = el.getBoundingClientRect();
  el.style.setProperty("--dx", ((e.clientX - b.left) / b.width - 0.5) * 10 + "px");
  el.style.setProperty("--dy", ((e.clientY - b.top) / b.height - 0.5) * 7 + "px");
}
export function reset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty("--dx");
  e.currentTarget.style.removeProperty("--dy");
}
export const chapterIcons = [Factory, GraduationCap, CodeXml];

export function Road({
  chapter,
  onSelect,
  names,
}: {
  chapter: number;
  onSelect: (i: number) => void;
  names: string[];
}) {
  return (
    <div className="stops">
      <div className="rail">
        <i style={{ width: chapter * 50 + "%" }} />
        <span style={{ left: chapter * 50 + "%" }}>
          <CarFront size={22} />
        </span>
      </div>
      {chapterIcons.map((Icon, i) => (
        <button
          key={i}
          aria-current={chapter === i ? "step" : undefined}
          onClick={() => onSelect(i)}
          aria-label={names[i]}
          title={names[i]}
        >
          <Icon size={23} />
        </button>
      ))}
    </div>
  );
}
export function Drive() {
  const [phase, set] = useState("sunset");
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const update = () => {
      const d = new Date(Date.now() + 7 * 3600000),
        n = d.getUTCHours() * 60 + d.getUTCMinutes();
      set(n < 300 || n >= 1110 ? "night" : n < 480 ? "dawn" : n < 960 ? "day" : "sunset");
    };
    update();
    const timer = setInterval(update, 60000);
    const observer = new IntersectionObserver(([entry]) =>
      entry.target.classList.toggle("running", entry.isIntersecting),
    );
    observer.observe(ref.current!);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, []);
  return (
    <svg
      aria-hidden
      ref={ref}
      className={"drive " + phase}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 500 420"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#10162c" />
          <stop offset=".28" stopColor="#554670" />
          <stop offset=".54" stopColor="#eb7963" />
          <stop offset=".72" stopColor="#ffb471" />
        </linearGradient>
        <linearGradient id="road" x2="0" y2="1">
          <stop stopColor="#a76e74" />
          <stop offset="1" stopColor="#191b31" />
        </linearGradient>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#fff7bd" />
          <stop offset="1" stopColor="#ffb061" />
        </linearGradient>
        <pattern id="stars" width="121" height="69" patternUnits="userSpaceOnUse">
          <path stroke="#ffdfbc" d="M39 22h1m60 29h1M12 32h2m50 14h1m22-43h1" />
        </pattern>
        <path id="tree" d="M0 0l-3-19-13 1 7-12-5 1 8-14-4 1 10-29 10 29-4-1 8 14-5-1 7 12-13-1z" />
      </defs>
      <path fill="url(#sky)" d="M0 0h500v420H0z" />
      <path className="stars" fill="url(#stars)" d="M0 0h500v170H0z" />
      <circle className="orb" cx="307" cy="186" r="78" fill="url(#sun)" />
      <path
        className="clouds"
        fill="#ffb69a"
        opacity=".65"
        d="M0 141h201l-44-5h-32l-33-6H0M320 155h180v-13l-75 5h-43zM103 177h198l-89-4z"
      />
      <path fill="#aa5664" d="M0 245l182-63 57 31 36-9 68 24 103-63 54 24v110H0" />
      <path fill="#693f60" d="M0 161l52 16 41 27 42-11 130 58 57-22 15 3 163-66v151H0" />
      <path fill="#342841" d="M0 186q91 27 160 61l107 19 133-40 100-28v117H0" />
      <path fill="#18192c" d="M0 237l158 32 104 8 238-42v185H0" />
      <g className="woods" fill="#17182a">
        <use href="#tree" transform="translate(24 267) scale(2.3)" />
        <use href="#tree" transform="translate(69 273) scale(1.65)" />
        <use href="#tree" transform="translate(102 275) scale(1.2)" />
        <use href="#tree" transform="translate(137 281) scale(.85)" />
        <use href="#tree" transform="translate(168 281) scale(.6)" />
        <use href="#tree" transform="translate(467 268) scale(2.2)" />
        <use href="#tree" transform="translate(421 270) scale(1.45)" />
        <use href="#tree" transform="translate(390 278)" />
        <use href="#tree" transform="translate(363 278) scale(.7)" />
      </g>
      <path fill="url(#road)" stroke="#ffb589" strokeWidth="2" d="M10 420L263 273h17l194 147" />
      <path
        className="stripe"
        fill="#ffcf92"
        d="M238 420l12-46h8l-6 46m9-75 5-24h4l-3 24m3-41 1-16h2v16"
      />
      <g transform="translate(204 270)">
        <g className="auto">
          <ellipse cx="70" cy="81" rx="90" ry="9" fill="#171324" />
          <rect y="46" width="24" height="36" rx="5" fill="#110f1c" />
          <rect x="116" y="46" width="24" height="36" rx="5" fill="#110f1c" />
          <path className="tread" d="M4 78h16m100 0h16" stroke="#44364b" strokeWidth="2" />
          <path
            fill="#f65a24"
            stroke="#331831"
            strokeWidth="3"
            d="M0 67V37l10-8 13-26Q70-3 117 3l13 26 10 8v30z"
          />
          <path fill="#292338" d="M16 30L27 7h86l11 23z" />
          <path fill="#584263" d="M27 7h64L49 27H19z" />
          <path stroke="#ffb060" strokeWidth="3" d="M8 35h124M27 3h86" />
          <rect x="4" y="42" width="132" height="17" rx="4" fill="#561e32" />
          <path className="lights" stroke="#ff4831" strokeWidth="10" d="M10 50h34m52 0h34" />
          <path stroke="#ffe4a8" strokeWidth="3" d="M11 49h30m58 0h30" />
          <rect x="55" y="52" width="30" height="12" rx="2" fill="#ffdda0" />
          <path stroke="#241b2a" strokeWidth="8" d="M0 70h140" />
        </g>
      </g>
    </svg>
  );
}
