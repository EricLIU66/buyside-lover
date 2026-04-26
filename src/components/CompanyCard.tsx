import Link from "next/link";
import { buttonStyles } from "@/src/lib/button-styles";
import { CompanyLogo } from "@/src/components/CompanyLogo";
import type { Company } from "@/src/types/company";

type CompanyCardProps = {
  company: Company;
};

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <article className="section-card flex h-full flex-col justify-between p-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-none border border-neutral-200 bg-white p-2">
              <CompanyLogo companyName={company.name} websiteUrl={company.websiteUrl} />
            </div>
            <div>
              <p className="eyebrow">{company.category}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-neutral-950">
                <Link href={`/companies/${company.slug}`} className="transition hover:text-neutral-700">
                  {company.name}
                </Link>
              </h3>
            </div>
          </div>
          {company.isFeatured ? <span className="mono-chip">Featured</span> : null}
        </div>
        <p className="mt-4 text-sm leading-7 text-neutral-600">{company.summary}</p>
      </div>

      <div className="mt-6 border-t border-neutral-200 pt-4 text-sm text-neutral-700">
        <p className="font-medium text-neutral-950">{company.location ?? "Location not listed"}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/companies/${company.slug}`} className={`${buttonStyles.base} ${buttonStyles.sm}`}>
            View profile
          </Link>
          <a
            href={company.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className={`${buttonStyles.base} ${buttonStyles.sm}`}
          >
            Official website (external)
          </a>
        </div>
      </div>
    </article>
  );
}
