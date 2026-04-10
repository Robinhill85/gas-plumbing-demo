import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Meet Mark, a Gas Safe registered engineer with ${site.yearsExperience}+ years experience covering ${site.serviceArea}.`,
};

const values = [
  {
    title: "Turn up on time",
    description: "If we say 9am, we&apos;re there at 9am. We&apos;ll text you when we&apos;re on the way.",
  },
  {
    title: "Honest, upfront pricing",
    description: "Fixed quotes before we start. No hidden extras, no call-out fees, no surprises on the invoice.",
  },
  {
    title: "Tidy work",
    description: "Dust sheets down, tools put away, and everything left cleaner than we found it.",
  },
  {
    title: "Back our work",
    description: "12-month workmanship guarantee on every job, plus full manufacturer warranty on new installations.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-surface border-b border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-20 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">About</div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Meet Mark, your local engineer</h1>
            <p className="mt-5 text-lg text-muted">
              {site.yearsExperience}+ years fixing heating, fitting boilers and sorting plumbing jobs across {site.serviceArea}.
              Family-run, fully insured, and Gas Safe registered (reg. {site.gasSafeNumber}).
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-md bg-amber-400 text-slate-900 px-4 py-2 text-sm font-bold">
              Gas Safe Reg. {site.gasSafeNumber}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-white flex items-center justify-center text-8xl shadow-xl">
              👷
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-3 prose prose-slate max-w-none">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">A proper local tradesman</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                I started Northfield Gas & Plumbing because I was tired of seeing customers messed about by big national outfits.
                You book a slot, nobody turns up. You get a quote, the price doubles. You ask a question, nobody calls back.
              </p>
              <p>
                Our promise is simple: we&apos;ll tell you straight what a job needs, give you a fair fixed price, and turn up
                when we said we would. Whether it&apos;s a dripping tap or a full boiler swap, you get the same engineer from
                start to finish.
              </p>
              <p>
                I&apos;m Gas Safe registered (reg. {site.gasSafeNumber}), fully insured up to £5M public liability, and I hold
                ACS Domestic Gas and unvented hot water qualifications. I&apos;m also a Worcester Bosch Accredited Installer,
                which means extended warranties on new Worcester boilers.
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="font-bold text-lg mb-4">Qualifications</h3>
              <ul className="space-y-3 text-sm text-muted">
                {[
                  "Gas Safe Registered (567890)",
                  "ACS Domestic Gas Certified",
                  "Unvented Hot Water (G3)",
                  "Worcester Accredited Installer",
                  "£5M Public Liability Insurance",
                  "City & Guilds Plumbing Level 3",
                ].map((q) => (
                  <li key={q} className="flex gap-2">
                    <svg className="h-5 w-5 text-brand shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface border-y border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-10">What we stand for</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl bg-white border border-border p-6">
                <h3 className="font-bold text-lg mb-2 text-brand">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Where we work</h2>
        <p className="text-muted mb-6 max-w-2xl">
          We cover all of {site.serviceArea} and surrounding villages. If you&apos;re nearby and not on the list, give us a ring — we probably still cover you.
        </p>
        <div className="flex flex-wrap gap-2">
          {site.serviceAreas.map((a) => (
            <span
              key={a}
              className="inline-flex items-center rounded-full bg-brand-light text-brand font-medium px-4 py-1.5 text-sm"
            >
              {a}
            </span>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/book"
            className="inline-flex items-center rounded-md bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3.5"
          >
            Book Mark for a job
          </Link>
        </div>
      </section>
    </>
  );
}
