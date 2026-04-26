import type { Metadata } from "next";
import { DirectoryExplorer } from "@/src/components/DirectoryExplorer";
import { getAllCompanies } from "@/src/lib/companies";
import { COMPANY_CATEGORIES, type CompanyCategory } from "@/src/types/company";

type CompaniesPageProps = {
  searchParams?: Promise<{
    category?: string;
  }>;
};

function resolveSelectedCategory(category: string | undefined): CompanyCategory | "All" {
  if (category && COMPANY_CATEGORIES.includes(category as CompanyCategory)) {
    return category as CompanyCategory;
  }

  return "All";
}

export const metadata: Metadata = {
  title: "Company Directory",
  description:
    "Browse 24 curated buy-side firms by category, compare public websites and career pages, and build a sharper view of the buy-side landscape.",
  alternates: {
    canonical: "/companies",
  },
};

export default async function CompaniesPage({ searchParams }: CompaniesPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const companies = getAllCompanies();
  const selectedCategory = resolveSelectedCategory(resolvedSearchParams?.category);

  return (
    <div className="shell py-10 sm:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow">Directory</p>
        <h1 className="section-title mt-3">Curated buy-side company directory</h1>
        <p className="section-copy mt-4">
          Filter the v1 dataset by category and search for firms by name, category, or location.
          Every profile links to the public company site and careers page when one is available.
        </p>
      </div>

      <DirectoryExplorer companies={companies} selectedCategory={selectedCategory} />
    </div>
  );
}
