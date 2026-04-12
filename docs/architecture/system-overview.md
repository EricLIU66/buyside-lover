# System Overview

## 1. Architecture intent

Buy-Side Lover should start as a **static-first, content-shaped website** and grow into a broader research platform without requiring an early rewrite.

The project should be:

- easy to scaffold and extend
- easy for AI contributors to reason about quickly
- conservative about future commitments
- explicit about what is decided now versus deferred

## 2. Current v1 target architecture

### Runtime
- **Next.js 16 App Router**
- **TypeScript**
- **Tailwind CSS**
- **Docker standalone output**
- deployable with **docker-compose** in **1Panel**

### v1 delivery mode
- statically generated pages
- no database
- no auth
- no server actions required
- local curated content source

## 3. Recommended repository shape

Use this structure as the default target:

```text
app/
  page.tsx
  companies/
    page.tsx
    [slug]/
      page.tsx
  api/
    v1/
      ...

src/
  components/
    layout/
    companies/
    shared/
  content/
    site-copy.ts
  data/
    companies.ts
  features/
    companies/
    jobs/          # future, add only when needed
    news/          # future, add only when needed
    crawler/       # future, add only when needed
    auth/          # future, add only when needed
    billing/       # future, add only when needed
    i18n/          # future, add only when needed
  lib/
    companies.ts
    validate-companies.ts
    api/
  types/
    company.ts
    api.ts

docs/
  architecture/
```

## 4. Boundary rules

### `app/`
Owns routing, page-level metadata, and composition of page sections.

Version future APIs under `app/api/v1/`.

Do not put heavy data-shaping or future backend logic here.

### `src/components/`
Owns presentational and reusable UI pieces.

Keep components focused on rendering and small interaction logic.

### `src/content/`
Owns shared UI copy and text constants that should be centralized for future multilingual work.

### `src/data/`
Owns v1 curated static datasets.

For v1, `companies.ts` is the source of truth for company content.

### `src/lib/`
Owns thin helpers, validation utilities, formatting helpers, and API helpers.

Do not turn `src/lib/` into a catch-all dumping ground or a speculative backend abstraction layer.

### `src/features/`
Owns feature-specific logic once the project grows.

Create feature folders only when the feature has real code, not just future intent.

### `src/types/`
Owns shared type contracts for domain objects and APIs.

## 5. Expansion strategy

The site should expand by adding **feature modules at clear seams**, not by rewriting early v1 pages.

### Near-term expansion
- more company profiles
- richer company detail content
- API-backed internal data access

### Later expansion
- jobs ingestion
- news ingestion
- crawler pipelines
- auth/subscriptions
- multilingual support

## 6. Core design choice: thin seams, not fake future-proofing

Lock in boundaries now, but avoid pretending we already know:

- which database will be used
- how crawler orchestration will work
- how subscriptions/payments will be designed
- whether multilingual support will use route prefixes, locale domains, or another model

The architecture should support those futures, not pre-build them.

## 7. Rules for adding new modules

When adding a new module later:

1. define its purpose in `docs/architecture/` or the relevant feature doc
2. place it under `src/features/<module-name>/` unless it is purely route/UI composition
3. define its public types in `src/types/` or the feature module
4. define any API contract using the API conventions in `api-contracts.md`
5. document what remains open instead of guessing final internals

## 8. What is locked now vs open

### Locked now
- folder layout strategy
- feature boundary strategy
- centralized shared copy
- API versioning and envelope conventions
- naming rules
- static-first v1 shape

### Explicitly open
- database schema
- crawler implementation details
- payment/subscription internals
- multilingual workflow specifics
