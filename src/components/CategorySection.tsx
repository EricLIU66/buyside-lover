import Link from "next/link";

type CategorySectionProps = {
  category: string;
  companyCount: number;
  description: string;
};

export function CategorySection({ category, companyCount, description }: CategorySectionProps) {
  return (
    <article className="section-card p-6 sm:p-8">
      <p className="eyebrow">{category}</p>
      <p className="mt-4 text-sm leading-7 text-neutral-600">{description}</p>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-200 pt-4">
        <span className="text-sm font-medium text-neutral-950">{companyCount} firms in v1</span>
        <Link href="/companies" className="text-sm font-medium text-neutral-700 underline transition hover:text-neutral-950">
          View directory
        </Link>
      </div>
    </article>
  );
}
