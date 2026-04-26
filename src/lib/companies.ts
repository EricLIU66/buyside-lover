import { companies } from "@/src/data/companies";
import { siteCopy } from "@/src/content/site-copy";
import { validateCompanies } from "@/src/lib/validate-companies";
import { COMPANY_CATEGORIES, type Company, type CompanyCategory } from "@/src/types/company";

validateCompanies(companies);

export function getAllCompanies(): Company[] {
  return [...companies].sort((left, right) => left.name.localeCompare(right.name));
}

export function getFeaturedCompanies(): Company[] {
  return getAllCompanies().filter((company) => company.isFeatured).slice(0, 6);
}

export function getCompanyBySlug(slug: string) {
  return getAllCompanies().find((company) => company.slug === slug);
}

export function getAllCompanySlugs() {
  return getAllCompanies().map((company) => company.slug);
}

export function getCompaniesByCategory(category: CompanyCategory) {
  return getAllCompanies().filter((company) => company.category === category);
}

export function getHomepageCategories() {
  return COMPANY_CATEGORIES.map((category) => {
    const categoryMeta = siteCopy.categories.find((item) => item.name === category);

    return {
      category,
      companyCount: getCompaniesByCategory(category).length,
      description: categoryMeta?.description ?? "",
    };
  });
}

export function getCategoryOptions() {
  return ["All", ...COMPANY_CATEGORIES] as const;
}
