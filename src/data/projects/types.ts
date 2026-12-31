type Layer = [
  icon: "Monitor" | "Server" | "Database" | "Network" | "ShieldCheck" | "Blocks",
  label: string,
  technologies: string[],
];
export interface ProjectContent {
  id: string;
  published?: boolean;
  category: "commercial" | "community" | "academic" | "graduation";
  title: string;
  date: string;
  stack: string[];
  intro: string;
  role?: string;
  badge?: string;
  url?: string;
  repository?: string;
  action?: "demo" | "download" | "learn" | "visit";
  embed?: boolean;
  milestone?: string;
  description?: string;
  features?: { name: string; text: string }[];
  steps?: [string, string] | [string, string, string];
  challenge?: string;
  architecture?: [title: string, layers: Layer[]];
  migration?: { from: string; to: string; note: string };
  workflow?: "tasks" | "sentry" | "response";
  gallery?: string[];
  mobile?: string[];
  sampleData?: boolean;
  coverIndex?: number;
  socialImage?: string;
  cardImage?: string;
  mobileCard?: string;
}
export type ProjectDefinition = (
  t: (vi: string, en: string, zh: string) => string,
) => ProjectContent;
export type Project = ProjectContent & { featured: boolean; group: string };
