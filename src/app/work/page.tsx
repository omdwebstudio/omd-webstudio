import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderVisual } from "@/components/PlaceholderVisual";
import { projects } from "@/data/projects";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Work & Case Studies | OMD Webstudio",
  description:
    "Explore selected architecture studies, personal engineering projects, and experimental concepts by OMD Webstudio.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            Portfolio & Studies
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight text-ivory sm:text-6xl">
            Selected work, classified with honesty.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft-grey sm:text-lg">
            Every project below is clearly labeled as a Studio Concept,
            Experimental build, or Personal Project. We never present internal
            studies as paid client engagements.
          </p>
        </div>
      </section>

      <section className="bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="space-y-20">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="grid items-center gap-10 border-b border-ivory/12 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <PlaceholderVisual
                    label={project.placeholderVisualLabel}
                    tag={`${project.classification} — Screenshot Placeholder`}
                    note={project.statusNote}
                  />
                </div>
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="border border-champagne/40 bg-champagne/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-champagne">
                      {project.classification}
                    </span>
                    <span className="font-mono text-xs text-soft-grey">
                      {project.category} · {project.year}
                    </span>
                  </div>
                  <h2 className="mt-4 font-serif text-3xl text-ivory">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors hover:text-champagne"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-soft-grey">
                    {project.summary}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-ivory/85">
                    {project.objectives.map((obj) => (
                      <li key={obj} className="flex gap-2.5">
                        <span className="font-mono text-champagne">—</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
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
                      <span>View Case Study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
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
