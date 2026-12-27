export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedDate: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedServiceSlug: string;
}

export const insights: InsightArticle[] = [
  {
    slug: "why-indian-businesses-outgrow-template-websites",
    title: "Why Growing Indian Businesses Outgrow Generic Template Websites",
    category: "Business Digital Presence",
    readingTime: "5 min read",
    publishedDate: "2026-12-01",
    excerpt:
      "Templates help businesses get online quickly, but generic layouts often blur brand credibility. Here is when bespoke architecture becomes a practical business decision.",
    sections: [
      {
        heading: "The hidden cost of looking interchangeable",
        paragraphs: [
          "For an early-stage business, using an off-the-shelf template is often a sensible starting point. The challenge appears later, when your company matures and prospective clients compare you directly against established competitors.",
          "When your website shares the exact rhythm, stock phrasing, and visual clichés of dozens of unrelated businesses, visitors subconsciously discount your attention to detail before reading a single paragraph.",
        ],
      },
      {
        heading: "Structure follows your actual sales conversation",
        paragraphs: [
          "A bespoke business website is not about decorative animations. It is about organizing your pages around the real questions your buyers ask: what problem you solve, who you work best with, how your process works, and what happens when they reach out.",
          "By designing the information architecture around your real commercial workflow, every page earns its place.",
        ],
      },
      {
        heading: "Performance and maintainability over time",
        paragraphs: [
          "Many multipurpose themes ship megabytes of unused scripts and stylesheets to support features you never use. On mobile connections across India, that weight translates directly into slower first impressions.",
          "A purpose-built Next.js codebase ships only what your site needs—keeping pages fast, accessible, and straightforward to evolve.",
        ],
      },
    ],
    relatedServiceSlug: "business-websites",
  },
  {
    slug: "technical-seo-foundations-for-new-websites",
    title: "Technical SEO Foundations Every New Website Should Ship With",
    category: "SEO & Architecture",
    readingTime: "6 min read",
    publishedDate: "2026-12-08",
    excerpt:
      "Search visibility starts in the codebase. From clean heading hierarchy and canonical discipline to accurate Schema.org JSON-LD, here is what belongs at launch.",
    sections: [
      {
        heading: "Crawlability before content volume",
        paragraphs: [
          "Before publishing dozens of articles, a website needs clean fundamentals: a logical URL structure, an accurate XML sitemap, proper robots.txt rules, and zero broken internal links.",
          "If you are launching on a staging or preview URL first, keeping preview deployments non-indexed prevents duplicate URLs from confusing search engines before your custom domain goes live.",
        ],
      },
      {
        heading: "Semantic HTML and honest structured data",
        paragraphs: [
          "Using one clear H1 per page, ordered H2 and H3 headings, and descriptive alt text helps both screen readers and search crawlers understand page hierarchy.",
          "Schema.org JSON-LD should describe only verified facts—your organization name, founder, services, and breadcrumbs—never fabricated ratings or invented addresses.",
        ],
      },
      {
        heading: "Speed as a baseline expectation",
        paragraphs: [
          "Core Web Vitals—Largest Contentful Paint, Cumulative Layout Shift, and Interaction to Next Paint—reward websites that respect the user's device. Pre-sized images, self-hosted or optimized fonts, and minimal client-side JavaScript make a measurable difference.",
        ],
      },
    ],
    relatedServiceSlug: "seo-services",
  },
  {
    slug: "designing-calm-ecommerce-experiences",
    title: "Designing Calm E-commerce Storefronts That Respect the Buyer",
    category: "E-commerce & UI/UX",
    readingTime: "4 min read",
    publishedDate: "2026-12-15",
    excerpt:
      "Aggressive popups and cluttered badges erode trust. Thoughtful typography, clear pricing, and predictable checkout flows convert with quiet confidence.",
    sections: [
      {
        heading: "Clarity outperforms urgency gimmicks",
        paragraphs: [
          "Many online stores rely on countdown timers, stacked discount banners, and intrusive modals. For considered brands, those patterns create friction and skepticism rather than trust.",
          "When product photography is given room to breathe and essential details—materials, dimensions, delivery expectations, and INR pricing—are easy to scan, buyers feel informed rather than pressured.",
        ],
      },
      {
        heading: "Mobile-first product discovery",
        paragraphs: [
          "Most e-commerce browsing in India happens on mobile screens. Thumb-friendly filters, fast image loading in AVIF or WebP formats, and a transparent cart summary keep the path to checkout smooth.",
        ],
      },
    ],
    relatedServiceSlug: "ecommerce-websites",
  },
  {
    slug: "core-web-vitals-in-modern-web-development",
    title: "Performance-Conscious Engineering with Next.js App Router",
    category: "Web Technologies",
    readingTime: "5 min read",
    publishedDate: "2026-12-20",
    excerpt:
      "How Server Components, disciplined client boundaries, and restrained motion create websites that feel effortless on any connection.",
    sections: [
      {
        heading: "Server Components by default",
        paragraphs: [
          "Rendering static and content-heavy sections on the server reduces the JavaScript bundle sent to the browser. Visitors receive meaningful HTML immediately, while interactive islands hydrate only where genuinely required.",
        ],
      },
      {
        heading: "Restrained motion and accessibility",
        paragraphs: [
          "Motion should clarify hierarchy, not delay reading. Respecting prefers-reduced-motion ensures visitors who prefer minimal movement experience the same clarity without distraction.",
        ],
      },
    ],
    relatedServiceSlug: "web-design-development",
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((a) => a.slug === slug);
}
