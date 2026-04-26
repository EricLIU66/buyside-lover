import { COMPANY_CATEGORIES, type Company } from "@/src/types/company";

const categorySet = new Set<string>(COMPANY_CATEGORIES);

function isAbsoluteUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateCompanies(companies: Company[]) {
  if (companies.length !== 24) {
    throw new Error(`Expected exactly 24 companies, received ${companies.length}.`);
  }

  const slugSet = new Set<string>();

  companies.forEach((company) => {
    const requiredFields: Array<keyof Company> = ["id", "slug", "name", "category", "summary", "websiteUrl"];

    requiredFields.forEach((field) => {
      if (!company[field]) {
        throw new Error(`Company "${company.name ?? company.id}" is missing required field "${field}".`);
      }
    });

    if (!categorySet.has(company.category)) {
      throw new Error(`Company "${company.name}" uses unsupported category "${company.category}".`);
    }

    if (slugSet.has(company.slug)) {
      throw new Error(`Duplicate company slug detected: "${company.slug}".`);
    }

    slugSet.add(company.slug);

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(company.slug)) {
      throw new Error(`Slug "${company.slug}" must be lowercase kebab-case.`);
    }

    if (!isAbsoluteUrl(company.websiteUrl)) {
      throw new Error(`Company "${company.name}" has invalid websiteUrl "${company.websiteUrl}".`);
    }

    if (company.careersUrl && !isAbsoluteUrl(company.careersUrl)) {
      throw new Error(`Company "${company.name}" has invalid careersUrl "${company.careersUrl}".`);
    }
  });

  return companies;
}
