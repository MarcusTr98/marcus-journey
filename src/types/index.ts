export type Language = "vi" | "en" | "zh";
export interface Milestone {
  id: string;
  shortTitle: string;
  title: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  accent: string;
  upgrade: string;
  projectLinks?: { label: string; url: string }[];
}
