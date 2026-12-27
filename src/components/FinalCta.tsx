import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="border-t border-ivory/12 bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-end gap-10 border border-ivory/12 bg-graphite/40 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
              New Enquiries
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] tracking-tight text-ivory sm:text-5xl">
              Have an idea worth bringing to life?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-soft-grey sm:text-lg">
              Let&apos;s create something meaningful together.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2.5 border border-champagne bg-champagne px-7 py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-ivory sm:w-auto"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
