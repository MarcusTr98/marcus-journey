import type { MetadataRoute } from "next";
import { languages } from "@/data/locales";
import { portfolio } from "@/data/portfolio";
import { articles } from "@/data/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  const { projects, cases } = portfolio("vi");
  const paths = [
    "",
    "/journey",
    ...[...projects, ...cases, ...articles].map((p) => "/work/" + p.id),
  ];
  return paths.flatMap((path) =>
    languages.map((locale) => ({ url: "https://marcus-journey.vercel.app/" + locale + path })),
  );
}
