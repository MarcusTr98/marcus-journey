import type { Language } from "@/types";

export const languages: readonly Language[] = ["vi", "en", "zh"];

export function isLanguage(value: string): value is Language {
  return languages.includes(value as Language);
}

export const localeMetadata = {
  vi: {
    title: "Marcus Tran · Software Developer",
    description: "Marcus Tran phát triển phần mềm số hóa quy trình và công cụ học trực tuyến.",
  },
  en: {
    title: "Marcus Tran · Software Developer",
    description: "Software for workflow digitalization and online learning by Marcus Tran.",
  },
  zh: {
    title: "Marcus Tran · 软件开发者",
    description: "Marcus Tran 的流程数字化与在线教育软件项目。",
  },
};

export const socialImage = {
  url: "/marcus-journey.png",
  width: 1200,
  height: 630,
  alt: "Marcus Tran · Software Developer",
};
export const socialLocales = { vi: "vi_VN", en: "en_US", zh: "zh_CN" };
