import { Home, Layers, Search, Route, Mail } from "lucide-react";
import { useEffect, useRef } from "react";
import { useActiveSection } from "./Effects";
export default function Dock({
  home,
  nav,
  open,
  search,
  label,
}: {
  home: string;
  nav: string[][];
  open: () => void;
  search: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null),
    active = useActiveSection();
  useEffect(() => {
    let last = scrollY;
    ref.current?.classList.toggle("away", scrollY < 100);
    function sync() {
      if (Math.abs(scrollY - last) < 9) return;
      ref.current?.classList.toggle(
        "away",
        scrollY < 100 ||
          (scrollY > last &&
            scrollY > 90 &&
            scrollY + innerHeight < document.documentElement.scrollHeight - 20),
      );
      last = scrollY;
    }
    addEventListener("scroll", sync, { passive: true });
    return () => removeEventListener("scroll", sync);
  }, []);
  return (
    <div className="dock away" ref={ref}>
      <a href={home + "#top"} aria-label={label}>
        <Home />
      </a>
      {nav.map(([id, name], i) =>
        i === 2 ? null : (
          <a
            key={id}
            href={home + "#" + id}
            aria-label={name}
            aria-current={active === id ? "location" : undefined}
          >
            {i === 0 ? <Layers /> : i === 1 ? <Route /> : <Mail />}
          </a>
        ),
      )}
      <button aria-label={search} onClick={open}>
        <Search />
      </button>
    </div>
  );
}
