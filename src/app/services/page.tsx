import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/data/services";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services | OMD Webstudio",
  description:
    "Explore all seven digital services offered by OMD Webstudio in India: website design and development, business websites, custom web applications, UI/UX design, e-commerce, maintenance, and technical SEO.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            Capabilities
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight text-ivory sm:text-6xl">
            Seven focused disciplines, executed with intention.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft-grey sm:text-lg">
            Every engagement is structured around clear business outcomes,
            transparent scope, and maintainable engineering—built for startups,
            professionals, and growing companies in India and beyond.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="divide-y divide-ink/15 border-t border-b border-ink/15">
            {services.map((service) => (
              <article
                key={service.slug}
                className="grid gap-8 py-12 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs text-slate">
                    {service.index}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-slate"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-graphite">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="grid gap-6 text-sm leading-relaxed text-graphite sm:grid-cols-3 lg:col-span-6">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65">
                      Problem Solved
                    </h3>
                    <p className="mt-2">{service.problemSolved}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65">
                      Intended Audience
                    </h3>
                    <p className="mt-2">{service.intendedAudience}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65">
                      Business Value
                    </h3>
                    <p className="mt-2">{service.businessValue}</p>
                  </div>
                </div>

                <div className="lg:col-span-2 lg:flex lg:items-start lg:justify-end">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
