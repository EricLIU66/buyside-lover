import { companies } from "../src/data/companies.ts";
import { COMPANY_CATEGORIES } from "../src/types/company.ts";

const supportedCategories = new Set<string>(COMPANY_CATEGORIES);
const seenSlugs = new Set<string>();

function isAbsoluteUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

if (companies.length !== 24) {
  throw new Error(`Expected exactly 24 companies, received ${companies.length}.`);
}

for (const company of companies) {
  for (const field of ["id", "slug", "name", "category", "summary", "websiteUrl"] as const) {
    if (!company[field]) {
      throw new Error(`Company "${company.name ?? company.id}" is missing required field "${field}".`);
    }
  }

  if (!supportedCategories.has(company.category)) {
    throw new Error(`Company "${company.name}" uses unsupported category "${company.category}".`);
  }

  if (seenSlugs.has(company.slug)) {
    throw new Error(`Duplicate company slug detected: "${company.slug}".`);
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(company.slug)) {
    throw new Error(`Slug "${company.slug}" must be lowercase kebab-case.`);
  }

  if (!isAbsoluteUrl(company.websiteUrl)) {
    throw new Error(`Company "${company.name}" has invalid websiteUrl.`);
  }

  if (company.careersUrl && !isAbsoluteUrl(company.careersUrl)) {
    throw new Error(`Company "${company.name}" has invalid careersUrl.`);
  }

  seenSlugs.add(company.slug);
}

console.log(`Validated ${companies.length} companies with unique slugs and approved categories.`);
