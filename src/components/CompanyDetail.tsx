import type { Company } from "@/src/types/company";
import { buttonStyles } from "@/src/lib/button-styles";

type CompanyDetailProps = {
  company: Company;
};

const detailFields = [
  { label: "Category", key: "category" },
  { label: "Location", key: "location" },
] as const;

export function CompanyDetail({ company }: CompanyDetailProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="section-card p-8 sm:p-10">
        <p className="eyebrow">{company.category}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">{company.name}</h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-600">{company.summary}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={company.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className={`${buttonStyles.base} ${buttonStyles.md}`}
          >
            Official website (external)
          </a>
          {company.careersUrl ? (
            <a
              href={company.careersUrl}
              target="_blank"
              rel="noreferrer"
              className={`${buttonStyles.base} ${buttonStyles.md}`}
            >
              Careers page (external)
            </a>
          ) : null}
        </div>
      </div>

      <aside className="section-card p-8 sm:p-10">
        <p className="eyebrow">Profile summary</p>
        <div className="mt-6 space-y-5">
          {detailFields.map(({ label, key }) => (
            <div key={label} className="border-t border-neutral-200 pt-4 first:border-t-0 first:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">{label}</p>
              <p className="mt-2 text-sm leading-7 text-neutral-800">
                {company[key] ?? "Not listed in the current v1 dataset."}
              </p>
            </div>
          ))}

          <div className="border-t border-neutral-200 pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">Freshness note</p>
            <p className="mt-2 text-sm leading-7 text-neutral-700">
              This profile is part of a manually curated v1 release. Live jobs, news, and automated update
              workflows are future modules and are not active yet.
            </p>
          </div>
        </div>
      </aside>
    </section>
  );
}
