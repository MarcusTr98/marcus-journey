import { activity } from "../reports/activity";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Language } from "@/types";

const source = (file: string) => readFile(path.join(process.cwd(), "src", "reports", file), "utf8");

// These fragments are authored locally. Legacy public URLs redirect to the full case pages.
export async function reportFor(id: string, language: Language) {
  if (!["training", "waste", "tpm"].includes(id)) return;
  const lang = language === "vi" ? "vi" : "en";
  const [theme, styles, content] = await Promise.all([
    source("theme.css"),
    source(id + ".css"),
    source(id + "." + lang + ".html"),
  ]);
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
 <script>document.documentElement.dataset.theme=parent.document.documentElement.dataset.theme||"light"</script>
 <style>${theme}\n${styles}</style></head><body><main>${content.replace(/<!-- (before|activity) -->/g, (_, phase) => activity(id === "training", lang, phase === "before"))}</main></body></html>`;
}
