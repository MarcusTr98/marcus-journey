"use client";

import { useEffect } from "react";
import { clamp } from "@/lib/utils";
import { useJourneyStore } from "@/stores/journeyStore";

function trackBounds() {
  const track = document.getElementById("journey-track");
  if (!track) return null;
  const marker = document.getElementById("journey-start");
  const start = marker ? marker.getBoundingClientRect().top + scrollY : innerHeight * 0.86;
  const finish = track.offsetTop + track.offsetHeight - innerHeight * 1.25;
  return { start, length: Math.max(1, finish - start) };
}

export function useJourneyNavigation() {
  const started = useJourneyStore((state) => state.started);
  const setProgress = useJourneyStore((state) => state.setProgress);
  const navigationPinned = useJourneyStore((state) => state.navigationPinned);
  const setNavigationPinned = useJourneyStore((state) => state.setNavigationPinned);

  useEffect(() => {
    const syncProgress = () => {
      if (!started || navigationPinned) return;
      const bounds = trackBounds();
      if (bounds) setProgress(clamp((scrollY - bounds.start) / bounds.length));
    };
    addEventListener("scroll", syncProgress, { passive: true });
    syncProgress();
    return () => removeEventListener("scroll", syncProgress);
  }, [navigationPinned, setProgress, started]);

  useEffect(() => {
    if (!navigationPinned) return;
    const align = () => {
      const bounds = trackBounds();
      if (bounds)
        scrollTo({
          top: bounds.start + useJourneyStore.getState().vehicleProgress * bounds.length,
          behavior: "instant",
        });
    };
    align();
    const lockedAt = performance.now();
    const arm = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".milestone-panel-details"))
        return;
      if (
        event instanceof KeyboardEvent &&
        !["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)
      )
        return;
      if (performance.now() - lockedAt >= 700) setNavigationPinned(false);
    };
    addEventListener("resize", align);
    addEventListener("keydown", arm);
    addEventListener("wheel", arm, { passive: true });
    addEventListener("touchstart", arm, { passive: true });
    return () => {
      removeEventListener("resize", align);
      removeEventListener("keydown", arm);
      removeEventListener("wheel", arm);
      removeEventListener("touchstart", arm);
    };
  }, [navigationPinned, setNavigationPinned]);
}
