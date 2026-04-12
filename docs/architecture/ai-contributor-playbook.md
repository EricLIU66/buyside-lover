# AI Contributor Playbook

## Purpose
Use this document when you need the fastest safe path to making a correct change in this repo.

## Read this when
- you need to scaffold a new page
- you need to add an API route
- you need to add crawler-adjacent modules later
- you need to rename variables or files consistently
- you are unsure which doc is the source of truth

## Required reading order
1. direct user, system, and developer instructions
2. `AGENTS.md`
3. `.omx/plans/prd-buy-side-lover-v1.md`
4. `docs/architecture/system-overview.md`
5. `docs/architecture/conventions.md`
6. `docs/architecture/api-contracts.md`
7. `docs/architecture/future-modules.md`

## Safe defaults
- keep v1 static-first
- prefer thin helpers and adapters over large abstractions
- keep route handlers thin
- keep shared UI copy centralized
- validate data before it crosses a boundary
- document any architecture-level change in the same session

## If you are adding a page
- place route files under `app/`
- keep route composition in the page file
- move reusable UI into `src/components/`
- move shared copy into `src/content/site-copy.ts` when reused
- update docs only if the architecture pattern changed, not for every ordinary page

## If you are adding an API route
- place it under `app/api/v1/<resource>/route.ts` or `app/api/v1/<resource>/[id]/route.ts`
- use the response envelope from `api-contracts.md`
- define stable DTOs, request types, and response types
- do not expose raw upstream payloads directly
- move non-trivial shaping logic into `src/lib/api/` or a focused `src/features/<feature>/` module

## If you are adding crawler-adjacent modules later
- create a dedicated feature boundary such as `src/features/crawler/`
- keep crawler-owned fetch, parse, normalize, validate, and publication logic inside `src/features/crawler/`
- use `src/lib/` only for truly shared, small helpers that are not crawler-owned
- do not lock in exact crawler implementation without explicit confirmation
- normalize data before exposing it to the rest of the app

## If you are renaming things
- use the naming rules in `conventions.md`
- rename references consistently across docs and code
- preserve canonical category names and slug conventions unless there is an explicit migration reason

## Must-confirm-later items
Do not finalize these without user confirmation:
- exact database schema
- exact crawler implementation
- exact payment flow
- exact multilingual translation workflow

## Verification checklist
Before claiming completion, prove what applies:
- file placement matches documented structure
- naming matches conventions
- API shape matches `api-contracts.md`
- docs updated if source-of-truth behavior changed
- README and AGENTS updated if contributor workflow changed

## Related docs
- `docs/architecture/system-overview.md`
- `docs/architecture/conventions.md`
- `docs/architecture/api-contracts.md`
- `docs/architecture/future-modules.md`
- `AGENTS.md`
