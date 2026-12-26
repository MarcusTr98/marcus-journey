"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

// Each card represents one of eleven simulated improvements, spread over three phases.
function setupBoard(main: HTMLElement, reduced: boolean) {
  const board = main.querySelector("#board");
  if (!board) return;
  const cards = Array.from(board.querySelectorAll<HTMLElement>(".cd"));
  const play = main.querySelector<HTMLButtonElement>("#play")!;
  const step = main.querySelector<HTMLButtonElement>("#step")!;
  const reset = main.querySelector<HTMLButtonElement>("#reset")!;
  const meter = main.querySelector<HTMLElement>("#mf")!;
  const counter = main.querySelector("#mv")!;
  const vi = main.ownerDocument.documentElement.lang === "vi";
  const labels = vi
    ? ["Tiếp tục", "Tạm dừng", "Xong", "Lãng phí", "Đã loại bỏ"]
    : ["Continue", "Pause", "Done", "Waste", "Removed"];
  let index = 0,
    timer: number | undefined;
  function render() {
    const value = 100 - (30 * index) / cards.length;
    counter.textContent = String(Math.round(value));
    meter.style.width = value + "%";
    meter.style.backgroundPosition = 100 * (1 - index / cards.length) + "% 0";
    const current = cards[index - 1]?.parentElement;
    board?.querySelectorAll(".ph").forEach((el) => el.classList.toggle("on", el === current));
    cards.forEach((card, i) => {
      card.classList.toggle("done", i < index);
      card.querySelector("i")!.textContent = labels[i < index ? 4 : 3];
    });
    step.disabled = play.disabled = index === cards.length;
    play.textContent = labels[play.disabled ? 2 : timer === undefined ? 0 : 1];
  }
  function stop() {
    window.clearInterval(timer);
    timer = undefined;
  }
  function advance() {
    index = Math.min(cards.length, index + 1);
    if (index === cards.length) stop();
    render();
  }
  function run() {
    timer = window.setInterval(advance, 900);
    render();
  }
  play.onclick = () => {
    if (timer === undefined) run();
    else {
      stop();
      render();
    }
  };
  step.onclick = () => {
    stop();
    advance();
  };
  reset.onclick = () => {
    stop();
    index = 0;
    if (reduced) render();
    else run();
  };
  if (!reduced) run();
  return () => {
    stop();
    play.onclick = step.onclick = reset.onclick = null;
  };
}

function observeReport(frame: HTMLIFrameElement, main: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const resize = new ResizeObserver(() => {
    frame.style.height = Math.ceil(main.getBoundingClientRect().height + 30) + "px";
  });
  resize.observe(main);
  const charts = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        charts.unobserve(entry.target);
      }
  });
  if (reduced) main.querySelectorAll("svg").forEach((el) => el.pauseAnimations());
  else
    main
      .querySelectorAll(".compare-fill,.result-chart-fill,.fill")
      .forEach((el) => charts.observe(el));
  const doc = main.ownerDocument,
    vi = doc.documentElement.lang === "vi";
  const controls = Array.from(main.querySelectorAll(".grid2,.idea-visuals"), (pair) => {
    const button = doc.createElement("button");
    button.className = "pairZoom";
    function update(expanded: boolean) {
      button.setAttribute("aria-pressed", String(expanded));
      button.textContent = expanded
        ? vi
          ? "− Thu nhỏ"
          : "− Zoom out"
        : vi
          ? "+ Phóng to so sánh"
          : "+ Zoom in";
      pair.scrollLeft = 0;
    }
    update(false);
    button.onclick = () => update(button.getAttribute("aria-pressed") !== "true");
    pair.before(button);
    return button;
  });
  const cleanup = setupBoard(main, reduced);
  return () => {
    controls.forEach((button) => button.remove());
    resize.disconnect();
    charts.disconnect();
    cleanup?.();
  };
}

export default function Report({ html, title }: { html: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    const root = ref.current?.contentDocument?.documentElement;
    if (root)
      root.dataset.theme = resolvedTheme || document.documentElement.dataset.theme || "light";
  }, [resolvedTheme]);
  useEffect(() => {
    const frame = ref.current!;
    let cleanup: (() => void) | undefined;
    function connect() {
      cleanup?.();
      const main = frame.contentDocument?.querySelector("main");
      if (main) cleanup = observeReport(frame, main);
    }
    frame.addEventListener("load", connect);
    connect();
    return () => {
      frame.removeEventListener("load", connect);
      cleanup?.();
    };
  }, [html]);
  return <iframe ref={ref} className="kaizenReport" title={title} srcDoc={html} />;
}
