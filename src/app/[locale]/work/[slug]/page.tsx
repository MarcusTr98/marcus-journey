import { challenge } from "@/data/challenges";
import { allExperience } from "@/data/i18n";
import { socialImage, socialLocales } from "@/data/locales";
import { reportFor } from "@/data/reports";
import { articles } from "@/data/articles";
import { isLanguage, languages } from "@/data/locales";
import { portfolio } from "@/data/portfolio";
import { notFound } from "next/navigation";
import Portfolio from "@/components/portfolio/Portfolio";
type Props = { params: Promise<{ locale: string; slug: string }> };
function entries(locale: (typeof languages)[number]) {
  const { projects, cases } = portfolio(locale);
  return [
    ...projects,
    ...cases,
    ...articles.map((a) => ({ id: a.id, title: a.content[locale].title })),
  ];
}
export function generateStaticParams() {
  return languages.flatMap((locale) => entries(locale).map((p) => ({ locale, slug: p.id })));
}
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLanguage(locale)) return {};
  const item = entries(locale).find((p) => p.id === slug);
  if (!item) return {};
  const { projects, cases } = portfolio(locale);
  const project = projects.find((p) => p.id === slug);
  const description = project?.intro ?? cases.find((c) => c.id === slug)?.steps[0] ?? item.title;
  const image = project?.url
    ? { url: "/products/" + slug + ".webp", alt: item.title }
    : socialImage;
  return {
    title: item.title,
    description,
    openGraph: {
      title: item.title + " · Marcus Tran",
      description,
      locale: socialLocales[locale],
      url: "/" + locale + "/work/" + slug,
      images: [image],
    },
    alternates: {
      canonical: "/" + locale + "/work/" + slug,
      languages: Object.fromEntries(languages.map((l) => [l, "/" + l + "/work/" + slug])),
    },
  };
}
export default async function Work({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLanguage(locale) || !entries(locale).some((p) => p.id === slug)) notFound();
  const milestone = portfolio(locale).projects.find((p) => p.id === slug)?.milestone;
  const item = milestone ? allExperience(locale).find((m) => m.id === milestone) : undefined;
  const original = item
    ? { role: item.role, summary: item.summary, highlights: item.highlights }
    : undefined;
  return (
    <Portfolio
      engineering={challenge(slug, locale)}
      original={original}
      language={locale}
      slug={slug}
      report={await reportFor(slug, locale)}
    />
  );
}
