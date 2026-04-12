# Future Modules and Open Decisions

This file defines how to keep the project expandable without pretending future implementation details are already known.

## 1. Lock now vs leave open

### Lock now

#### Folder structure
- route handlers under `app/`
- shared components under `src/components/`
- centralized copy under `src/content/`
- static datasets under `src/data/`
- shared helpers under `src/lib/`
- growing domain logic under `src/features/`

#### Module boundaries
- keep page composition separate from domain logic
- keep feature-specific logic out of generic shared helpers
- keep future subsystem entry points explicit by feature

#### API contract style
- versioned `/api/v1`
- shared envelope
- DTO/request/response naming conventions

#### Documentation layout
- `system-overview.md` for structure
- `conventions.md` for code and naming rules
- `api-contracts.md` for API shape
- `future-modules.md` for expansion boundaries and open items

#### Contributor rules
- update docs when architecture changes
- document open decisions instead of guessing them
- preserve approved v1 scope unless the user changes it

### Leave open

These items must stay explicitly undecided until the product needs them:

- exact database schema
- exact crawler orchestration and storage design
- exact payment/subscription flow
- exact multilingual translation workflow

## 2. Recommended future feature boundaries

### Jobs
Likely ownership:
- company-linked job data
- job listing normalization
- job-specific API endpoints

Recommended future location:
- `src/features/jobs/`

### News
Likely ownership:
- news item normalization
- source attribution
- freshness metadata

Recommended future location:
- `src/features/news/`

### Crawler
Likely ownership:
- source definitions
- collection/fetching
- normalization pipelines
- publishing hooks into site-facing data

Recommended future location:
- `src/features/crawler/`

### Auth
Likely ownership:
- identity/session handling
- member-only gates
- account preferences

Recommended future location:
- `src/features/auth/`

### Billing
Likely ownership:
- plan definitions
- subscription state
- entitlement checks

Recommended future location:
- `src/features/billing/`

### i18n
Likely ownership:
- locale selection
- content key organization
- translation loading

Recommended future location:
- `src/features/i18n/`

## 3. Expansion principles

When future modules arrive:

1. create the module only when there is real work to house
2. define its public types and contracts early
3. keep route handlers thin
4. avoid locking persistence or orchestration details too early
5. document new open questions instead of filling them with guesses

## 4. Architecture questions that should trigger confirmation

Ask for confirmation before finalizing:

- first real database choice and schema model
- crawler runtime/orchestration model
- subscription and payment provider behavior
- locale strategy for multilingual routing/content delivery

## 5. Practical guidance for future AI contributors

If the user says:

### ?Add an API?
- keep the endpoint under `app/api/v1/`
- define explicit request/response types
- use the shared envelope
- document any new contract assumptions

### ?Add a crawler module?
- create a dedicated crawler feature boundary
- separate fetching, normalization, and publishing concerns
- keep provider/storage choices open unless the user confirms them

### ?Rename variables consistently?
- apply naming changes to domain types, DTOs, helper names, component props, and docs together
- keep public contract field names stable unless explicitly changing the contract
