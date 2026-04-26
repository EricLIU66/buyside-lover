import Link from "next/link";
import { CategorySection } from "@/src/components/CategorySection";
import { CompanyCard } from "@/src/components/CompanyCard";
import { Hero } from "@/src/components/Hero";
import { getCompaniesByCategory, getFeaturedCompanies, getHomepageCategories } from "@/src/lib/companies";
import { buttonStyles } from "@/src/lib/button-styles";
import { siteCopy } from "@/src/content/site-copy";

export default function HomePage() {
  const featuredCompanies = getFeaturedCompanies();
  const homepageCategories = getHomepageCategories();

  return (
    <div className="pb-20">
      <Hero />

      <section className="shell mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="section-card p-8 sm:p-10">
          <p className="eyebrow">{siteCopy.homepage.audience.eyebrow}</p>
          <h2 className="section-title mt-3">{siteCopy.homepage.audience.title}</h2>
          <p className="section-copy mt-4">{siteCopy.homepage.audience.body}</p>
        </div>

        <div className="section-card p-8 sm:p-10">
          <p className="eyebrow">{siteCopy.homepage.value.eyebrow}</p>
          <h2 className="section-title mt-3">{siteCopy.homepage.value.title}</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-neutral-700">
            {siteCopy.homepage.value.items.map((item) => (
              <li key={item} className="border-b border-neutral-200 pb-3 last:border-b-0 last:pb-0">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{siteCopy.homepage.categories.eyebrow}</p>
            <h2 className="section-title mt-3">{siteCopy.homepage.categories.title}</h2>
            <p className="section-copy mt-4">{siteCopy.homepage.categories.body}</p>
          </div>
          <Link
            href="/companies"
            className={`${buttonStyles.base} ${buttonStyles.md} hidden sm:inline-flex`}
          >
            Browse all companies
          </Link>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {homepageCategories.map((category) => (
            <CategorySection
              key={category.category}
              category={category.category}
              companyCount={category.companyCount}
              description={category.description}
            />
          ))}
        </div>
      </section>

      <section className="shell mt-10">
        <div className="section-card p-8 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">{siteCopy.homepage.featured.eyebrow}</p>
              <h2 className="section-title mt-3">{siteCopy.homepage.featured.title}</h2>
              <p className="section-copy mt-4">{siteCopy.homepage.featured.body}</p>
            </div>
            <Link
              href="/companies"
              className={`${buttonStyles.base} ${buttonStyles.md}`}
            >
              View the full directory
            </Link>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {featuredCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </div>
      </section>

      <section id="methodology" className="shell mt-10 grid gap-6 lg:grid-cols-2">
        <div className="section-card p-8 sm:p-10">
          <p className="eyebrow">{siteCopy.homepage.methodology.eyebrow}</p>
          <h2 className="section-title mt-3">{siteCopy.homepage.methodology.title}</h2>
          <p className="section-copy mt-4">{siteCopy.homepage.methodology.body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {siteCopy.homepage.methodology.points.map((point) => (
              <span key={point} className="mono-chip">
                {point}
              </span>
            ))}
          </div>
        </div>

        <div className="section-card p-8 sm:p-10">
          <p className="eyebrow">{siteCopy.homepage.disclaimer.eyebrow}</p>
          <h2 className="section-title mt-3">{siteCopy.homepage.disclaimer.title}</h2>
          <p className="section-copy mt-4">{siteCopy.homepage.disclaimer.body}</p>
          <div className="mt-6 space-y-4 text-sm leading-7 text-neutral-700">
            <p>{siteCopy.homepage.disclaimer.freshnessNote}</p>
            <p>{siteCopy.homepage.disclaimer.futureModulesNote}</p>
          </div>
        </div>
      </section>

      <section className="shell mt-10">
        <div className="section-card p-8 sm:p-10">
          <p className="eyebrow">Category snapshot</p>
          <h2 className="section-title mt-3">The current v1 taxonomy</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {siteCopy.categories.map((category) => {
              const companies = getCompaniesByCategory(category.name);

              return (
                <div key={category.name} className="border-t border-neutral-900 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    {category.name}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{category.description}</p>
                  <p className="mt-4 text-sm font-medium text-neutral-950">
                    {companies.length} firms in the v1 dataset
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
