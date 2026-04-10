import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Gas and plumbing services in ${site.serviceArea}: boilers, servicing, gas safety certificates, heating, bathrooms and emergency callouts.`,
};

const services = [
  {
    title: "Boiler installation & replacement",
    from: "£1,895",
    icon: "🔥",
    description:
      "A-rated gas, LPG and combi boilers from Worcester, Vaillant and Ideal. Fitted in a day with up to 10-year manufacturer warranty and full system flush.",
  },
  {
    title: "Boiler servicing & repair",
    from: "£85",
    icon: "🛠️",
    description:
      "Annual servicing that keeps your warranty valid, plus same-day diagnostics and fixes for no heat, no hot water, leaks and pressure faults.",
  },
  {
    title: "Gas safety certificates (CP12)",
    from: "£70",
    icon: "📋",
    description:
      "Landlord gas safety checks on all appliances, issued same day and digitally delivered. Bulk pricing available for portfolios.",
  },
  {
    title: "Central heating & powerflush",
    from: "£450",
    icon: "♨️",
    description:
      "New radiators, smart thermostats, zoning and chemical powerflushes to bring sluggish old heating systems back to full efficiency.",
  },
  {
    title: "Plumbing repairs",
    from: "£65",
    icon: "🔧",
    description:
      "Leaks, dripping taps, running toilets, blocked showers and burst pipes. Fast call-outs across Reading and West Berkshire.",
  },
  {
    title: "Bathroom installation",
    from: "On quote",
    icon: "🛁",
    description:
      "Full bathroom fit-outs including tiling, plumbing, electrics and waste. We handle the whole job start to finish with one point of contact.",
  },
  {
    title: "Emergency callouts",
    from: "£95",
    icon: "🚨",
    description:
      "24/7 response for gas leaks, burst pipes and heating breakdowns. No fix, no fee on emergency visits within our service area.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-surface border-b border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-20">
          <div className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Services</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">Everything a gas & plumbing engineer should do — done properly</h1>
          <p className="mt-5 text-lg text-muted max-w-2xl">
            Every job is carried out by Gas Safe registered engineers. Prices are indicative — you&apos;ll get a firm, fixed quote before any work starts.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="group rounded-xl border border-border bg-white p-7 hover:border-brand hover:shadow-lg transition-all flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="text-3xl">{s.icon}</div>
                <div className="text-right">
                  <div className="text-xs text-muted">From</div>
                  <div className="font-bold text-brand">{s.from}</div>
                </div>
              </div>
              <h2 className="font-bold text-xl mb-2 group-hover:text-brand transition-colors">{s.title}</h2>
              <p className="text-muted leading-relaxed flex-1">{s.description}</p>
              <Link
                href="/book"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-dark"
              >
                Book this service
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-20">
        <div className="rounded-2xl bg-brand text-white p-10 md:p-14 text-center">
          <h2 className="text-2xl md:text-3xl font-bold">Not sure what you need?</h2>
          <p className="mt-3 text-blue-100 max-w-lg mx-auto">
            Give us a ring and we&apos;ll talk it through — no pressure, no obligation.
          </p>
          <a
            href={site.phoneHref}
            className="mt-6 inline-flex items-center rounded-md bg-accent hover:bg-accent-dark font-semibold px-6 py-3.5"
          >
            Call {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
