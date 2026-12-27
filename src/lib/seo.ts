import type { Metadata } from "next";
import { getConfiguredSiteUrl, isIndexingAllowed, siteConfig } from "./site-config";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: PageMetadataOptions): Metadata {
  const configuredUrl = getConfiguredSiteUrl();
  const indexing = isIndexingAllowed();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = configuredUrl ? `${configuredUrl}${normalizedPath}` : undefined;

  return {
    title,
    description,
    // Only publish canonical URLs when a real deployment/custom URL is configured
    ...(fullUrl
      ? {
          alternates: {
            canonical: fullUrl,
          },
        }
      : {}),
    robots: indexing
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        }
      : {
          index: false,
          follow: false,
        },
    openGraph: {
      title,
      description,
      type,
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      ...(fullUrl ? { url: fullUrl } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function getOrganizationSchema() {
  const url = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    ...(url ? { url } : {}),
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
      ...(url ? { url: `${url}${siteConfig.founder.profilePath}` } : {}),
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
    ...(siteConfig.founder.verifiedLinks.length > 0
      ? { sameAs: siteConfig.founder.verifiedLinks.map((l) => l.href) }
      : {}),
  };
}

export function getWebSiteSchema() {
  const url = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    description: siteConfig.description,
    inLanguage: "en-IN",
    ...(url ? { url } : {}),
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function getPersonSchema() {
  const url = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.role,
    description: siteConfig.founder.bio,
    ...(url ? { url: `${url}${siteConfig.founder.profilePath}` } : {}),
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
      ...(url ? { url } : {}),
    },
    nationality: {
      "@type": "Country",
      name: "India",
    },
    ...(siteConfig.founder.verifiedLinks.length > 0
      ? { sameAs: siteConfig.founder.verifiedLinks.map((l) => l.href) }
      : {}),
  };
}

export function getProfilePageSchema() {
  const url = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${siteConfig.founder.name} — ${siteConfig.founder.role}`,
    ...(url ? { url: `${url}${siteConfig.founder.profilePath}` } : {}),
    mainEntity: getPersonSchema(),
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  const url = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(url ? { item: `${url}${item.path}` } : {}),
    })),
  };
}

export function getServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const url = getConfiguredSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    ...(url ? { url: `${url}${path}` } : {}),
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      ...(url ? { url } : {}),
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}
