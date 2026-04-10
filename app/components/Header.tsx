import Link from "next/link";
import { site } from "@/app/lib/site";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-[1200px] px-5 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-brand text-lg tracking-tight">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">N</span>
          <span className="hidden sm:inline">{site.name}</span>
          <span className="sm:hidden">{site.shortName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-brand transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 0 1-.91.243 12.8 12.8 0 0 1-5.448-5.448.75.75 0 0 1 .243-.91l1.293-.97c.363-.272.527-.734.417-1.173L6.57 3.352A1.125 1.125 0 0 0 5.48 2.5H4.106A2.25 2.25 0 0 0 1.856 4.75V6.75Z" />
            </svg>
            {site.phone}
          </a>
          <Link
            href="/book"
            className="inline-flex items-center rounded-md bg-accent hover:bg-accent-dark text-white font-semibold px-4 py-2 text-sm shadow-sm transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
