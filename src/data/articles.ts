import type { Language } from "@/types";

// Publish a localized article at /[locale]/work/[id] and in the reading list.
// IDs share the work catalog namespace.
export type Article = {
  id: string;
  date: string;
  content: Record<Language, { title: string; paragraphs: string[] }>;
};
export const articles: Article[] = [];
