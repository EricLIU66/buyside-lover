import Link from "next/link";
import { siteCopy } from "@/src/content/site-copy";

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-800 bg-neutral-950 text-white">
      <div className="shell py-5">
        <div>
          <Link href="/" className="text-lg font-semibold tracking-[0.12em] uppercase">
            {siteCopy.brand.name}
          </Link>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">{siteCopy.brand.tagline}</p>
        </div>
      </div>
    </header>
  );
}
