import Link from "next/link";
import { site } from "@/app/lib/site";

export default function FloatingCTA() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-border p-3 flex gap-2 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
      <a
        href={site.phoneHref}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border border-brand text-brand font-semibold py-3 text-sm"
      >
        Call
      </a>
      <Link
        href="/book"
        className="flex-1 inline-flex items-center justify-center rounded-md bg-accent hover:bg-accent-dark text-white font-semibold py-3 text-sm"
      >
        Book Now
      </Link>
    </div>
  );
}
