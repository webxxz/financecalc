import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import { article as howMuchToSaveForRetirement } from "@/content/learn/how-much-to-save-for-retirement";
import { article as howToSaveIncomeTax } from "@/content/learn/how-to-save-income-tax";
import { article as rentVsBuyGuide } from "@/content/learn/rent-vs-buy-guide";
import { article as sipVsLumpSum } from "@/content/learn/sip-vs-lump-sum";
import { article as whatIsEmi } from "@/content/learn/what-is-emi";

type LearnArticle = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  content: string;
  relatedCalculators: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

const ARTICLES: Record<string, LearnArticle> = {
  [whatIsEmi.slug]: whatIsEmi,
  [sipVsLumpSum.slug]: sipVsLumpSum,
  [howToSaveIncomeTax.slug]: howToSaveIncomeTax,
  [rentVsBuyGuide.slug]: rentVsBuyGuide,
  [howMuchToSaveForRetirement.slug]: howMuchToSaveForRetirement,
};

function parseBold(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={`bold-${i}`} className="font-semibold text-content-primary">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function renderContent(content: string): React.ReactNode[] {
  const lines = content.split("\n");
  const nodes: React.ReactNode[] = [];
  let paragraph: string[] = [];
  let keyIndex = 0;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    const text = paragraph.join(" ").trim();
    if (text) nodes.push(<p key={`p-${keyIndex++}`}>{parseBold(text)}</p>);
    paragraph = [];
  };

  const isHeading = (line: string) => /^##\s+/.test(line);
  const isTableRow = (line: string) => line.startsWith("|");
  const isBullet = (line: string) => /^-\s+/.test(line);
  const isOrdered = (line: string) => /^\d+\.\s+/.test(line);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      flushParagraph();
      continue;
    }

    if (isHeading(line)) {
      flushParagraph();
      nodes.push(<h2 key={`h2-${keyIndex++}`}>{line.replace(/^##\s+/, "")}</h2>);
      continue;
    }

    if (isTableRow(line)) {
      flushParagraph();
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i].trim());
        i++;
      }
      i--;
      const valid = rows.filter((row) => !row.match(/^\|[\-\s|:]+\|$/));
      if (valid.length) {
        const tableKey = keyIndex++;
        const headers = valid[0].split("|").filter(Boolean).map((cell) => cell.trim());
        const dataRows = valid.slice(1).map((row) => row.split("|").filter(Boolean).map((cell) => cell.trim()));
        nodes.push(
          <div key={`table-${tableKey}`} className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  {headers.map((header, hi) => (
                    <th key={`th-${tableKey}-${hi}`}>{parseBold(header)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataRows.map((row, ri) => (
                  <tr key={`tr-${tableKey}-${ri}`}>
                    {row.map((cell, ci) => (
                      <td key={`td-${tableKey}-${ri}-${ci}`}>{parseBold(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
      continue;
    }

    if (isBullet(line)) {
      flushParagraph();
      const listKey = keyIndex++;
      const items: string[] = [];
      while (i < lines.length && isBullet(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^-\s+/, ""));
        i++;
      }
      i--;
      nodes.push(
        <ul key={`ul-${listKey}`}>
          {items.map((item, j) => (
            <li key={`li-${listKey}-${j}`}>{parseBold(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (isOrdered(line)) {
      flushParagraph();
      const listKey = keyIndex++;
      const items: string[] = [];
      while (i < lines.length && isOrdered(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      i--;
      nodes.push(
        <ol key={`ol-${listKey}`}>
          {items.map((item, j) => (
            <li key={`li-${listKey}-${j}`}>{parseBold(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    paragraph.push(line);
  }

  flushParagraph();
  return nodes;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES[slug];

  if (!article) {
    return {
      title: "Learn",
      description: "Finance learning articles",
    };
  }

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `https://www.financecalc.tech/learn/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://www.financecalc.tech/learn/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: article.title }],
    },
  };
}

export function generateStaticParams() {
  return Object.values(ARTICLES).map((article) => ({ slug: article.slug }));
}

export const revalidate = 3600;

export default async function LearnArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = ARTICLES[slug];

  if (!article) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Organization",
      name: "FinanceCalc",
    },
    publisher: {
      "@type": "Organization",
      name: "FinanceCalc",
    },
    mainEntityOfPage: `https://www.financecalc.tech/learn/${article.slug}`,
  };

  return (
    <div className="space-y-14">
      <JsonLd data={articleSchema} />

      <article className="mx-auto max-w-2xl">
        <header className="border-b border-line pb-6">
          <p className="eyebrow">Learn</p>
          <h1 className="display mt-4 text-[clamp(2rem,4.5vw,3rem)]">{article.title}</h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-content-secondary">{article.description}</p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
            Published {article.publishedAt} · {article.readingTime}
          </p>
        </header>

        <div className="prose mt-8">{renderContent(article.content)}</div>
      </article>

      <section aria-labelledby="related-heading" className="mx-auto max-w-2xl space-y-4">
        <div className="flex items-end justify-between gap-3 border-b border-line pb-3">
          <h2 id="related-heading" className="display-tight text-xl">
            Related calculators
          </h2>
          <Link href="/calculators" className="link text-sm">
            All calculators →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {article.relatedCalculators.map((item) => (
            <Link key={item.href} href={item.href} className="card-hover flex items-center justify-between p-4 text-sm">
              <span className="font-medium text-content-primary">{item.label}</span>
              <span className="text-content-muted" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mx-auto max-w-2xl space-y-3">
        <h2 id="faq-heading" className="display-tight text-xl">
          Frequently asked questions
        </h2>
        {article.faqs.map((faq) => (
          <details key={faq.q} className="card group p-4">
            <summary className="cursor-pointer list-none font-medium text-content-primary">
              <span className="flex items-center justify-between gap-3">
                {faq.q}
                <span className="text-content-muted transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-content-secondary">{faq.a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
