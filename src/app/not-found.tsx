import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="editorial-grid flex min-h-[70vh] items-center bg-ink py-24">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-champagne">
          404 — Page Not Found
        </p>
        <h1 className="mt-5 font-serif text-4xl text-ivory sm:text-6xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-soft-grey">
          The route you requested may have moved or does not exist. Return to
          the homepage or explore our services.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-ivory/20 px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
