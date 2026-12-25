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
  return {
    title: entries(locale).find((p) => p.id === slug)?.title,
    alternates: {
      canonical: "/" + locale + "/work/" + slug,
      languages: Object.fromEntries(languages.map((l) => [l, "/" + l + "/work/" + slug])),
    },
  };
}
export default async function Work({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLanguage(locale) || !entries(locale).some((p) => p.id === slug)) notFound();
  return <Portfolio language={locale} slug={slug} report={await reportFor(slug, locale)} />;
}
