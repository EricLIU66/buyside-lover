export function getCompanyDomain(websiteUrl: string) {
  const url = new URL(websiteUrl);
  return url.hostname;
}

export function getCompanyMonogram(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
