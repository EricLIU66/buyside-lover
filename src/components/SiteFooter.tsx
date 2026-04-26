import Link from "next/link";
import { siteCopy } from "@/src/content/site-copy";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-neutral-300 bg-white">
      <div className="shell flex flex-col gap-6 py-8 text-sm text-neutral-600 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl space-y-2">
          <p className="font-medium text-neutral-950">{siteCopy.brand.name}</p>
          <p>{siteCopy.footer.notice}</p>
        </div>

        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <Link href="/companies" className="transition hover:text-neutral-950">
            Company directory
          </Link>
          <a
            href="https://github.com/EricLIU66/buyside-lover"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-neutral-950"
          >
            Repository (external)
          </a>
        </div>
      </div>
    </footer>
  );
}
