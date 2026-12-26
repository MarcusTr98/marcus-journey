import { socialImage, socialLocales } from "@/data/locales";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Portfolio from "@/components/portfolio/Portfolio";
import { isLanguage, languages, localeMetadata } from "@/data/locales";

export function generateStaticParams() {
  return languages.map((locale) => ({ locale }));
}

type LocalePageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLanguage(locale)) return {};
  const content = localeMetadata[locale];
  return {
    title: { absolute: content.title },
    description: content.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { vi: "/vi", en: "/en", "zh-CN": "/zh" },
    },
    openGraph: {
      title: content.title,
      description: content.description,
      locale: socialLocales[locale],
      images: [socialImage],
      url: "/" + locale,
    },
  };
}

export default async function LocalizedHome({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLanguage(locale)) notFound();
  return <Portfolio language={locale} />;
}
