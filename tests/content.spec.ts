import { expect, test } from "@playwright/test";
import { getMilestones } from "../src/data/i18n";
import { languages } from "../src/data/locales";
import { milestones } from "../src/data/milestones";
import { landmarkMeta } from "../src/data/landmarks";

test("every milestone has complete localized content", () => {
  for (const language of languages) {
    const localized = getMilestones(language);
    expect(localized).toHaveLength(milestones.length);
    expect(localized.map(({ id }) => id)).toEqual(milestones.map(({ id }) => id));
    for (const item of localized) {
      expect(landmarkMeta[item.id], `Missing landmark design for ${item.id}`).toBeTruthy();
      expect(item.role.trim()).not.toBe("");
      expect(item.summary.trim()).not.toBe("");
      expect(item.highlights).toHaveLength(4);
      expect(item.upgrade.trim()).not.toBe("");
    }
  }
});

import { portfolio } from "../src/data/portfolio";
import { career } from "../src/data/career";
test("commercial privacy, simulation disclosures and linked work", () => {
  for (const lang of languages) {
    const { projects, cases, groups, simulation } = portfolio(lang);
    const ids = new Set([...projects, ...cases].map((p) => p.id));
    expect(projects.filter((p) => p.url?.includes("github.com"))).toHaveLength(0);
    expect(ids.size).toBe(12);
    for (const p of projects.filter((p) => p.group === groups[0]))
      if (p.id === "response") expect(p.url).toBe("https://ptds-hongbang.onrender.com");
      else expect(p.url).toMatch(/github.io\/USB-Sentry-Download|giao-viec-nhanh\//);
    for (const row of Object.values(career(lang)).flat())
      for (const id of row[3]) expect(ids.has(id)).toBe(true);
    expect(getMilestones(lang)[0].summary).not.toContain(simulation);
    expect(JSON.stringify([getMilestones(lang), projects, cases])).not.toMatch(
      /robocon|hồng bàng|bchqs/i,
    );
  }
});

test("published reports use local diagrams and contain no embedded records or scripts", async () => {
  const { readFile } = await import("node:fs/promises");
  for (const id of ["training", "waste", "tpm"])
    for (const lang of ["en", "vi"]) {
      const html = await readFile("src/reports/" + id + "." + lang + ".html", "utf8");
      expect(html).not.toMatch(
        /<(?:script|iframe|object|embed|img)\b|\b(?:src|href)=["'](?!#)|data:|mailto:|@\w+\.|\b(?:Toyota|Boshoku)\b|\b0\d{9}\b/i,
      );
    }
});
