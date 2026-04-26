export const siteCopy = {
  brand: {
    name: "Buy-Side Lover",
    tagline: "Curated research for buy-side company discovery and career preparation.",
  },
  navigation: [
    { href: "/", label: "Home" },
    { href: "/companies", label: "Companies" },
  ],
  homepage: {
    hero: {
      eyebrow: "Buy-side research, curated",
      title: "Build a sharper map of the buy-side landscape.",
      body: "Buy-Side Lover is designed for students and experienced professionals who want a cleaner way to research buy-side firms, compare categories, and find the right starting points for deeper career diligence.",
      primaryCta: { href: "/companies", label: "Explore the directory" },
      secondaryCta: { href: "#methodology", label: "See the methodology" },
    },
    audience: {
      eyebrow: "Who it is for",
      title: "For early-career candidates and experienced operators alike",
      body: "Use the site to understand how hedge funds, private equity firms, venture investors, asset managers, and credit specialists differ - then move from category research into company-level exploration.",
    },
    value: {
      eyebrow: "What you will find",
      title: "A disciplined v1 directory instead of a noisy content pile",
      items: [
        "Curated company summaries built for fast buy-side research.",
        "Official website and careers links when they are publicly available.",
        "A category-first structure that helps compare firms by strategy.",
        "A static-first information foundation that can later expand into jobs, news, and multilingual support.",
      ],
    },
    categories: {
      eyebrow: "Category preview",
      title: "Start with the category, then move into the firm",
      body: "The v1 taxonomy keeps the directory deliberately narrow and legible. Each group is meant to help a reader quickly understand what kind of buy-side platform they are researching.",
    },
    featured: {
      eyebrow: "Featured firms",
      title: "Start with globally recognizable platforms",
      body: "The featured slice mixes firms across the v1 taxonomy so users can immediately compare business models, public positioning, and category fit.",
    },
    methodology: {
      eyebrow: "Methodology",
      title: "Curated, explicit, and intentionally static in v1",
      body: "This first release favors clean public information and stable taxonomy over noisy automation. It is built to be trustworthy, expandable, and easy for future contributors to extend without rewriting the whole system.",
      points: ["Static-first", "Typed data", "Expandable seams", "English-first"],
    },
    disclaimer: {
      eyebrow: "Disclosure",
      title: "Curated company data, not live employment advice",
      body: "Profiles are manually curated for v1 and should be treated as a starting point for company research. Always confirm the latest organizational, hiring, and geographic details from official sources.",
      freshnessNote:
        "Freshness note: the directory is a curated snapshot and is not yet powered by a live jobs or news crawler.",
      futureModulesNote:
        "Future modules such as jobs ingestion, news updates, subscriptions, and multilingual workflows are documented but intentionally deferred.",
    },
  },
  categories: [
    {
      name: "Hedge Funds",
      description: "Firms focused on liquid strategies, active risk management, and differentiated public-market investing approaches.",
    },
    {
      name: "Private Equity",
      description: "Buyout and control-oriented firms that invest in private companies, operational value creation, and long-duration ownership.",
    },
    {
      name: "Venture Capital",
      description: "Investors backing early and growth-stage companies, usually through thematic or founder-led sourcing and portfolio support.",
    },
    {
      name: "Asset Management",
      description: "Scaled investment platforms managing public-market strategies for institutional and wealth clients across asset classes.",
    },
    {
      name: "Credit & Alternatives",
      description: "Platforms focused on private credit, distressed opportunities, structured products, and alternative income strategies.",
    },
  ],
  footer: {
    notice:
      "Buy-Side Lover v1 is a curated research product. Live jobs, news, subscriptions, and multilingual workflows remain future modules.",
  },
} as const;
