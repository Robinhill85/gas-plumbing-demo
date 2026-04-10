import Link from "next/link";
import { site } from "@/app/lib/site";

const services = [
  {
    title: "Boiler installation & replacement",
    description: "New A-rated boilers from leading brands, fitted by Gas Safe engineers with a 10-year guarantee.",
    icon: "🔥",
  },
  {
    title: "Boiler servicing & repair",
    description: "Annual servicing and fast repairs to keep your heating running safely and efficiently.",
    icon: "🛠️",
  },
  {
    title: "Gas safety certificates",
    description: "CP12 landlord certificates issued on the day, fully compliant and digitally delivered.",
    icon: "📋",
  },
  {
    title: "Plumbing repairs",
    description: "Leaks, taps, toilets, showers — same-day fixes across Reading and West Berkshire.",
    icon: "🔧",
  },
];

const testimonials = [
  {
    name: "Sarah K.",
    location: "Caversham",
    text: "Mark came out the same day when our boiler packed in. Honest pricing, tidy work, and he explained everything clearly. Wouldn't go anywhere else.",
  },
  {
    name: "David T.",
    location: "Earley",
    text: "Fitted a new Worcester boiler and moved the pipework neatly. Turned up on time, cleaned up after himself, and the price was exactly what he quoted.",
  },
  {
    name: "Priya M.",
    location: "Wokingham",
    text: "Used Northfield for our landlord gas safety check for three properties. Super professional and the certificates were emailed same day.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand to-brand-dark text-white">
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-[1200px] px-5 py-20 md:py-28 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-semibold mb-5 border border-white/20">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Gas Safe Registered · {site.gasSafeNumber}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Local gas & plumbing engineers you can trust
            </h1>
            <p className="mt-5 text-lg md:text-xl text-blue-100 max-w-xl">
              Boilers, heating, gas safety and plumbing across {site.serviceArea}. Same-day callouts, honest pricing, no surprises.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-md bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3.5 text-base shadow-lg shadow-accent/30 transition-colors"
              >
                Book an appointment
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center rounded-md bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white font-semibold px-6 py-3.5 text-base transition-colors"
              >
                Call {site.phone}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
                {site.yearsExperience}+ years experience
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                No call-out fee
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Fully insured
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="relative rounded-2xl bg-white/5 backdrop-blur border border-white/20 p-6 shadow-2xl">
              <div className="text-sm font-semibold text-blue-100 mb-4">Quick quote</div>
              <div className="space-y-3">
                {[
                  "Boiler service from £85",
                  "New boiler fitted from £1,895",
                  "CP12 gas safety cert from £70",
                  "Emergency callout (no fix, no fee)",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 border border-white/10">
                    <svg className="h-5 w-5 text-amber-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span className="text-white text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/book"
                className="mt-5 block text-center rounded-md bg-accent hover:bg-accent-dark font-semibold py-3 transition-colors"
              >
                Get a firm price
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-[1200px] px-5 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { n: `${site.yearsExperience}+`, l: "Years experience" },
            { n: "2,400+", l: "Jobs completed" },
            { n: "4.9★", l: "Google rating" },
            { n: "24/7", l: "Emergency cover" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl font-bold text-brand">{s.n}</div>
              <div className="text-sm text-muted mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1200px] px-5 py-20">
        <div className="max-w-2xl mb-12">
          <div className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">What we do</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Services for your home or rental</h2>
          <p className="mt-4 text-muted">From a dripping tap to a full boiler swap, one trusted local team handles it all.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="group rounded-xl border border-border bg-white p-6 hover:border-brand hover:shadow-lg transition-all">
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-brand transition-colors">{s.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
            See all services
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface border-y border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-20">
          <div className="max-w-2xl mb-12">
            <div className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Reviews</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What our customers say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-xl bg-white border border-border p-6 shadow-sm">
                <div className="flex gap-0.5 text-amber-400 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-foreground leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  <span className="font-semibold text-foreground">{t.name}</span> · {t.location}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-[1200px] px-5 py-20">
        <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-white px-8 py-14 md:px-14 md:py-16 text-center shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Need an engineer today?</h2>
          <p className="mt-4 text-blue-100 text-lg max-w-xl mx-auto">
            Book online in under a minute or give us a ring — we cover all of {site.serviceArea}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/book"
              className="inline-flex items-center rounded-md bg-accent hover:bg-accent-dark font-semibold px-6 py-3.5 shadow-lg shadow-accent/30"
            >
              Book your appointment
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center rounded-md bg-white text-brand hover:bg-blue-50 font-semibold px-6 py-3.5"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
