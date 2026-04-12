# Buy-Side Lover

Buy-Side Lover is a finance-focused web product for people who want to understand buy-side firms and prepare for buy-side careers.

## Current status
This repository is currently in the **documentation + architecture foundation** stage.
The approved product direction is captured in:
- `.omx/plans/prd-buy-side-lover-v1.md`
- `.omx/plans/test-spec-buy-side-lover-v1.md`
- `docs/architecture/`

## Approved v1 direction
- **Stack:** Next.js 16 App Router + TypeScript + Tailwind CSS
- **Rendering model:** static-first pages, no database/auth/server actions in v1
- **Style:** black/white business style
- **Content:** 24 curated buy-side companies
- **Language:** English first
- **Deployment:** Docker + `docker-compose.yml`, suitable for 1Panel

## Documentation map
Start here if you are a future AI or contributor:
- `docs/architecture/README.md` - fast doc index and source-of-truth map
- `docs/architecture/system-overview.md` - overall architecture for v1 and future expansion
- `docs/architecture/future-modules.md` - extension points and deferred future-module decisions
- `docs/architecture/conventions.md` - naming, variable, file, module, and design best practices
- `docs/architecture/api-contracts.md` - API, DTO, response, and crawler-adjacent contract conventions
- `docs/architecture/ai-contributor-playbook.md` - fastest safe workflow for future AI contributors
- `AGENTS.md` - repo-local contributor rules for future AI sessions

## What is intentionally deferred
These are **not finalized yet** and should be confirmed later before implementation:
- exact database schema
- exact crawler implementation details
- exact payment flow
- exact multilingual translation workflow

## Contribution rule
If you change architecture, conventions, contracts, or contributor workflow, update the relevant files under `docs/architecture/`, `README.md`, and `AGENTS.md` together so the docs stay aligned.
