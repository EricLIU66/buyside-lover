# Buy-Side Lover Contributor Guide

This `AGENTS.md` applies to the entire repository.

## Mission

Build Buy-Side Lover as a documentation-grounded, expandable website for researching buy-side firms and careers without prematurely locking in future backend or product choices.

## Read this first

Before making changes, read in this order:

1. `README.md`
2. `docs/architecture/README.md`
3. `docs/architecture/ai-contributor-playbook.md`
4. `.omx/plans/prd-buy-side-lover-v1.md`
5. `.omx/specs/deep-interview-architecture-docs.md` when changing architecture, conventions, or contributor docs

## Current approved direction

- Framework: **Next.js 16 App Router**
- Visual style: **black/white business style**
- Content model: **24 curated companies** for v1
- Deployment: **Docker + docker-compose**, suitable for **1Panel**
- v1 mode: **static-first**, with no database, auth, or server actions required

## Architecture rules to keep stable

Lock these in unless the user explicitly changes direction:

- Keep route files under `app/`
- Keep reusable components under `src/components/`
- Keep shared UI copy under `src/content/`
- Keep curated datasets under `src/data/`
- Keep thin cross-feature helpers under `src/lib/`
- Keep shared data shaping and shared validation helpers under `src/lib/`; keep feature-owned shaping and validation inside `src/features/<feature-name>/`
- Keep type contracts under `src/types/`
- Add feature-specific logic under `src/features/<feature-name>/` once the codebase grows beyond simple v1 needs
- Keep API contracts aligned with `docs/architecture/api-contracts.md`

## Expansion policy

Document and preserve seams for:

- jobs and news ingestion
- crawler modules
- auth and subscriptions
- multilingual support

Do **not** invent final implementations for the following without confirmation:

- exact database schema
- crawler internals
- payment architecture
- translation workflow

Use boundary-level guidance only, and mark open decisions explicitly in docs.

## Naming and file conventions

- React components: `PascalCase`
- route segment folders: `kebab-case`
- TypeScript files except components: `kebab-case`
- variables, functions, and hooks: `camelCase`
- types, interfaces, and enums: `PascalCase`
- constants and env keys: `SCREAMING_SNAKE_CASE`
- DTOs: suffix with `Dto`
- API response types: suffix with `Response`
- API request payload types: suffix with `Request`

Follow the fuller rules in `docs/architecture/conventions.md`.

## Documentation obligations

When changing architecture or contributor-facing conventions:

- update the relevant file in `docs/architecture/`
- update `README.md` if navigation or source-of-truth guidance changes
- update this `AGENTS.md` if contributor rules change

When adding a new major module, document:

- purpose
- ownership boundary
- inbound and outbound dependencies
- what remains intentionally open

## Quality bar

- Keep diffs small and reviewable
- Prefer deletion over speculative abstraction
- Reuse existing patterns before introducing new ones
- Do not add placeholder future UI just because a future feature is documented
- Keep deferred features documented, not partially implemented

## Verification expectations

For documentation-only changes:

- ensure docs do not conflict with `.omx/plans/prd-buy-side-lover-v1.md`
- ensure locked-vs-open decisions remain consistent across README, docs, and this file

For code changes later:

- run lint, typecheck, and build
- verify routing and data behavior against the approved plan

## When in doubt

Choose the option that:

1. preserves the approved v1 scope
2. keeps future expansion cheap
3. avoids overcommitting future subsystems
4. improves AI readability and contributor clarity
