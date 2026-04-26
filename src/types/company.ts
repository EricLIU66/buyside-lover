export const COMPANY_CATEGORIES = [
  "Hedge Funds",
  "Private Equity",
  "Venture Capital",
  "Asset Management",
  "Credit & Alternatives",
] as const;

export type CompanyCategory = (typeof COMPANY_CATEGORIES)[number];

export type Company = {
  id: string;
  slug: string;
  name: string;
  category: CompanyCategory;
  summary: string;
  websiteUrl: string;
  careersUrl?: string;
  location?: string;
  isFeatured?: boolean;
};
