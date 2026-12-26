"use client";

import { useEffect } from "react";
import { clamp } from "@/lib/utils";
import { useJourneyStore } from "@/stores/journeyStore";

function getJourneyStartPosition() {
  const marker = document.getElementById("journey-start");
  return marker ? marker.getBoundingClientRect().top + scrollY : innerHeight * 0.86;
}

export function useJourneyNavigation() {
  const started = useJourneyStore((state) => state.started);
  const setProgress = useJourneyStore((state) => state.setProgress);
  const navigationPinned = useJourneyStore((state) => state.navigationPinned);
  const setNavigationPinned = useJourneyStore((state) => state.setNavigationPinned);

  useEffect(() => {
    const syncProgress = () => {
      if (!started || navigationPinned) return;
      const track = document.getElementById("journey-track");
      if (!track) return;
      const startAt = getJourneyStartPosition();
      const finishAt = track.offsetTop + track.offsetHeight - innerHeight * 1.25;
      setProgress(clamp((scrollY - startAt) / Math.max(finishAt - startAt, 1)));
    };
    addEventListener("scroll", syncProgress, { passive: true });
    syncProgress();
    return () => removeEventListener("scroll", syncProgress);
  }, [navigationPinned, setProgress, started]);

  useEffect(() => {
    if (!navigationPinned) return;
    const track = document.getElementById("journey-track");
    const checkpointProgress = useJourneyStore.getState().vehicleProgress;
    if (track) {
      const startAt = getJourneyStartPosition();
      const finishAt = track.offsetTop + track.offsetHeight - innerHeight * 1.25;
      scrollTo({ top: startAt + checkpointProgress * Math.max(finishAt - startAt, 1) });
    }
    const lockedAt = performance.now();
    const arm = () => {
      if (performance.now() - lockedAt >= 700) setNavigationPinned(false);
    };
    addEventListener("wheel", arm, { passive: true });
    addEventListener("touchstart", arm, { passive: true });
    return () => {
      removeEventListener("wheel", arm);
      removeEventListener("touchstart", arm);
    };
  }, [navigationPinned, setNavigationPinned]);
}
