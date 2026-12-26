import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
export default function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const sync = () => setVisible(window.scrollY > 320);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  if (!visible) return null;
  return (
    <button
      className="backTop"
      aria-label={label}
      title={label}
      onClick={() => {
        if (location.hash)
          history.replaceState(history.state, "", location.pathname + location.search);
        document.getElementById("top")?.focus({ preventScroll: true });
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      }}
    >
      <ArrowUp size={21} />
    </button>
  );
}
