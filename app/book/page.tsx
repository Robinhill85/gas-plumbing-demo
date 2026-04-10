import type { Metadata } from "next";
import { site } from "@/app/lib/site";
import BookingForm from "./BookingForm";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: `Book a gas or plumbing engineer online in ${site.serviceArea}. Same-day and next-day slots available.`,
};

export default function BookPage() {
  return (
    <>
      <section className="bg-surface border-b border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-20">
          <div className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Book online</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">Book your engineer in under a minute</h1>
          <p className="mt-5 text-lg text-muted max-w-2xl">
            Tell us what you need, pick a slot, and we&apos;ll confirm by text within the hour. Prefer to talk?{" "}
            <a href={site.phoneHref} className="text-brand font-semibold hover:text-brand-dark">
              Call {site.phone}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-3">
            <div className="rounded-xl border border-border bg-white p-7 md:p-10">
              <BookingForm />
            </div>
          </div>

          <aside className="md:col-span-2 space-y-5">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="font-bold text-lg mb-3">What happens next</h3>
              <ol className="space-y-3 text-sm text-muted">
                {[
                  "We confirm your slot by text within an hour",
                  "You get a reminder the day before",
                  "We text when the engineer is on the way",
                  "Fixed-price quote before any work starts",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="shrink-0 h-6 w-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-border bg-white p-6">
              <h3 className="font-bold text-lg mb-2">Emergency?</h3>
              <p className="text-sm text-muted mb-4">
                Gas leak, burst pipe, or no heat in winter? Ring us directly for same-hour response.
              </p>
              <a
                href={site.phoneHref}
                className="inline-flex w-full items-center justify-center rounded-md bg-accent hover:bg-accent-dark text-white font-semibold py-3"
              >
                Call {site.phone}
              </a>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-5">
              <div className="flex items-start gap-3">
                <svg className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
                <div>
                  <div className="font-semibold text-amber-900 text-sm">Gas Safe Registered</div>
                  <div className="text-xs text-amber-800 mt-0.5">Reg. {site.gasSafeNumber} — every engineer is certified and insured.</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
