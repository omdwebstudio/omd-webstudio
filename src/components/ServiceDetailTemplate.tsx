import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { getServiceBySlug, services } from "@/data/services";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";

interface ServiceDetailTemplateProps {
  slug: string;
}

export function ServiceDetailTemplate({ slug }: ServiceDetailTemplateProps) {
  const service = getServiceBySlug(slug);
  if (!service) return null;

  const related = services.filter((s) => service.relatedSlugs.includes(s.slug));
  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: service.title,
          description: service.seoDescription,
          path,
        })}
      />

      {/* Hero */}
      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-soft-grey">
              <li>
                <Link href="/" className="hover:text-ivory">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-ivory">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-champagne">{service.title}</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                Service {service.index} — OMD Webstudio
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-ivory sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft-grey sm:text-lg">
                {service.heroSubtitle}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2.5 border border-champagne bg-champagne px-7 py-4 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
              >
                <span>Enquire About This Service</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Fit */}
      <section className="border-b border-ink/10 bg-ivory py-20 text-ink lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-graphite/70">
                Overview
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
                What this service is built to solve.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-graphite">
                {service.overview}
              </p>
            </div>

            <div className="space-y-6 border-t border-ink/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-graphite/70">
                  The Problem It Solves
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {service.problemSolved}
                </p>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-graphite/70">
                  Intended Audience
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {service.intendedAudience}
                </p>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-graphite/70">
                  Business Value
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {service.businessValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Included Scope */}
      <section className="border-b border-ivory/12 bg-ink py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
              Scope & Deliverables
            </p>
            <h2 className="mt-3 font-serif text-3xl text-ivory sm:text-4xl">
              What is included.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.included.map((item) => (
              <div
                key={item.title}
                className="border border-ivory/12 bg-graphite/35 p-7"
              >
                <div className="flex items-center gap-2.5 text-champagne">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-serif text-xl text-ivory">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-soft-grey">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Transparency Note */}
          <div className="mt-12 border border-slate/30 bg-graphite/40 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate">
              Transparency & Expectations
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ivory/90">
              {service.notPromised}
            </p>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-ink py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-ivory/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-serif text-2xl text-ivory sm:text-3xl">
                Related Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="font-mono text-xs uppercase tracking-[0.16em] text-soft-grey hover:text-champagne"
            >
              View All Services
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group border border-ivory/12 bg-graphite/25 p-7 transition-colors hover:border-champagne/60"
              >
                <span className="font-mono text-xs text-slate">
                  {rel.index}
                </span>
                <h3 className="mt-3 font-serif text-xl text-ivory group-hover:text-champagne">
                  {rel.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-soft-grey">
                  {rel.shortDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-champagne">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
