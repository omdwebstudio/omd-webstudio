import Link from "next/link";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-ivory/12 bg-ink text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-serif text-2xl tracking-tight text-ivory transition-colors hover:text-champagne"
            >
              OMD Webstudio
            </Link>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-champagne">
              {siteConfig.tagline}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-soft-grey">
              {siteConfig.positioning}
            </p>
            <div className="mt-6 border-t border-ivory/10 pt-5 text-sm text-soft-grey">
              <p>
                Founded by{" "}
                <Link
                  href={siteConfig.founder.profilePath}
                  className="text-ivory underline decoration-champagne/50 underline-offset-4 transition-colors hover:text-champagne"
                >
                  {siteConfig.founder.name}
                </Link>
              </p>
              <p className="mt-1 font-mono text-xs text-soft-grey/80">
                Based in India
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="sm:col-span-1 lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
              Studio
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-soft-grey transition-colors hover:text-ivory"
                >
                  Home
                </Link>
              </li>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-soft-grey transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={siteConfig.founder.profilePath}
                  className="text-soft-grey transition-colors hover:text-ivory"
                >
                  Om Deshmukh
                </Link>
              </li>
            </ul>
          </div>

          {/* Seven Services */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
              Services
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-soft-grey transition-colors hover:text-ivory"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
              Enquiries
            </h2>
            <div className="mt-5 space-y-4 text-sm text-soft-grey">
              {siteConfig.contactEmail ? (
                <p>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-ivory underline decoration-champagne/50 underline-offset-4 transition-colors hover:text-champagne"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </p>
              ) : (
                <p className="text-xs leading-relaxed text-soft-grey/80">
                  Direct email address will be published once domain inbox
                  configuration is finalized. Use the{" "}
                  <Link
                    href="/contact"
                    className="text-ivory underline decoration-champagne/50 underline-offset-4 hover:text-champagne"
                  >
                    project enquiry form
                  </Link>{" "}
                  to get in touch.
                </p>
              )}

              {siteConfig.founder.verifiedLinks.length > 0 && (
                <div className="pt-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-soft-grey/70">
                    Profiles
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-4">
                    {siteConfig.founder.verifiedLinks.map((profile) => (
                      <li key={profile.href}>
                        <a
                          href={profile.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ivory transition-colors hover:text-champagne"
                        >
                          {profile.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-soft-grey sm:flex-row sm:items-center">
          <p>© {currentYear} OMD Webstudio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-ivory"
            >
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-ivory">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
