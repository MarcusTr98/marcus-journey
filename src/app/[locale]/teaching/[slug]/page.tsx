import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowIcon from "@/components/ArrowIcon";
import { isLanguage, languages } from "@/data/locales";
import { teachingStudies } from "@/data/teachingStudies";
import type { Language } from "@/types";

const pageCopy = {
  vi: {
    back: "Quay lại portfolio",
    kicker: "ĐÀO TẠO CÔNG NGHỆ",
    path: "Lộ trình chuyên đề",
    outcome: "Thử thách / sản phẩm đầu ra",
    note: "Khung nội dung có thể điều chỉnh theo cấp độ người học và thời lượng buổi học.",
    home: "Marcus Tran · Portfolio",
  },
  en: {
    back: "Back to portfolio",
    kicker: "TECHNOLOGY EDUCATION",
    path: "Learning path",
    outcome: "Challenge / takeaway",
    note: "This outline can be adapted to the learner level and available class time.",
    home: "Marcus Tran · Portfolio",
  },
  zh: {
    back: "返回作品集",
    kicker: "科技教育",
    path: "专题学习路径",
    outcome: "实践挑战 / 学习成果",
    note: "可根据学习者水平和课程时长调整内容框架。",
    home: "Marcus Tran · 作品集",
  },
} as const;

type TeachingPageProps = { params: Promise<{ locale: string; slug: string }> };

function findStudy(locale: Language, slug: string) {
  return teachingStudies[locale].find((study) => study.slug === slug);
}

export function generateStaticParams() {
  return languages.flatMap((locale) =>
    teachingStudies[locale].map((study) => ({ locale, slug: study.slug })),
  );
}

export async function generateMetadata({ params }: TeachingPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLanguage(locale)) return {};
  const study = findStudy(locale, slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.intro,
  };
}

export default async function TeachingCasePage({ params }: TeachingPageProps) {
  const { locale, slug } = await params;
  if (!isLanguage(locale)) notFound();
  const study = findStudy(locale, slug);
  if (!study) notFound();

  const copy = pageCopy[locale];

  return (
    <main className="teaching-case-page">
      <nav className="teaching-case-nav" aria-label={copy.back}>
        <a href={`/${locale}#case-studies`}>
          <ArrowIcon direction="right" /> {copy.back}
        </a>
        <div>
          {languages.map((language) => (
            <a
              href={`/${language}/teaching/${slug}`}
              aria-current={locale === language ? "page" : undefined}
              key={language}
            >
              {language.toUpperCase()}
            </a>
          ))}
        </div>
      </nav>

      <header className="teaching-case-hero">
        <div>
          <span className="kicker">{copy.kicker}</span>
          <span className="teaching-case-label">{study.label}</span>
          <h1>{study.title}</h1>
          <p>{study.intro}</p>
        </div>
        <Image
          src={`/images/projects/${study.image}.svg`}
          alt=""
          width={640}
          height={420}
          priority
        />
      </header>

      <section className="teaching-case-content" aria-labelledby="teaching-path-title">
        <div className="teaching-case-section-heading">
          <span>01</span>
          <h2 id="teaching-path-title">{copy.path}</h2>
        </div>
        <div className="teaching-case-steps">
          {study.topics.map((topic, index) => (
            <article key={topic}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{topic}</h3>
              <div className="teaching-case-step-line" aria-hidden="true" />
            </article>
          ))}
        </div>

        <aside className="teaching-case-outcome">
          <span>{copy.outcome}</span>
          <p>{study.outcome}</p>
        </aside>
        <p className="teaching-case-note">{copy.note}</p>
      </section>

      <footer className="teaching-case-footer">
        <a href={`/${locale}#case-studies`}>
          {copy.home} <ArrowIcon direction="right" />
        </a>
      </footer>
    </main>
  );
}
