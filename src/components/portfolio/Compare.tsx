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
  const days = metric === "15 → 7";
  const remaining = days ? (7 / 15) * 100 : 100 - Number.parseFloat(metric.replace("−", ""));
  return (
    <section className="compare contrast">
      {[t("Trước", "Before", "之前"), t("Sau", "After", "之后")].map((label, i) => (
        <div key={label}>
          <strong>
            {label} · {metric === "15 → 7" ? (i ? 7 : 15) : i ? metric : "100%"}
          </strong>
          <div aria-hidden="true" className="comparisonBar">
            <i style={{ width: (i ? remaining : 100) + "%" }} />
          </div>
          <span>{steps[i ? 2 : 0]}</span>
        </div>
      ))}
    </section>
  );
}
