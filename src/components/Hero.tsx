import Link from "next/link";
import { siteCopy } from "@/src/content/site-copy";
import { buttonStyles } from "@/src/lib/button-styles";

export function Hero() {
  return (
    <section className="border-b border-neutral-300 bg-white">
      <div className="shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow">{siteCopy.homepage.hero.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            {siteCopy.homepage.hero.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-600 sm:text-lg">{siteCopy.homepage.hero.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={siteCopy.homepage.hero.primaryCta.href}
              className={`${buttonStyles.base} ${buttonStyles.lg}`}
            >
              {siteCopy.homepage.hero.primaryCta.label}
            </Link>
            <Link
              href={siteCopy.homepage.hero.secondaryCta.href}
              className={`${buttonStyles.base} ${buttonStyles.lg}`}
            >
              {siteCopy.homepage.hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="section-card grid gap-px bg-neutral-300">
          <div className="bg-neutral-950 p-6 text-white">
            <p className="eyebrow text-neutral-400">v1 operating model</p>
            <p className="mt-3 text-sm leading-7 text-neutral-200">
              Static-first company research, typed curated data, Docker deployment, and clear seams for
              future jobs, news, and multilingual expansion.
            </p>
          </div>
          <div className="grid gap-px bg-neutral-300 sm:grid-cols-2">
            {[
              ["24", "curated firms"],
              ["5", "core categories"],
              ["1", "company detail route per slug"],
              ["0", "database dependencies in v1"],
            ].map(([value, label]) => (
              <div key={label} className="bg-white p-6">
                <p className="text-3xl font-semibold tracking-tight text-neutral-950">{value}</p>
                <p className="mt-2 text-sm text-neutral-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
