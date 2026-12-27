export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "OMD Webstudio",
  alternateNames: ["OMD Web Studio", "OMD Webstudio India"],
  tagline: "Digital, with intention.",
  positioning:
    "An independent digital studio from India creating thoughtful websites, modern digital experiences and custom web solutions for businesses.",
  description:
    "OMD Webstudio is an independent digital studio from India offering website design and development, custom web applications, UI/UX design, e-commerce and SEO services. Founded by Om Deshmukh.",
  country: "India",
  locale: "en_IN",
  founder: {
    name: "Om Deshmukh",
    role: "Founder, OMD Webstudio",
    bio: "Om Deshmukh is the founder of OMD Webstudio, an independent digital studio focused on creating thoughtful websites and digital products. With an interest in software engineering, modern web technologies and purposeful design, he brings together technical thinking and creative execution.",
    profilePath: "/about/om-deshmukh",
    // Owner to replace with verified links when ready (e.g. GitHub, LinkedIn)
    verifiedLinks: [] as { label: string; href: string }[],
  },
  // Owner to configure via NEXT_PUBLIC_CONTACT_EMAIL once domain/inbox is active
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ] as NavLink[],
  cta: {
    label: "Start a Project",
    href: "/contact",
  },
};

/**
 * Resolves the active site URL without inventing a production domain.
 * Priority:
 * 1. NEXT_PUBLIC_SITE_URL (set once the custom domain or canonical URL is configured)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (Vercel production deployment URL)
 * 3. VERCEL_URL (Vercel preview/branch deployment URL)
 * Returns null if no external URL is configured (e.g. local build without env).
 */
export function getConfiguredSiteUrl(): string | null {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd && process.env.VERCEL_ENV === "production") {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return null;
}

/**
 * Returns a base URL suitable for Next.js metadataBase / sitemap / robots.
 * Falls back to localhost in local development.
 */
export function getBaseUrl(): string {
  return getConfiguredSiteUrl() ?? "http://localhost:3000";
}

/**
 * Controls search engine indexing:
 * - Preview deployments on Vercel are always non-indexed.
 * - Production indexing is enabled only when NEXT_PUBLIC_ALLOW_INDEXING is "true"
 *   or when VERCEL_ENV === "production" and NEXT_PUBLIC_ALLOW_INDEXING !== "false".
 */
export function isIndexingAllowed(): boolean {
  if (process.env.VERCEL_ENV === "preview") {
    return false;
  }
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false") {
    return false;
  }
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true") {
    return true;
  }
  return process.env.VERCEL_ENV === "production";
}
