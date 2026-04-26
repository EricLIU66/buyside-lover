# Buy-Side Lover

Buy-Side Lover is a finance-focused website for people who want to understand buy-side firms and prepare for buy-side careers.

## What v1 includes

- Next.js 16 App Router
- black-and-white business-style UI
- 24 curated buy-side companies
- homepage, company directory, and company detail pages
- static-first rendering
- Docker + `docker-compose.yml` for 1Panel-friendly deployment

## What is intentionally deferred

These are documented as future modules, not implemented in v1:

- jobs aggregation
- news crawling and daily updates
- login and subscriptions
- payment features
- multilingual workflow and language switcher

## Quick start

### Requirements

- Node.js 22+
- npm 10+

### Install

```bash
npm install
```

### Environment

Create a local env file before running the app:

```bash
cp .env.example .env.local
```

Set:

```bash
LOGO_DEV_PUBLISHABLE_KEY=pk_your_logo_dev_token
```

Keep `LOGO_DEV_PUBLISHABLE_KEY` server-only:

- do not prefix it with `NEXT_PUBLIC_`
- do not place it in client-side code
- the app proxies Logo.dev through `app/api/company-logo/route.ts`, so the browser never receives the token

Logo caching:

- the app checks the local disk cache first for a previously saved logo
- on a cache miss, the server fetches from Logo.dev once and writes the image to disk
- local development cache location: `.cache/company-logos`

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

### Quality checks

```bash
npm run validate:data
npm run lint
npm run typecheck
npm run build
```

## Docker / 1Panel

The project ships with:

- `Dockerfile`
- `.dockerignore`
- `docker-compose.yml`

Default local container flow:

```bash
docker compose up --build
```

The app serves on port `3000` inside the container. Override the host port with `PORT`.

For production or 1Panel deployment:

- set `LOGO_DEV_PUBLISHABLE_KEY` as a server environment variable in the container/app settings or in a server-side `.env` file consumed by Docker Compose
- the app writes cached logos to `/app/data/company-logos`
- keep the mounted Docker volume for `/app/data/company-logos` so cached logos survive container rebuilds and restarts

Do not commit real tokens into the repository.

## Documentation map

Start here if you are a future AI or contributor:

- `docs/architecture/README.md` - architecture doc index
- `docs/architecture/system-overview.md` - current system shape and boundaries
- `docs/architecture/future-modules.md` - extension points and deferred future decisions
- `docs/architecture/conventions.md` - naming, file, module, and design conventions
- `docs/architecture/api-contracts.md` - API and DTO conventions
- `docs/architecture/ai-contributor-playbook.md` - fastest safe contributor workflow
- `docs/product-roadmap.md` - phased roadmap beyond v1
- `AGENTS.md` - repo-local contributor guidance

## Source of truth

When guidance conflicts, prefer:

1. direct user/system/developer instructions
2. `AGENTS.md`
3. `.omx/plans/prd-buy-side-lover-v1.md`
4. `docs/architecture/`
5. older exploratory docs such as `docs/site-direction-suggestions.md`

## Contribution rule

If you change architecture, conventions, routes, content contracts, or contributor workflow, update the relevant docs in the same session so future contributors do not inherit stale guidance.
