import type { Metadata } from "next";
import { site } from "@/app/lib/site";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}. Phone, email or send a message — we cover ${site.serviceArea}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-surface border-b border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-20">
          <div className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Contact</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">Get in touch</h1>
          <p className="mt-5 text-lg text-muted max-w-2xl">
            Give us a ring, drop us an email or use the form below. We usually reply within an hour during working hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2 space-y-6">
          <div className="rounded-xl border border-border bg-white p-6">
            <div className="text-xs uppercase tracking-wide text-muted font-semibold mb-1">Phone</div>
            <a href={site.phoneHref} className="text-xl font-bold text-brand hover:text-brand-dark">
              {site.phone}
            </a>
            <p className="text-sm text-muted mt-2">For emergencies outside hours, call the same number and follow the instructions.</p>
          </div>

          <div className="rounded-xl border border-border bg-white p-6">
            <div className="text-xs uppercase tracking-wide text-muted font-semibold mb-1">Email</div>
            <a href={`mailto:${site.email}`} className="text-lg font-semibold text-brand hover:text-brand-dark break-all">
              {site.email}
            </a>
          </div>

          <div className="rounded-xl border border-border bg-white p-6">
            <div className="text-xs uppercase tracking-wide text-muted font-semibold mb-1">Office</div>
            <div className="text-foreground">{site.address}</div>
          </div>

          <div className="rounded-xl border border-border bg-white p-6">
            <div className="text-xs uppercase tracking-wide text-muted font-semibold mb-3">Opening hours</div>
            <ul className="space-y-2 text-sm">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span className="text-muted">{h.day}</span>
                  <span className="font-medium text-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl overflow-hidden border border-border bg-surface h-52 flex items-center justify-center relative">
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="relative text-center">
              <div className="text-4xl mb-2">📍</div>
              <div className="font-semibold text-foreground">Serving {site.serviceArea}</div>
              <div className="text-sm text-muted mt-1">{site.serviceAreas.slice(0, 5).join(" · ")}</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="rounded-xl border border-border bg-white p-7 md:p-10">
            <h2 className="text-2xl font-bold tracking-tight mb-1">Send a message</h2>
            <p className="text-muted mb-6 text-sm">We&apos;ll get back to you within one working hour.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
