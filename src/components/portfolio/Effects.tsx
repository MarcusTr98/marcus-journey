"use client";
import { useEffect, useState, type PointerEvent, type ReactElement, type ReactNode } from "react";
import { LazyMotion, MotionConfig, useScroll, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
const features = () => import("@/components/ui/features").then((mod) => mod.default);
export function Effects({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={features}>
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={180}>{children}</TooltipProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
export function Hint({ children, label }: { children: ReactElement; label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent sideOffset={7}>{label}</TooltipContent>
    </Tooltip>
  );
}
export function Progress() {
  const { scrollYProgress } = useScroll();
  return <m.div aria-hidden className="readProgress" style={{ scaleX: scrollYProgress }} />;
}
export function Indicator({ id }: { id: string }) {
  return (
    <m.i
      aria-hidden
      className="indicator"
      layoutId={id}
      transition={{ duration: 0.25, ease: "easeOut" }}
    />
  );
}
// Magic UI Magic Card gradient, applied to the existing interactive surface.
export function spotlight(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget,
    box = el.getBoundingClientRect();
  el.style.setProperty("--mx", e.clientX - box.left + "px");
  el.style.setProperty("--my", e.clientY - box.top + "px");
}
export function useActiveSection() {
  const [active, set] = useState("");
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main>section[id], #case-studies, #contact"),
    );
    const update = () => {
      const nearEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 5;
      const current = sections
        .filter(
          (s) =>
            s.getBoundingClientRect().top <= innerHeight * 0.35 &&
            (s.id !== "case-studies" || s.getBoundingClientRect().bottom > innerHeight * 0.35),
        )
        .pop();
      set((nearEnd ? sections.at(-1) : current)?.id || "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}
export function useAppear() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((items) =>
      items.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        target.animate(
          [
            { opacity: 0.25, transform: "translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 380,
            easing: "ease-out",
            delay: target.matches(".skillGrid>*")
              ? Array.from(target.parentNode!.children).indexOf(target) * 55
              : 0,
          },
        );
      }),
    );
    document
      .querySelectorAll(".skillGrid>div,main>section[id], #case-studies, #contact,.detail section")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reduced]);
}
