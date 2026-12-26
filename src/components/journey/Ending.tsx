import { useState } from "react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
export function Share({ language }: { language: Language }) {
  const [copied, set] = useState(false);
  const t = translator(language);
  return (
    <button
      onClick={async () => {
        const url = location.origin + "/" + language + "/journey";
        try {
          if (navigator.share) {
            await navigator.share({ title: "Marcus Tran · Journey", url });
            return;
          }
          await navigator.clipboard.writeText(url);
          set(true);
        } catch (error) {
          if ((error as Error).name !== "AbortError")
            window.prompt(t("Sao chép liên kết", "Copy link", "复制链接"), url);
        }
      }}
    >
      {copied ? t("Đã sao chép", "Copied", "已复制") : t("Chia sẻ", "Share", "分享")}
    </button>
  );
}
export function Finale() {
  return (
    <span className="fireworks" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <i key={i} />
      ))}
    </span>
  );
}
