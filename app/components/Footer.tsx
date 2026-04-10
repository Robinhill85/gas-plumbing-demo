import Link from "next/link";
import { site } from "@/app/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-[1200px] px-5 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="text-white text-lg font-bold mb-3">{site.name}</div>
          <p className="text-sm text-slate-400 leading-relaxed">{site.tagline}</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-amber-400 text-slate-900 px-3 py-1.5 text-xs font-bold">
            <span className="h-2 w-2 rounded-full bg-slate-900" />
            Gas Safe Reg. {site.gasSafeNumber}
          </div>
        </div>

        <div>
          <div className="text-white text-sm font-semibold mb-3">Contact</div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={site.phoneHref} className="hover:text-white">{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </li>
            <li className="text-slate-400">{site.address}</li>
          </ul>
        </div>

        <div>
          <div className="text-white text-sm font-semibold mb-3">Services</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-white">Boiler installation</Link></li>
            <li><Link href="/services" className="hover:text-white">Boiler servicing</Link></li>
            <li><Link href="/services" className="hover:text-white">Gas safety certificates</Link></li>
            <li><Link href="/services" className="hover:text-white">Plumbing repairs</Link></li>
            <li><Link href="/services" className="hover:text-white">Emergency callouts</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-white text-sm font-semibold mb-3">Hours</div>
          <ul className="space-y-2 text-sm">
            {site.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span className="text-slate-400">{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-[1200px] px-5 py-5 text-xs text-slate-500 flex flex-col sm:flex-row gap-2 sm:justify-between">
          <div>© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
          <div>Serving {site.serviceArea} — Gas Safe Registered {site.gasSafeNumber}</div>
        </div>
      </div>
    </footer>
  );
}
