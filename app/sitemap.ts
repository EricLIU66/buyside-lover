import type { MetadataRoute } from "next";
import { getAllCompanies } from "@/src/lib/companies";
import { getBaseUrl } from "@/src/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/companies`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...getAllCompanies().map((company) => ({
      url: `${baseUrl}/companies/${company.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
