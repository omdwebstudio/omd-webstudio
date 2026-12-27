import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import {
  HeroEditorialMotion,
  RevealSection,
} from "@/components/MotionPrimitives";
import { PlaceholderVisual } from "@/components/PlaceholderVisual";
import { insights } from "@/data/insights";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { approachPillars, processStages } from "@/data/studio";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "OMD Webstudio | Website Design & Digital Development Studio",
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const featuredServices = services.slice(0, 2);
  const additionalServices = services.slice(2);

  return (
    <>
      {/* 1. HERO */}
      <section className="editorial-grid relative overflow-hidden border-b border-ivory/12 bg-ink py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <HeroEditorialMotion>
            <div className="grid items-center gap-14 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p
                  data-hero-animate
                  className="font-mono text-xs uppercase tracking-[0.24em] text-champagne"
                >
                  OMD Webstudio — Independent Digital Studio, India
                </p>
                <h1
                  data-hero-animate
                  className="mt-6 font-serif text-4xl leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[4.5rem]"
                >
                  Digital experiences,
                  <br />
                  <span className="italic text-champagne">
                    crafted with intention.
                  </span>
                </h1>
                <p
                  data-hero-animate
                  className="mt-7 max-w-2xl text-base leading-relaxed text-soft-grey sm:text-lg"
                >
                  We design and develop thoughtful digital experiences that help
                  businesses establish their presence, communicate their value
                  and move forward.
                </p>

                <div
                  data-hero-animate
                  className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
                >
                  <Link
                    href="/work"
                    className="inline-flex items-center justify-center gap-2.5 border border-champagne bg-champagne px-7 py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-ivory"
                  >
                    <span>Explore Our Work</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2.5 border border-ivory/25 px-7 py-4 text-sm font-medium tracking-wide text-ivory transition-colors hover:border-champagne hover:text-champagne"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Restrained Architectural Composition */}
              <div data-hero-animate className="lg:col-span-4">
                <div className="relative border border-ivory/15 bg-graphite/50 p-7">
                  <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne">
                      Studio Index
                    </span>
                    <span className="font-mono text-[11px] text-soft-grey">
                      01 — 07
                    </span>
                  </div>

                  <div className="my-8 space-y-5">
                    <div className="flex items-baseline justify-between border-b border-ivory/10 pb-3">
                      <span className="text-xs text-soft-grey">Discipline</span>
                      <span className="font-serif text-lg text-ivory">
                        Design & Engineering
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between border-b border-ivory/10 pb-3">
                      <span className="text-xs text-soft-grey">Focus</span>
                      <span className="font-serif text-lg text-ivory">
                        Clarity & Performance
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-soft-grey">Practice</span>
                      <span className="font-serif text-lg text-ivory">
                        India & Worldwide
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-ivory/10 pt-4 font-mono text-[11px] text-slate">
                    <span>{siteConfig.tagline}</span>
                    <span>{siteConfig.founder.name}</span>
                  </div>
                </div>
              </div>
            </div>
          </HeroEditorialMotion>
        </div>
      </section>

      {/* 2. STUDIO INTRODUCTION */}
      <section className="border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealSection>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                  Studio Philosophy
                </p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-serif text-3xl leading-[1.18] tracking-tight text-ivory sm:text-4xl lg:text-5xl">
                  Good digital experiences begin with thoughtful decisions.
                </h2>
                <div className="mt-8 grid gap-6 text-base leading-relaxed text-soft-grey sm:grid-cols-2">
                  <p>
                    OMD Webstudio is an independent digital studio from India
                    built on a simple conviction: a website should never feel
                    assembled in haste. Every business has its own cadence,
                    audience, and commercial reality—your digital presence should
                    reflect that with quiet confidence.
                  </p>
                  <p>
                    Rather than chasing visual trends or bloated templates, we
                    combine structured UX thinking, editorial typography, and
                    clean Next.js engineering to create websites and web
                    applications that remain dependable as your company grows.
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-champagne transition-colors hover:text-ivory"
                  >
                    <span>About the Studio</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW (Light Editorial Section for Contrast) */}
      <section className="border-b border-ink/10 bg-ivory py-24 text-ink lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealSection>
            <div className="flex flex-col justify-between gap-6 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-graphite/75">
                  Capabilities — 07 Disciplines
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-5xl">
                  Services built for lasting value.
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink underline decoration-champagne underline-offset-4 transition-colors hover:text-graphite"
              >
                <span>View All Services</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>

          {/* Featured Two Services — Editorial Split */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {featuredServices.map((service) => (
              <RevealSection key={service.slug}>
                <article className="flex h-full flex-col justify-between border border-ink/15 bg-white/50 p-8 transition-colors hover:border-ink/40 sm:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-graphite/70">
                        {service.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite/70">
                        Core Discipline
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl text-ink sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-graphite sm:text-base">
                      {service.shortDescription}
                    </p>
                    <dl className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-xs leading-relaxed text-graphite/90">
                      <div>
                        <dt className="font-mono uppercase tracking-[0.14em] text-ink/65">
                          Problem Solved
                        </dt>
                        <dd className="mt-1">{service.problemSolved}</dd>
                      </div>
                      <div>
                        <dt className="font-mono uppercase tracking-[0.14em] text-ink/65">
                          Intended For
                        </dt>
                        <dd className="mt-1">{service.intendedAudience}</dd>
                      </div>
                      <div>
                        <dt className="font-mono uppercase tracking-[0.14em] text-ink/65">
                          Business Value
                        </dt>
                        <dd className="mt-1">{service.businessValue}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-8 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-slate"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>

          {/* Remaining Five Services — Architectural List Rows */}
          <div className="mt-10 divide-y divide-ink/12 border-t border-b border-ink/12">
            {additionalServices.map((service) => (
              <RevealSection key={service.slug}>
                <article className="grid gap-6 py-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs text-graphite/70">
                      {service.index}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-ink">
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors hover:text-slate"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="grid gap-4 text-xs leading-relaxed text-graphite/90 sm:grid-cols-3 lg:col-span-6">
                    <div>
                      <p className="font-mono uppercase tracking-[0.14em] text-ink/65">
                        Problem Solved
                      </p>
                      <p className="mt-1.5">{service.problemSolved}</p>
                    </div>
                    <div>
                      <p className="font-mono uppercase tracking-[0.14em] text-ink/65">
                        Audience
                      </p>
                      <p className="mt-1.5">{service.intendedAudience}</p>
                    </div>
                    <div>
                      <p className="font-mono uppercase tracking-[0.14em] text-ink/65">
                        Business Value
                      </p>
                      <p className="mt-1.5">{service.businessValue}</p>
                    </div>
                  </div>
                  <div className="lg:col-span-2 lg:flex lg:justify-end">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-ink underline decoration-champagne underline-offset-4 transition-colors hover:text-slate"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK */}
      <section className="border-b border-ivory/12 bg-ink py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealSection>
            <div className="flex flex-col justify-between gap-6 border-b border-ivory/12 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                  Selected Work & Architecture Studies
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight text-ivory sm:text-5xl">
                  Thoughtful builds, documented honestly.
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-champagne transition-colors hover:text-ivory"
              >
                <span>All Case Studies</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>

          <div className="mt-14 space-y-16">
            {projects.map((project, idx) => (
              <RevealSection key={project.slug}>
                <article className="grid items-center gap-10 border-b border-ivory/10 pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-6 ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <PlaceholderVisual
                      label={project.placeholderVisualLabel}
                      tag={`${project.classification} — Screenshot Placeholder`}
                      note={project.statusNote}
                    />
                  </div>
                  <div
                    className={`lg:col-span-6 ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="border border-champagne/40 bg-champagne/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-champagne">
                        {project.classification}
                      </span>
                      <span className="font-mono text-xs text-soft-grey">
                        {project.category} · {project.year}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl text-ivory sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-soft-grey sm:text-base">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-ivory/12 px-2.5 py-1 font-mono text-[11px] text-ivory/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-7">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-champagne transition-colors hover:text-ivory"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR APPROACH */}
      <section className="border-b border-ivory/12 bg-graphite/35 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                Our Approach
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-ivory sm:text-5xl">
                Crafted with discipline, not shortcuts.
              </h2>
            </div>
          </RevealSection>

          <div className="mt-14 grid gap-px bg-ivory/12 sm:grid-cols-2 lg:grid-cols-3">
            {approachPillars.map((pillar, i) => (
              <RevealSection key={pillar.title} delay={i * 0.04}>
                <div className="h-full bg-ink p-8 sm:p-10">
                  <span className="font-mono text-xs text-slate">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-soft-grey">
                    {pillar.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOUNDER INTRODUCTION */}
      <section className="border-b border-ivory/12 bg-ink py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealSection>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <PlaceholderVisual
                  aspect="portrait"
                  label="Om Deshmukh — Founder Portrait"
                  tag="Founder Portrait Placeholder"
                  note="Genuine studio portrait to be supplied by Om Deshmukh."
                />
              </div>
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                  Leadership
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight text-ivory sm:text-5xl">
                  {siteConfig.founder.name}
                </h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-slate">
                  {siteConfig.founder.role}
                </p>
                <p className="mt-6 text-base leading-relaxed text-soft-grey sm:text-lg">
                  {siteConfig.founder.bio}
                </p>
                <div className="mt-8">
                  <Link
                    href={siteConfig.founder.profilePath}
                    className="inline-flex items-center gap-2 border border-ivory/20 px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-champagne hover:text-champagne"
                  >
                    <span>View Founder Profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 7. PROCESS (01 Discover -> 06 Evolve) */}
      <section className="border-b border-ink/10 bg-ivory py-24 text-ink lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-graphite/75">
                How We Work
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-5xl">
                Six measured stages from idea to evolution.
              </h2>
            </div>
          </RevealSection>

          <ol className="mt-14 grid gap-8 border-t border-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {processStages.map((stage) => (
              <RevealSection key={stage.step}>
                <li className="border-l border-ink/20 pl-6">
                  <span className="font-mono text-xs font-medium text-slate">
                    {stage.step}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-graphite">
                    {stage.description}
                  </p>
                </li>
              </RevealSection>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. INSIGHTS */}
      <section className="bg-ink py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <RevealSection>
            <div className="flex flex-col justify-between gap-6 border-b border-ivory/12 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                  Insights & Notes
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight text-ivory sm:text-5xl">
                  Writing on craft, structure, and web engineering.
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-champagne transition-colors hover:text-ivory"
              >
                <span>All Articles</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {insights.map((article) => (
              <RevealSection key={article.slug}>
                <article className="flex h-full flex-col justify-between border border-ivory/12 bg-graphite/30 p-8 transition-colors hover:border-champagne/50">
                  <div>
                    <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
                      <span>{article.category}</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl leading-snug text-ivory">
                      <Link
                        href={`/insights/${article.slug}`}
                        className="transition-colors hover:text-champagne"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-soft-grey">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 pt-4">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-champagne transition-colors hover:text-ivory"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <FinalCta />
    </>
  );
}
