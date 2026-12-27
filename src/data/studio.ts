export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export const processStages: ProcessStage[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We begin by understanding your business model, audience, competitors, and what your website genuinely needs to achieve.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "We define the site architecture, page hierarchy, messaging priorities, and technical scope before any visual design begins.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We craft the typography, layout rhythm, component system, and responsive states with editorial restraint and usability in mind.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "We engineer the frontend, integrations, structured data, and performance optimizations using clean, maintainable TypeScript and Next.js.",
  },
  {
    step: "05",
    title: "Launch",
    description:
      "We run cross-device QA, verify metadata and indexing readiness, and deploy smoothly to production hosting.",
  },
  {
    step: "06",
    title: "Evolve",
    description:
      "Post-launch, we support updates, performance monitoring, and thoughtful refinements as your business grows.",
  },
];

export const approachPillars = [
  {
    title: "Purposeful Design",
    description:
      "Every layout decision, typographic scale, and separator serves clarity—never visual noise.",
  },
  {
    title: "Technical Quality",
    description:
      "Built on modern, type-safe web architecture with semantic HTML and clean separation of concerns.",
  },
  {
    title: "Clear Communication",
    description:
      "Direct collaboration with the studio founder, honest timelines, and transparent scope from day one.",
  },
  {
    title: "Performance-Conscious",
    description:
      "Engineered for fast loading, minimal layout shift, and reliable responsiveness across Indian mobile networks.",
  },
  {
    title: "Attention to Detail",
    description:
      "From keyboard focus states and micro-copy to Open Graph cards and Schema.org markup, nothing is treated as an afterthought.",
  },
  {
    title: "Long-Term Thinking",
    description:
      "Websites structured to be maintainable, extensible, and ready for future growth without rebuilding from scratch.",
  },
];
