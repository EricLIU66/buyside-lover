import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompanyDetail } from "@/src/components/CompanyDetail";
import { getAllCompanySlugs, getCompaniesByCategory, getCompanyBySlug } from "@/src/lib/companies";
import { getBaseUrl } from "@/src/lib/site";

type CompanyDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getAllCompanySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CompanyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);

  if (!company) {
    return {
      title: "Company not found",
    };
  }

  return {
    title: company.name,
    description: `${company.name} is tracked in the Buy-Side Lover directory under ${company.category}. Review the public website, career page, and location details.`,
    alternates: {
      canonical: `/companies/${company.slug}`,
    },
    openGraph: {
      title: `${company.name} | Buy-Side Lover`,
      description: company.summary,
      url: `/companies/${company.slug}`,
      type: "article",
    },
  };
}

export default async function CompanyDetailPage({ params }: CompanyDetailPageProps) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);

  if (!company) {
    notFound();
  }

  const relatedCompanies = getCompaniesByCategory(company.category)
    .filter((item) => item.slug !== company.slug)
    .slice(0, 3);

  return (
    <div className="shell py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
        <Link href="/" className="transition hover:text-neutral-950">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/companies" className="transition hover:text-neutral-950">
          Companies
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-neutral-950">{company.name}</span>
      </div>

      <CompanyDetail company={company} />

      <section className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="section-card p-8 sm:p-10">
          <p className="eyebrow">Research note</p>
          <h2 className="section-title mt-3">How to use this profile</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-neutral-700">
            <p>
              Treat this page as a curated starting point for company research. Cross-check the latest
              organizational, hiring, and strategy details against the firm&apos;s official site.
            </p>
            <p>
              The current v1 directory is static-first. Jobs, live news, and multilingual content are
              future modules and are intentionally not automated yet.
            </p>
            <p>
              Canonical URL: <span className="font-medium text-neutral-950">{`${getBaseUrl()}/companies/${company.slug}`}</span>
            </p>
          </div>
        </div>

        <div className="section-card p-8 sm:p-10">
          <p className="eyebrow">Related firms</p>
          <h2 className="section-title mt-3">More in {company.category}</h2>
          <div className="mt-5 space-y-4">
            {relatedCompanies.map((relatedCompany) => (
              <Link
                key={relatedCompany.id}
                href={`/companies/${relatedCompany.slug}`}
                className="block border-t border-neutral-200 pt-4 text-sm text-neutral-700 transition hover:text-neutral-950"
              >
                <span className="block font-medium text-neutral-950">{relatedCompany.name}</span>
                <span className="mt-1 block">{relatedCompany.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
