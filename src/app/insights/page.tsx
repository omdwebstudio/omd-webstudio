import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { insights } from "@/data/insights";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights | OMD Webstudio",
  description:
    "Original articles from OMD Webstudio on website development, business digital presence, UI/UX design, e-commerce, performance, and technical SEO.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            Insights & Writing
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight text-ivory sm:text-6xl">
            Notes on digital craft, strategy, and web engineering.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft-grey sm:text-lg">
            Practical perspectives on building faster, clearer, and more
            dependable websites for businesses in India.
          </p>
        </div>
      </section>

      <section className="bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            {insights.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border border-ivory/12 bg-graphite/30 p-8 transition-colors hover:border-champagne/60 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
                    <span>{article.category}</span>
                    <span>
                      {article.publishedDate} · {article.readingTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-serif text-2xl leading-snug text-ivory sm:text-3xl">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="transition-colors hover:text-champagne"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-soft-grey sm:text-base">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-champagne transition-colors hover:text-ivory"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
