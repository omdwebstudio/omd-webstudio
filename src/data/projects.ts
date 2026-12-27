export type ProjectClassification =
  | "Studio Concept"
  | "Personal Project"
  | "Experimental"
  | "Client Project";

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  classification: ProjectClassification;
  year: string;
  summary: string;
  objectives: string[];
  approach: string;
  technologies: string[];
  statusNote: string;
  liveUrl?: string;
  placeholderVisualLabel: string;
}

/**
 * NOTE ON AUTHENTICITY:
 * No fabricated client projects, testimonials, or invented metrics are included here.
 * Each entry is explicitly classified (Studio Concept / Personal Project / Experimental)
 * and uses an explicitly marked visual placeholder until the owner supplies genuine screenshots.
 */
export const projects: ProjectItem[] = [
  {
    slug: "omd-webstudio-flagship",
    title: "OMD Webstudio — Editorial Flagship",
    category: "Brand Identity & Web Architecture",
    classification: "Studio Concept",
    year: "2026",
    summary:
      "Our own studio platform designed as a live demonstration of quiet luxury, editorial typography, and technical SEO architecture.",
    objectives: [
      "Establish a recognizable dark editorial visual language using Midnight Ink, Warm Ivory, and Muted Champagne.",
      "Structure seven dedicated service routes and a founder profile with verified Schema.org JSON-LD.",
      "Achieve strong Core Web Vitals using Next.js App Router server components and restrained motion.",
    ],
    approach:
      "Built from first principles with semantic HTML, custom Tailwind CSS tokens, GSAP scroll choreography, and environment-driven canonical and indexing controls.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Schema.org JSON-LD"],
    statusNote:
      "Live studio flagship. Owner to add final production screenshots once deployed.",
    placeholderVisualLabel: "Studio Flagship — Editorial Grid & Typography System",
  },
  {
    slug: "atelier-commerce-architecture",
    title: "Atelier Storefront — Commerce Concept",
    category: "E-commerce & UI/UX Design",
    classification: "Experimental",
    year: "2026",
    summary:
      "An editorial e-commerce architecture concept exploring calm product discovery, INR-first checkout clarity, and mobile-first catalogue filtering.",
    objectives: [
      "Reduce visual clutter common in multi-category online stores.",
      "Design a tactile product detail layout that prioritizes material photography and sizing clarity.",
      "Model a clean cart drawer and checkout handoff flow optimized for Indian payment preferences.",
    ],
    approach:
      "Prototyped as an internal studio reference architecture focusing on image aspect-ratio stability (zero CLS), accessible filter controls, and modular product cards.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    statusNote:
      "Experimental studio concept demonstrating e-commerce UX patterns. Not a paid client engagement.",
    placeholderVisualLabel: "Commerce Concept — Product Catalogue & Cart Architecture",
  },
  {
    slug: "ops-ledger-workspace",
    title: "OpsLedger — Service Workflow Portal",
    category: "Custom Web Application",
    classification: "Personal Project",
    year: "2026",
    summary:
      "A focused web application prototype for small service businesses to track project milestones, client enquiries, and deliverable approvals in one place.",
    objectives: [
      "Replace scattered spreadsheet tracking with a structured, keyboard-friendly workspace.",
      "Keep interface density balanced so non-technical business owners can review status at a glance.",
      "Enforce strict TypeScript data contracts across form validation and state transitions.",
    ],
    approach:
      "Designed around clear status pipelines, clean tabular typography using IBM Plex Mono for metadata, and predictable server-validated form flows.",
    technologies: ["TypeScript", "Next.js App Router", "Tailwind CSS", "Lucide Icons"],
    statusNote:
      "Personal engineering study built to validate workflow dashboard patterns. Not a paid client engagement.",
    placeholderVisualLabel: "Workflow Portal — Milestone & Enquiry Interface",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
