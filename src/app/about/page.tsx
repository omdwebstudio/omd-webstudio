import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { approachPillars, processStages } from "@/data/studio";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "About OMD Webstudio | Independent Digital Studio, India",
  description:
    "Learn about OMD Webstudio, an independent digital studio in India founded by Om Deshmukh, focused on purposeful web design, engineering, and digital craft.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            About the Studio
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-[1.1] tracking-tight text-ivory sm:text-6xl">
            An independent digital studio built on clarity, craft, and
            technical discipline.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft-grey sm:text-lg">
            {siteConfig.positioning}
          </p>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-ivory py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-graphite/70">
                Why OMD Webstudio Exists
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink">
                Digital, with intention.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-graphite lg:col-span-8">
              <p>
                Too many businesses end up with websites that look rushed,
                feel interchangeable, or become difficult to maintain within a
                year of launch. OMD Webstudio was created to offer a calmer,
                more deliberate alternative.
              </p>
              <p>
                Working directly with startups, entrepreneurs, professionals,
                and growing companies across India, we approach every website as
                a structured piece of communication and software—combining
                thoughtful visual hierarchy with clean, modern web engineering.
              </p>
              <p>
                Every project is led directly by founder{" "}
                <Link
                  href={siteConfig.founder.profilePath}
                  className="font-semibold text-ink underline decoration-champagne underline-offset-4 hover:text-slate"
                >
                  {siteConfig.founder.name}
                </Link>
                , ensuring clear communication and consistent execution from
                discovery through launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            Principles
          </p>
          <h2 className="mt-3 font-serif text-3xl text-ivory sm:text-4xl">
            How we think about our work.
          </h2>
          <div className="mt-12 grid gap-px bg-ivory/12 sm:grid-cols-2 lg:grid-cols-3">
            {approachPillars.map((pillar, i) => (
              <div key={pillar.title} className="bg-ink p-8">
                <span className="font-mono text-xs text-slate">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-xl text-ivory">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-soft-grey">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ivory/12 bg-graphite/30 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
                Workflow
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ivory">
                Six stages of delivery.
              </h2>
            </div>
            <Link
              href={siteConfig.founder.profilePath}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-champagne hover:text-ivory"
            >
              <span>Meet Om Deshmukh</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processStages.map((stage) => (
              <li
                key={stage.step}
                className="border border-ivory/12 bg-ink p-7"
              >
                <span className="font-mono text-xs text-champagne">
                  {stage.step}
                </span>
                <h3 className="mt-2 font-serif text-xl text-ivory">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-soft-grey">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
