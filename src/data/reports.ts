import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Language } from "@/types";

// Keep the original interactive charts isolated from the portfolio stylesheet.
const files: Record<string, [string, string]> = {
  waste: ["lean-sweep", "lean-sweep.en"],
  training: ["train-to-role", "train-to-role.en"],
  tpm: ["tpm-handover", "tpm-machine-tools.en"],
};
export async function reportFor(id: string, language: Language) {
  if (!Object.hasOwn(files, id)) return;
  const name = files[id][language === "vi" ? 0 : 1];
  const html = await readFile(path.join(process.cwd(), "public", "cases", name + ".html"), "utf8");
  return html
    .replace(
      /\[(CẦN BỔ SUNG|TO BE ADDED)\][^<]+/g,
      language === "vi"
        ? "Các nhóm lãng phí được phân tích riêng theo thao tác, vị trí làm việc và thời gian chờ."
        : "Waste is broken down by task, workstation layout and waiting time.",
    )
    .replace(
      "</head>",
      `<style>
 :root{--bd:#dedee6;--ac:#225bbb;--tx:#19191e}
 main{padding:0!important;margin:0!important;max-width:none}
 .case-topbar,footer,h1,main>.note{display:none!important}
 h2{letter-spacing:-.035em}
 .k,.c,.idea-card{border-radius:16px}
 .tags span{background:#f5f8ff;color:#245092;border-color:#bdd3ff}
 @media(max-width:550px){body{font-size:14px}main{overflow-wrap:anywhere}svg{max-width:100%}}
 </style></head>`,
    );
}
