import { existsSync } from "node:fs";
import { projectMedia, phoneImage } from "../src/data/projects/media";
import { articles } from "../src/data/articles";
import { expect, test } from "@playwright/test";
import { getMilestones } from "../src/data/i18n";
import { languages } from "../src/data/locales";
import { milestones } from "../src/data/milestones";
import { landmarkMeta } from "../src/data/landmarks";
import { portfolio } from "../src/data/portfolio";
import { career } from "../src/data/career";
import { Color } from "three";
import { nightWeight, skyAt } from "../src/components/world/daylight";
import { journeyHighlights } from "../src/data/journeyHighlights";
import { MINOR_LEARNING_POSITION, VIDEO_LEARNING_POSITION } from "../src/data/journeyPath";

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

test("commercial privacy, simulation disclosures and linked work", () => {
  for (const lang of languages) {
    const { projects, cases, groups, simulation } = portfolio(lang);
    const entries = [...projects, ...cases, ...articles];
    const ids = new Set(entries.map((p) => p.id));
    expect(projects.filter((p) => p.url?.includes("github.com"))).toHaveLength(0);
    expect(ids.size).toBe(entries.length);
    const publicPages = {
      response: "https://ptds-hongbang.onrender.com",
      sentry: "https://marcustr98.github.io/USB-Sentry-Download/",
      tasks: "https://marcustr98.github.io/giao-viec-nhanh/",
      money: "https://marcustr98.github.io/MoneyMarcusMoney/",
    };
    for (const [id, url] of Object.entries(publicPages)) {
      const matches = projects.filter((p) => p.url === url);
      expect(matches).toHaveLength(1);
      expect(matches[0]).toMatchObject({ id, group: groups[id === "money" ? 1 : 0] });
    }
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
test("the driving route has eleven ordered stops with localized stories", () => {
  const positions = milestones.map((item) => item.position[2]);
  positions.splice(3, 0, MINOR_LEARNING_POSITION[2], VIDEO_LEARNING_POSITION[2]);
  expect(positions).toHaveLength(11);
  expect(positions.every((z, i) => i === 0 || z < positions[i - 1])).toBe(true);
  for (const lang of languages) {
    const highlights = journeyHighlights(lang);
    for (const id of [...milestones.map((m) => m.id), "it-club", "video-learning"])
      expect(highlights[id].length).toBeGreaterThan(0);
  }
});
test("city lights fade before the rainbow and work in reverse", () => {
  const sky = new Color();
  expect(nightWeight(0.78)).toBe(1);
  for (const p of [0.92, 0.985, 1, 0.92]) {
    expect(nightWeight(p)).toBe(0);
    skyAt(p, sky);
    expect(sky.b).toBeGreaterThan(sky.g);
    expect(sky.g).toBeGreaterThan(sky.r);
    expect(sky.g).toBeGreaterThan(0.45);
  }
  expect(skyAt(0.78, sky).g).toBeLessThan(0.15);
});

test("published projects have complete media, translations and architecture references", () => {
  const expected = portfolio("vi").projects.map((p) => p.id);
  for (const language of languages) {
    const { projects } = portfolio(language);
    expect(projects.map((p) => p.id)).toEqual(expected);
    for (const project of projects) {
      const { id, stack, gallery = [], mobile = [], architecture } = project;
      expect(id).toMatch(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
      expect(existsSync("src/data/projects/" + id + ".ts"), id).toBeTruthy();
      expect(stack.length, id).toBeGreaterThan(0);
      for (const text of [project.title, project.date, project.intro, ...gallery, ...mobile])
        expect(text.trim(), id).not.toBe("");
      if (architecture)
        for (const [, name, tech] of architecture[1]) {
          expect(name.trim()).not.toBe("");
          for (const item of tech) expect(stack, id).toContain(item);
        }
      if (project.coverIndex !== undefined) expect(project.coverIndex).toBeLessThan(gallery.length);
      const paths = new Set(Object.values(projectMedia(project)));
      gallery.forEach((_, i) => {
        paths.add("/products/" + id + "/" + i + ".webp");
        paths.add("/products/" + id + "/" + i + "-small.webp");
      });
      if (mobile.length) paths.add(phoneImage(project, 0, true));
      mobile.forEach((_, i) => paths.add(phoneImage(project, i)));
      for (const asset of paths) expect(existsSync("public" + asset), asset).toBe(true);
    }
  }
});
