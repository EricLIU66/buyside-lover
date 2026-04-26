"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CompanyCard } from "@/src/components/CompanyCard";
import { buttonStyles } from "@/src/lib/button-styles";
import { getCategoryOptions } from "@/src/lib/companies";
import type { Company, CompanyCategory } from "@/src/types/company";

type DirectoryExplorerProps = {
  companies: Company[];
  selectedCategory: (typeof categoryOptions)[number];
};

const categoryOptions = getCategoryOptions();

export function DirectoryExplorer({ companies, selectedCategory }: DirectoryExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCompanies = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return companies.filter((company) => {
      const matchesCategory =
        selectedCategory === "All" ? true : company.category === (selectedCategory as CompanyCategory);

      const matchesQuery =
        normalizedQuery.length === 0
          ? true
          : [company.name, company.category, company.location ?? ""].some((value) =>
              value.toLowerCase().includes(normalizedQuery),
            );

      return matchesCategory && matchesQuery;
    });
  }, [companies, searchQuery, selectedCategory]);

  const groupedCompanies = useMemo(() => {
    return filteredCompanies.reduce<Record<string, Company[]>>((groups, company) => {
      const currentGroup = groups[company.category] ?? [];
      currentGroup.push(company);
      groups[company.category] = currentGroup;
      return groups;
    }, {});
  }, [filteredCompanies]);

  return (
    <div className="mt-8">
      <section className="section-card p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <label className="block">
            <span className="eyebrow">Search</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by company, category, or location"
              className="mt-3 w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400"
            />
          </label>

          <div>
            <p className="eyebrow">Filter by category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categoryOptions.map((category) => {
                const isActive = selectedCategory === category;
                const href = category === "All" ? "/companies" : `/companies?category=${encodeURIComponent(category)}`;

                return (
                  <Link
                    key={category}
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`${buttonStyles.base} ${buttonStyles.sm} ${isActive ? buttonStyles.active : ""}`}
                  >
                    {category}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8 space-y-8">
        {Object.entries(groupedCompanies).map(([category, categoryCompanies]) => (
          <section key={category}>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{category}</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-neutral-950">
                  {categoryCompanies.length} firms
                </h2>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {categoryCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {filteredCompanies.length === 0 ? (
        <div className="section-card mt-8 p-8 text-sm leading-7 text-neutral-600">
          No companies matched the current filter. Try a broader search or switch back to All.
        </div>
      ) : null}
    </div>
  );
}
