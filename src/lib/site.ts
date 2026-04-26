export const SITE_NAME = "Buy-Side Lover";
export const SITE_DESCRIPTION =
  "Curated research for understanding buy-side firms, comparing categories, and preparing for buy-side careers.";

export function getBaseUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
