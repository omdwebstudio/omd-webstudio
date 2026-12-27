import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { getInsightBySlug, insights } from "@/data/insights";
import { getServiceBySlug } from "@/data/services";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: `${article.title} | Insights | OMD Webstudio`,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedDate,
  });
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const relatedService = getServiceBySlug(article.relatedServiceSlug);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />

      <article>
        <header className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-6 lg:px-10">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-soft-grey transition-colors hover:text-champagne"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Insights</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.16em] text-champagne">
              <span>{article.category}</span>
              <span className="text-soft-grey">·</span>
              <span className="text-soft-grey">{article.publishedDate}</span>
              <span className="text-soft-grey">·</span>
              <span className="text-soft-grey">{article.readingTime}</span>
            </div>

            <h1 className="mt-5 font-serif text-3xl leading-[1.12] tracking-tight text-ivory sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-soft-grey">
              {article.excerpt}
            </p>
            <p className="mt-6 font-mono text-xs text-slate">
              Written by{" "}
              <Link
                href={siteConfig.founder.profilePath}
                className="text-ivory underline decoration-champagne/50 underline-offset-4 hover:text-champagne"
              >
                {siteConfig.founder.name}
              </Link>
              , {siteConfig.founder.role}
            </p>
          </div>
        </header>

        <div className="border-b border-ink/10 bg-ivory py-16 text-ink lg:py-24">
          <div className="mx-auto max-w-3xl space-y-12 px-6 lg:px-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl text-ink sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-graphite">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            {relatedService && (
              <aside className="border border-ink/15 bg-white/60 p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate">
                  Related Capability
                </p>
                <h3 className="mt-2 font-serif text-2xl text-ink">
                  {relatedService.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite">
                  {relatedService.shortDescription}
                </p>
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink underline decoration-champagne underline-offset-4 hover:text-slate"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </aside>
            )}
          </div>
        </div>
      </article>

      <FinalCta />
    </>
  );
}
