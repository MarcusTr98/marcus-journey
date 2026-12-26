import { create } from "zustand";

import type { Language } from "@/types";
interface JourneyState {
  currentMilestone: number;
  progress: number;
  vehicleProgress: number;
  language: Language;
  started: boolean;
  requestedMilestone: number | null;
  navigationPinned: boolean;
  minorUpgradePulse: number;
  setProgress: (v: number) => void;
  setVehicleProgress: (v: number) => void;
  setCurrentMilestone: (v: number) => void;
  setLanguage: (v: Language) => void;
  start: () => void;
  requestMilestone: (v: number | null) => void;
  setNavigationPinned: (v: boolean) => void;
  triggerMinorUpgrade: () => void;
  resetJourney: () => void;
}
export const useJourneyStore = create<JourneyState>()((set) => ({
  currentMilestone: -1,
  progress: 0,
  vehicleProgress: 0,
  language: "vi",
  started: false,
  requestedMilestone: null,
  navigationPinned: false,
  minorUpgradePulse: 0,
  setProgress: (progress) => set({ progress }),
  setVehicleProgress: (vehicleProgress) => set({ vehicleProgress }),
  setCurrentMilestone: (currentMilestone) => set({ currentMilestone }),
  setLanguage: (language) => set({ language }),
  start: () => set({ started: true }),
  requestMilestone: (requestedMilestone) => set({ requestedMilestone }),
  setNavigationPinned: (navigationPinned) => set({ navigationPinned }),
  triggerMinorUpgrade: () => set((state) => ({ minorUpgradePulse: state.minorUpgradePulse + 1 })),
  resetJourney: () =>
    set({
      started: false,
      progress: 0,
      vehicleProgress: 0,
      currentMilestone: -1,
      minorUpgradePulse: 0,
      requestedMilestone: null,
      navigationPinned: false,
    }),
}));
