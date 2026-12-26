import type { Language } from "@/types";
import { translator } from "@/data/portfolio";
export function Compare({
  language,
  steps,
  metric,
}: {
  language: Language;
  steps: string[];
  metric: string;
}) {
  const t = translator(language);
  return (
    <section className="compare contrast">
      {[t("Trước", "Before", "之前"), t("Sau", "After", "之后")].map((label, i) => (
        <div key={label}>
          <strong>
            {label} · {metric === "15 → 7" ? (i ? 7 : 15) : i ? metric : "100%"}
          </strong>
          <span>{steps[i ? 2 : 0]}</span>
        </div>
      ))}
    </section>
  );
}
