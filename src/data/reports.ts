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
 :root[data-theme=dark]{color-scheme:dark;--bg:#121215;--card:#1b1b21;--tx:#fafafa;--ink:#fafafa;--mu:#b5b5c0;--muted:#b5b5c0;--bd:#34343f;--ac:#80b8ff;--ok:#57d9a0;--bad:#ff8386;--orange:#fb923c}
 [data-theme=dark] body{background:#121215;color:#fafafa}
 [data-theme=dark] main>:is(h2,h3,.sub){color:#fafafa}
 [data-theme=dark] main>div:not(.tags,.sub),[data-theme=dark] main>section{background:#f7f8fb;color:#17212b;--card:white;--tx:#17212b;--mu:#4b5965;--ink:#17212b;--ac:#075fa6;--bd:#d9e0e5;--ok:#187547;--bad:#bd3e3e;--orange:#b64305;--muted:#4b5965;--bg:white;border-radius:14px;padding:12px}
 [data-theme=dark] main :is(section,div) :is(h2,h3){color:#17212b}
 [data-theme=dark] main :is(.kpis,.cards,.overview,.summary,.grid2):has(.c,.k){background:transparent;padding:0}
 [data-theme=dark] main :is(.k,.c){background:#1d1d23;border:1px solid #393942;color:#fafafa}
 [data-theme=dark] main .c h3{color:#b1ceff}
 [data-theme=dark] main .c p,[data-theme=dark] main .k small{color:#d4d4dc}
 [data-theme=dark] main .k b{color:#ff9d62}
 [data-theme=dark] main .c:before{color:#17613d}
 [data-theme=dark] .tags span{color:#cbdfff;background:#1a293e;border-color:#35455a}
 @keyframes grow{from{transform:scaleX(.05)}}
 @media(prefers-reduced-motion:no-preference){.revealed{transform-origin:left;animation:grow .6s ease-out}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 </style></head>`,
    );
}
