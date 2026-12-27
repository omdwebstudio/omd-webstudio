export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortDescription: string;
  problemSolved: string;
  intendedAudience: string;
  businessValue: string;
  seoTitle: string;
  seoDescription: string;
  heroSubtitle: string;
  overview: string;
  included: {
    title: string;
    detail: string;
  }[];
  notPromised: string;
  relatedSlugs: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "web-design-development",
    index: "01",
    title: "Website Design & Development",
    shortDescription:
      "End-to-end design and engineering of bespoke websites—from initial architecture and responsive layouts to clean frontend and backend integration.",
    problemSolved:
      "Replaces generic, slow templates with a cohesive digital presence built around your actual business structure and goals.",
    intendedAudience:
      "Startups, growing companies, and established businesses across India seeking a custom-built flagship website.",
    businessValue:
      "A fast, maintainable, and credible web presence that communicates clearly and scales cleanly as your business evolves.",
    seoTitle: "Website Design & Development in India | OMD Webstudio",
    seoDescription:
      "Custom website design and development in India by OMD Webstudio. Thoughtful planning, responsive UI, modern frontend engineering, backend integration and launch.",
    heroSubtitle:
      "Purpose-built websites combining editorial clarity, responsive craft, and modern engineering.",
    overview:
      "Every website begins with understanding what your business needs to say and what your visitors need to do. We handle the full lifecycle: information planning, visual design, responsive frontend development, backend or CMS integration, technical SEO foundations, and production deployment.",
    included: [
      {
        title: "Website Planning & Architecture",
        detail:
          "Sitemap structure, page hierarchy, content flow, and clear navigation tailored to how your visitors evaluate your business.",
      },
      {
        title: "Responsive Editorial Design",
        detail:
          "Custom typography, spacing, and layout systems crafted to feel composed across mobile phones, tablets, and desktop screens.",
      },
      {
        title: "Modern Frontend Engineering",
        detail:
          "Semantic HTML, accessible components, TypeScript, and Next.js engineering focused on speed and maintainability.",
      },
      {
        title: "Backend & Form Integration",
        detail:
          "Enquiry forms, headless CMS connections, or API integrations configured cleanly without unnecessary bloat.",
      },
      {
        title: "Pre-Launch QA & Deployment",
        detail:
          "Cross-browser testing, metadata verification, performance checks, and smooth deployment to production hosting.",
      },
    ],
    notPromised:
      "We build clean, fast, search-ready websites; we do not promise instant search rankings or overnight revenue spikes without ongoing content and marketing effort.",
    relatedSlugs: ["business-websites", "ui-ux-design", "seo-services"],
  },
  {
    slug: "business-websites",
    index: "02",
    title: "Business Websites",
    shortDescription:
      "Focused, trustworthy websites for startups, entrepreneurs, professionals, and local businesses looking to establish authority online.",
    problemSolved:
      "Eliminates outdated or unclear company websites that fail to explain what you do or convert visitors into genuine enquiries.",
    intendedAudience:
      "Founders, consultants, clinics, architectural practices, service firms, and SMEs across India.",
    businessValue:
      "Gives prospective clients and partners an immediate, accurate impression of your professionalism and makes reaching out effortless.",
    seoTitle: "Business Website Development in India | OMD Webstudio",
    seoDescription:
      "Professional business websites for startups, entrepreneurs, professionals and SMEs in India. Built for clarity, credibility and enquiries by OMD Webstudio.",
    heroSubtitle:
      "Clear, credible digital homes for businesses that take their reputation seriously.",
    overview:
      "For many Indian businesses and independent professionals, a website is the first serious touchpoint before a conversation ever happens. We design business websites that present your services, credentials, and point of view with restraint and precision.",
    included: [
      {
        title: "Clear Positioning & Messaging Structure",
        detail:
          "Structuring your homepage, service pages, and about section so visitors understand your offering within seconds.",
      },
      {
        title: "Credible Company & Founder Pages",
        detail:
          "Dedicated pages that introduce your team, philosophy, and real capabilities without fabricated claims.",
      },
      {
        title: "Enquiry & Lead Capture Flows",
        detail:
          "Thoughtful contact forms with validation, spam protection, and clear expectations for response.",
      },
      {
        title: "Mobile-First Readability",
        detail:
          "Designed for how Indian business decision-makers actually browse—often on mobile devices over varied network speeds.",
      },
      {
        title: "Search & Local Readiness",
        detail:
          "Clean headings, schema markup, and fast page loads so search engines can index your business accurately.",
      },
    ],
    notPromised:
      "A strong business website supports trust and conversion, but cannot substitute for product-market fit or active customer outreach.",
    relatedSlugs: ["web-design-development", "seo-services", "website-maintenance"],
  },
  {
    slug: "custom-web-applications",
    index: "03",
    title: "Custom Web Applications",
    shortDescription:
      "Tailored web applications, internal dashboards, client portals, and workflow tools engineered around your exact operational needs.",
    problemSolved:
      "Replaces brittle spreadsheets and disconnected manual processes with unified, reliable software in the browser.",
    intendedAudience:
      "Growing companies, operations teams, and startups launching specialized digital products.",
    businessValue:
      "Reduces manual friction, improves data visibility, and gives your team or customers tools built specifically for your workflow.",
    seoTitle: "Custom Web Application Development | OMD Webstudio",
    seoDescription:
      "Tailored custom web applications, business workflows, dashboards and API integrations engineered with TypeScript and Next.js by OMD Webstudio.",
    heroSubtitle:
      "Software shaped around your workflow—not the other way around.",
    overview:
      "Off-the-shelf SaaS tools often force teams to adapt their operations to rigid templates. When your business requires a custom portal, booking logic, internal dashboard, or third-party integration, we architect and build web applications with clean data models and dependable interfaces.",
    included: [
      {
        title: "Workflow & System Architecture",
        detail:
          "Mapping user roles, data flows, and edge cases before writing application code.",
      },
      {
        title: "Interactive Dashboards & Portals",
        detail:
          "Focused, uncluttered interfaces for managing records, requests, or customer interactions.",
      },
      {
        title: "API & Third-Party Integrations",
        detail:
          "Connecting payment gateways, email providers, CRMs, or existing internal services securely.",
      },
      {
        title: "Type-Safe Full-Stack Code",
        detail:
          "Built with TypeScript, React, and Next.js App Router for predictable behavior and easier future handoff.",
      },
      {
        title: "Validation & Error Resilience",
        detail:
          "Thoughtful handling of loading states, empty states, permissions, and server validation.",
      },
    ],
    notPromised:
      "Custom software scope is defined transparently upfront; complex multi-month platforms are scoped in clear milestones rather than vague estimates.",
    relatedSlugs: ["ui-ux-design", "web-design-development", "website-maintenance"],
  },
  {
    slug: "ui-ux-design",
    index: "04",
    title: "UI/UX Design",
    shortDescription:
      "User research, information architecture, user journeys, wireframing, and refined interface systems built for clarity and usability.",
    problemSolved:
      "Fixes confusing navigation, cluttered screens, and disjointed user flows before expensive development begins.",
    intendedAudience:
      "Product founders, SaaS teams, and businesses planning a redesign or new digital product.",
    businessValue:
      "Improves usability, reduces user drop-off, and gives engineering teams a coherent design system to build from.",
    seoTitle: "UI/UX Design Services | OMD Webstudio",
    seoDescription:
      "UI/UX design services from OMD Webstudio: information architecture, user journeys, wireframes, interface design and usability-focused design systems.",
    heroSubtitle:
      "Interfaces that respect the user's attention and make complex tasks feel natural.",
    overview:
      "Good interface design is rarely about decoration. It is about hierarchy, pacing, and removing friction between what a person wants to accomplish and the screen in front of them. We design digital products from structural wireframes through to polished component systems.",
    included: [
      {
        title: "Information Architecture",
        detail:
          "Organizing pages, features, and terminology so users always know where they are and what comes next.",
      },
      {
        title: "User Journeys & Wireframes",
        detail:
          "Low-fidelity structural blueprints that test logic and flow before visual styling is applied.",
      },
      {
        title: "High-Fidelity Interface Design",
        detail:
          "Intentional typography, contrast, spacing, and interactive states crafted for real-world content.",
      },
      {
        title: "Reusable Component Systems",
        detail:
          "Consistent buttons, forms, navigation patterns, and responsive rules ready for clean implementation.",
      },
      {
        title: "Accessibility & Contrast Review",
        detail:
          "Checking legibility, keyboard focus states, and touch targets as part of the design process.",
      },
    ],
    notPromised:
      "Design alone does not guarantee user adoption; we focus on evidence-based usability and clear visual communication.",
    relatedSlugs: ["web-design-development", "custom-web-applications", "ecommerce-websites"],
  },
  {
    slug: "ecommerce-websites",
    index: "05",
    title: "E-commerce Websites",
    shortDescription:
      "Thoughtfully structured online storefronts with product catalogues, cart flows, checkout integration, and order management.",
    problemSolved:
      "Moves brands beyond generic, cluttered store templates into fast, trustworthy shopping experiences.",
    intendedAudience:
      "Independent Indian brands, D2C founders, and specialty retailers selling physical or digital goods.",
    businessValue:
      "Creates a smoother path from product discovery to checkout while reflecting the quality of your brand.",
    seoTitle: "E-commerce Website Development in India | OMD Webstudio",
    seoDescription:
      "Custom e-commerce website development in India by OMD Webstudio. Storefront design, product catalogues, cart flows, checkout integration and order management.",
    heroSubtitle:
      "Digital storefronts that present your products with restraint and make purchasing effortless.",
    overview:
      "An online store should never feel chaotic. Whether launching a focused catalogue or upgrading an existing storefront, we design and build e-commerce experiences that highlight product photography, clarify shipping and sizing details, and integrate reliably with payment and order workflows.",
    included: [
      {
        title: "Storefront & Category Architecture",
        detail:
          "Clear browsing, filtering, and collection pages designed to help shoppers find the right item quickly.",
      },
      {
        title: "Product Detail Experience",
        detail:
          "Balanced layouts for imagery, specifications, pricing in INR or multi-currency, and clear calls to action.",
      },
      {
        title: "Cart & Checkout Integration",
        detail:
          "Friction-reduced cart drawers and integration with trusted payment gateways suited for Indian and international buyers.",
      },
      {
        title: "Order & Inventory Workflows",
        detail:
          "Practical backend setup for managing SKUs, stock status, taxes, and customer order notifications.",
      },
      {
        title: "Performance & Image Optimization",
        detail:
          "Modern image formats and fast page transitions so product-heavy pages stay responsive on mobile networks.",
      },
    ],
    notPromised:
      "We do not guarantee sales volume or conversion percentages; store performance depends on product demand, pricing, photography, and marketing.",
    relatedSlugs: ["ui-ux-design", "seo-services", "website-maintenance"],
  },
  {
    slug: "website-maintenance",
    index: "06",
    title: "Website Maintenance & Optimization",
    shortDescription:
      "Ongoing updates, performance tuning, bug resolution, security-conscious upkeep, and technical refinements for live websites.",
    problemSolved:
      "Prevents live websites from degrading over time due to outdated dependencies, broken layouts, or sluggish performance.",
    intendedAudience:
      "Businesses with an active website that need dependable technical stewardship without hiring a full-time developer.",
    businessValue:
      "Keeps your website fast, reliable, and up to date so you can focus on running your business.",
    seoTitle: "Website Maintenance & Optimization Services | OMD Webstudio",
    seoDescription:
      "Reliable website maintenance and optimization services in India by OMD Webstudio. Updates, performance tuning, bug fixes and security-conscious upkeep.",
    heroSubtitle:
      "Quiet, consistent technical care that keeps your website dependable long after launch.",
    overview:
      "Launching a website is the beginning, not the end. Frameworks evolve, content grows, and edge-case bugs surface. Our maintenance and optimization service provides structured technical attention—keeping dependencies healthy, Core Web Vitals strong, and content updates accurate.",
    included: [
      {
        title: "Dependency & Framework Updates",
        detail:
          "Careful, tested updates to packages and runtime configurations without breaking live pages.",
      },
      {
        title: "Performance & Core Web Vitals Tuning",
        detail:
          "Auditing image weights, script loading, layout shifts, and caching to keep pages snappy.",
      },
      {
        title: "Bug Fixes & Cross-Device QA",
        detail:
          "Resolving layout regressions, form issues, or browser-specific quirks promptly.",
      },
      {
        title: "Security-Conscious Hygiene",
        detail:
          "Reviewing headers, environment variables, form spam protection, and dependency advisories.",
      },
      {
        title: "Iterative Content & Feature Updates",
        detail:
          "Adding new pages, case studies, or refinements as your business offerings expand.",
      },
    ],
    notPromised:
      "Maintenance covers agreed technical scope and scheduled improvements; major redesigns or new applications are scoped separately.",
    relatedSlugs: ["web-design-development", "seo-services", "business-websites"],
  },
  {
    slug: "seo-services",
    index: "07",
    title: "SEO Services",
    shortDescription:
      "Technical SEO, on-page structure, Schema.org JSON-LD, indexing readiness, and performance improvements built into the codebase.",
    problemSolved:
      "Fixes invisible or poorly structured websites that search engines struggle to crawl, understand, and index accurately.",
    intendedAudience:
      "Businesses in India that want sustainable, honest organic discoverability grounded in technical quality.",
    businessValue:
      "Builds a clean technical foundation so your genuine expertise and services can be discovered by the right audience.",
    seoTitle: "Technical SEO Services in India | OMD Webstudio",
    seoDescription:
      "Technical SEO, on-page optimization, structured data (JSON-LD), indexing readiness and performance improvements by OMD Webstudio in India.",
    heroSubtitle:
      "Search visibility earned through clean architecture, accurate structured data, and genuinely useful content.",
    overview:
      "Effective SEO is not keyword stuffing or shortcuts. It starts with clean semantic HTML, logical internal linking, fast page loads, accurate Schema.org structured data, and content written for real people. We align technical engineering with practical on-page clarity.",
    included: [
      {
        title: "Technical SEO & Indexing Audits",
        detail:
          "Reviewing crawlability, canonical tags, XML sitemaps, robots.txt, status codes, and redirect hygiene.",
      },
      {
        title: "Schema.org JSON-LD Implementation",
        detail:
          "Structured data for Organization, WebSite, Service, Person, BreadcrumbList, and Articles using verified data only.",
      },
      {
        title: "On-Page Hierarchy & Metadata",
        detail:
          "Unique titles, meta descriptions, single H1 discipline, and semantic heading structure across every route.",
      },
      {
        title: "Core Web Vitals & Speed",
        detail:
          "Optimizing LCP, CLS, and INP through proper image sizing, font loading, and minimal client JavaScript.",
      },
      {
        title: "Content Structure Guidance",
        detail:
          "Organizing service and insight pages around real user questions rather than repetitive keyword stuffing.",
      },
    ],
    notPromised:
      "No ethical studio can guarantee #1 Google rankings, specific traffic numbers, or timeline promises—search algorithms and competition are outside any agency's control.",
    relatedSlugs: ["web-design-development", "website-maintenance", "business-websites"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
