# Architecture Docs Index

This folder is the **fast-reference architecture source of truth** for Buy-Side Lover.
It is optimized for future AI contributors who need to make correct changes quickly.

## Read order
1. `system-overview.md` - understand the current product shape and future extension lanes
2. `future-modules.md` - understand what is expandable now versus intentionally deferred
3. `conventions.md` - follow naming, file, API, and design conventions
4. `api-contracts.md` - use for future route handlers, DTOs, API envelopes, and crawler-related contracts
5. `ai-contributor-playbook.md` - use for the fastest safe change workflow

## Source of truth hierarchy
When docs disagree, use this order:
1. direct user instruction
2. system/developer instructions
3. `AGENTS.md`
4. `.omx/plans/prd-buy-side-lover-v1.md`
5. docs in this folder
6. older exploratory docs such as `docs/site-direction-suggestions.md`

## Quick reference
### Current v1 architecture
- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- static-first rendering
- local curated data for 24 companies
- Docker + Compose for 1Panel

### Future architecture is documented at the pattern level only
The repo intentionally defines extension points now, but leaves these for later confirmation:
- database schema
- crawler internals
- payment flow
- multilingual translation workflow

### Future AI should be able to
- scaffold new pages
- add APIs consistently
- add crawler-related modules without breaking boundaries
- rename variables and files consistently
- extend the site without re-deciding the whole architecture

## Expected documentation maintenance
If you change any of these, update the matching docs immediately:
- app/module boundaries -> `system-overview.md`
- future module boundaries/open decisions -> `future-modules.md`
- naming or file rules -> `conventions.md`
- API route or DTO shape -> `api-contracts.md`
- contributor workflow -> `ai-contributor-playbook.md` and `AGENTS.md`
