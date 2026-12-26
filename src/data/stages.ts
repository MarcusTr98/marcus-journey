import type { JourneyStage, Language } from "@/types";

export const stageOrder: JourneyStage[] = [
  "foundation",
  "transformation",
  "present",
  "destination",
];

const stageLabels: Record<Language, Record<JourneyStage, string>> = {
  vi: {
    foundation: "Nhà máy",
    transformation: "Chuyển ngành",
    present: "Xây sản phẩm",
    destination: "Tương lai",
  },
  en: {
    foundation: "The Factory",
    transformation: "The Turning Point",
    present: "The Builder",
    destination: "The Future",
  },
  zh: {
    foundation: "工厂",
    transformation: "职业转型",
    present: "产品开发",
    destination: "未来",
  },
};

export function getStageLabel(language: Language, stage: JourneyStage) {
  return stageLabels[language][stage];
}
