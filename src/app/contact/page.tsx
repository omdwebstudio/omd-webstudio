import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Contact | Start a Project | OMD Webstudio",
  description:
    "Start a conversation with OMD Webstudio. Enquire about website design and development, business websites, custom web applications, UI/UX design, e-commerce, maintenance, or SEO.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedParams = await searchParams;
  const defaultService = resolvedParams.service ?? "";

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="editorial-grid border-b border-ivory/12 bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            Start a Project
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight text-ivory sm:text-6xl">
            Let&apos;s discuss what you are building.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft-grey sm:text-lg">
            Share a few details about your business and project goals. We serve
            clients across India as well as international enquiries.
          </p>
        </div>
      </section>

      <section className="bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm defaultService={defaultService} />
            </div>

            <aside className="space-y-8 lg:col-span-5 lg:pl-6">
              <div className="border border-ivory/12 bg-graphite/25 p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
                  Direct Contact
                </p>
                {siteConfig.contactEmail ? (
                  <p className="mt-4 text-base text-ivory">
                    Email:{" "}
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="underline decoration-champagne underline-offset-4 hover:text-champagne"
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </p>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-soft-grey">
                    A dedicated studio email address will be published here once
                    the custom domain and inbox are finalized by the owner.
                  </p>
                )}

                <div className="mt-6 border-t border-ivory/10 pt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate">
                    Founder
                  </p>
                  <p className="mt-2 text-sm text-ivory">
                    {siteConfig.founder.name} — {siteConfig.founder.role}
                  </p>
                  <Link
                    href={siteConfig.founder.profilePath}
                    className="mt-2 inline-block font-mono text-xs text-champagne underline underline-offset-4 hover:text-ivory"
                  >
                    View Founder Profile
                  </Link>
                </div>
              </div>

              <div className="border border-ivory/12 bg-graphite/25 p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
                  What Happens Next
                </p>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-soft-grey">
                  <li>
                    <span className="font-mono text-ivory">01.</span> We review
                    your project brief and context.
                  </li>
                  <li>
                    <span className="font-mono text-ivory">02.</span> We
                    schedule a focused discovery conversation.
                  </li>
                  <li>
                    <span className="font-mono text-ivory">03.</span> You
                    receive a clear, transparent scope and timeline.
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
