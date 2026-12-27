import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderVisual } from "@/components/PlaceholderVisual";
import { getProjectBySlug, projects } from "@/data/projects";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} | Work | OMD Webstudio`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-soft-grey transition-colors hover:text-champagne"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Work</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="border border-champagne/40 bg-champagne/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-champagne">
              {project.classification}
            </span>
            <span className="font-mono text-xs text-soft-grey">
              {project.category} · {project.year}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-tight text-ivory sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-soft-grey">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="border-b border-ivory/12 bg-ink py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <PlaceholderVisual
            label={project.placeholderVisualLabel}
            tag={`${project.classification} — Genuine Screenshot Placeholder`}
            note={project.statusNote}
          />

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
                  Project Objectives
                </h2>
                <ul className="mt-4 space-y-3 text-base leading-relaxed text-ivory/90">
                  {project.objectives.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="font-mono text-champagne">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
                  Architecture & Execution
                </h2>
                <p className="mt-4 text-base leading-relaxed text-soft-grey">
                  {project.approach}
                </p>
              </div>
            </div>

            <aside className="space-y-8 border-t border-ivory/12 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-champagne">
                  Classification
                </h2>
                <p className="mt-2 text-sm text-ivory">
                  {project.classification}
                </p>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-champagne">
                  Technologies
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-ivory/15 px-2.5 py-1 font-mono text-[11px] text-ivory/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveUrl && (
                <div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-champagne px-5 py-3 text-sm font-medium text-champagne transition-colors hover:bg-champagne hover:text-ink"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
