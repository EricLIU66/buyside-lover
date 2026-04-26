/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { getCompanyDomain, getCompanyMonogram } from "@/src/lib/company-branding";

type CompanyLogoProps = {
  companyName: string;
  websiteUrl: string;
};

export function CompanyLogo({ companyName, websiteUrl }: CompanyLogoProps) {
  const [showFallback, setShowFallback] = useState(false);
  const domain = getCompanyDomain(websiteUrl);

  if (showFallback) {
    return (
      <div
        aria-label={`${companyName} logo fallback`}
        className="flex h-full w-full items-center justify-center bg-neutral-100 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700"
      >
        {getCompanyMonogram(companyName)}
      </div>
    );
  }

  return (
    <img
      src={`/api/company-logo?domain=${encodeURIComponent(domain)}`}
      alt={`${companyName} logo`}
      className="h-full w-full object-contain"
      loading="lazy"
      width={40}
      height={40}
      onError={() => setShowFallback(true)}
    />
  );
}
