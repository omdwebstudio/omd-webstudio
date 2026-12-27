import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Privacy Policy | OMD Webstudio",
  description:
    "Privacy policy for OMD Webstudio explaining how project enquiry information is handled and protected.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            Legal & Data Handling
          </p>
          <h1 className="mt-4 font-serif text-4xl text-ivory sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 font-mono text-xs text-soft-grey">
            OMD Webstudio · India
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 text-ink lg:py-24">
        <div className="mx-auto max-w-4xl space-y-10 px-6 text-base leading-relaxed text-graphite lg:px-10">
          <div>
            <h2 className="font-serif text-2xl text-ink">
              1. Information We Collect
            </h2>
            <p className="mt-3">
              When you submit a project enquiry through the contact form on{" "}
              {siteConfig.name}, we collect the information you voluntarily
              provide: your name, email address, optional business name,
              selected service, optional budget range, and project description.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-ink">
              2. How We Use Your Information
            </h2>
            <p className="mt-3">
              Your enquiry details are used solely to respond to your request,
              evaluate project scope, and communicate with you regarding
              potential or active work. We do not sell, rent, or trade your
              personal information with third parties.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-ink">
              3. Third-Party Services & Hosting
            </h2>
            <p className="mt-3">
              This website is hosted on Vercel and uses transactional email or
              form delivery services solely to route your enquiry to the studio.
              Standard server logs may record technical request metadata (such
              as IP address and user agent) for security and reliability.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-ink">
              4. Data Retention & Contact
            </h2>
            <p className="mt-3">
              We retain enquiry correspondence only as long as necessary for
              business communication and legal obligations. You may request
              deletion or correction of your enquiry details at any time via our{" "}
              <Link
                href="/contact"
                className="font-semibold text-ink underline decoration-champagne underline-offset-4"
              >
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
