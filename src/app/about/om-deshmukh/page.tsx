import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderVisual } from "@/components/PlaceholderVisual";
import {
  buildMetadata,
  getBreadcrumbSchema,
  getPersonSchema,
  getProfilePageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Om Deshmukh | Founder, OMD Webstudio",
  description:
    "Profile of Om Deshmukh, founder of OMD Webstudio—an independent digital studio in India focused on software engineering, modern web technologies, and purposeful design.",
  path: "/about/om-deshmukh",
  type: "profile",
});

const coreSkills = [
  "Next.js & React Architecture",
  "TypeScript & Modern JavaScript",
  "Responsive UI/UX & Editorial Systems",
  "Tailwind CSS & Design Tokens",
  "Technical SEO & Schema.org JSON-LD",
  "Performance & Core Web Vitals",
];

export default function FounderProfilePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: siteConfig.founder.name, path: siteConfig.founder.profilePath },
        ])}
      />
      <JsonLd data={getPersonSchema()} />
      <JsonLd data={getProfilePageSchema()} />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PlaceholderVisual
                aspect="portrait"
                label="Om Deshmukh — Founder Portrait"
                tag="Founder Portrait Placeholder"
                note="Genuine portrait photograph to be provided by Om Deshmukh."
              />
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                Founder Profile
              </p>
              <h1 className="mt-4 font-serif text-4xl tracking-tight text-ivory sm:text-6xl">
                {siteConfig.founder.name}
              </h1>
              <p className="mt-3 font-mono text-sm uppercase tracking-[0.18em] text-slate">
                {siteConfig.founder.role} · India
              </p>
              <p className="mt-6 text-base leading-relaxed text-soft-grey sm:text-lg">
                {siteConfig.founder.bio}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
                >
                  <span>Discuss a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-ivory/20 px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-champagne hover:text-champagne"
                >
                  <span>About OMD Webstudio</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-ivory py-20 text-ink lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-graphite/70">
                Philosophy
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink">
                Engineering clarity paired with editorial restraint.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-graphite">
                Great digital products sit at the intersection of clean software
                architecture and human-centered design. Whether planning a
                company website or engineering a custom web application, the goal
                remains consistent: remove unnecessary complexity, respect the
                user&apos;s time, and build something that endures.
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-graphite/70">
                Technical Focus
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink">
                Core capabilities.
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {coreSkills.map((skill) => (
                  <li
                    key={skill}
                    className="border border-ink/15 bg-white/60 px-4 py-3 text-sm font-medium text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
