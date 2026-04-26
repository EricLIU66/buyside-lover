# Conventions

## 1. Naming conventions

### Files and folders
- route folders: `kebab-case`
- general TypeScript files: `kebab-case.ts`
- React component files: `PascalCase.tsx` when the file exports one primary component
- docs files: `kebab-case.md`

### Code symbols
- variables: `camelCase`
- functions: `camelCase`
- hooks: `useCamelCase`
- types/interfaces/enums: `PascalCase`
- React components: `PascalCase`
- constants: `SCREAMING_SNAKE_CASE`

### API / contract naming
- request payload types: `SomethingRequest`
- response payload types: `SomethingResponse`
- data transfer objects: `SomethingDto`
- error types: `SomethingError` or shared `ApiError`

## 2. Variable format rules

Prefer descriptive names over short clever names.

Good:
- `companyList`
- `companyBySlug`
- `categoryGroups`
- `requestMeta`

Avoid:
- `data1`
- `tmp`
- `resultX`
- `obj`

### Boolean names
Use boolean names that read like facts:
- `isFeatured`
- `hasCareersPage`
- `shouldIndex`

### Collection names
Use plural nouns for arrays/maps of many items:
- `companies`
- `categories`
- `jobs`

Use singular nouns for one item:
- `company`
- `category`

## 3. Folder and module conventions

### Page scaffolding
When adding a new page:

1. add the route in `app/`
2. keep page-level metadata near the route
3. move reusable page sections into `src/components/`
4. pull shared copy from `src/content/`
5. pull domain data through `src/lib/` or the feature module, not ad hoc inside the page

### Shared vs feature-specific logic

Put code in `src/lib/` only if it is:
- truly shared
- small
- not owned by one future feature

Put code in `src/features/<feature-name>/` if it belongs to:
- jobs
- news
- crawler
- auth
- billing
- i18n
- any other domain that may grow independently

## 4. UI copy conventions

Shared marketing/navigation/footer/homepage copy should live in:

- `src/content/site-copy.ts`

Do not scatter reusable labels or repeated explanatory text across many components if it can live in one source-of-truth file.

Company-specific descriptive content may remain in:

- `src/data/companies.ts`

## 5. UI styling conventions

### Button pattern
Use the shared button style tokens in `src/lib/button-styles.ts` for CTA links and button elements:

- `buttonStyles.base` for the default monochrome button treatment
- `buttonStyles.sm`, `buttonStyles.md`, or `buttonStyles.lg` for spacing
- `buttonStyles.active` only for selected/toggled states such as active filters

The approved default button behavior is:

- default: white background, black border, black text
- selected filter state: light neutral background, black text, stronger inset outline
- hover: black background, pure white text
- visited links: stay black by default and pure white on hover

Do not hand-roll one-off button class strings when the shared pattern applies. Reuse the shared button style tokens so text contrast and hover behavior stay consistent across the site.

## 6. Data conventions

### Company data
For v1, company data should be:

- local
- typed
- validated
- grouped using the canonical category taxonomy

### Company logos
Company cards may render a company logo or brand mark from the official company website domain derived from `websiteUrl`.

- keep the default logo source logic centralized in `src/lib/company-branding.ts`
- keep rendering and fallback behavior centralized in `src/components/CompanyLogo.tsx`
- when using Logo.dev, never call `img.logo.dev` with a token directly from client-side markup if the goal is to keep the token private
- route Logo.dev image requests through a server endpoint such as `app/api/company-logo/route.ts`, and read the token from a server-only environment variable
- cache fetched logo images on disk through the server route
- use `.cache/company-logos` for local development and `/app/data/company-logos` for Docker/runtime caching
- in Docker deployments, mount the cache directory to persistent storage so fetched logos survive restarts
- if a specific company needs a better logo asset later, add a targeted override through shared branding logic rather than one-off component code

### Category taxonomy
Use only the approved categories unless the user explicitly changes them:

- Hedge Funds
- Private Equity
- Venture Capital
- Asset Management
- Credit & Alternatives

## 7. API conventions summary

Detailed contract rules live in `api-contracts.md`.

Lock in now:
- version API routes under `app/api/v1/`
- use a shared envelope for success and error responses
- keep DTO naming explicit
- keep request/response types documented and typed

## 8. Documentation conventions

When changing architecture, update the smallest relevant file:

- system shape ? `system-overview.md`
- naming/rules/scaffolding ? `conventions.md`
- response/request format ? `api-contracts.md`
- future/open decisions ? `future-modules.md`

If multiple files change, also ensure `README.md` and `AGENTS.md` still point to the right source-of-truth.

## 9. Best practices for AI contributors

### When scaffolding a page
- start from the approved route structure
- use centralized copy where appropriate
- keep route logic thin
- avoid inventing backend dependencies for static v1 pages

### When adding APIs
- define route purpose first
- create request/response types
- follow the shared envelope
- keep the handler small
- move feature logic into `src/features/` or `src/lib/api/`

### When adding crawler-adjacent modules
- create a dedicated feature boundary under `src/features/crawler/` or a more specific future module
- separate collection, normalization, and publication concerns
- document assumptions
- do not hardcode database or queue choices unless confirmed

### When renaming variables
- rename consistently across data types, helpers, components, and docs
- preserve singular/plural meaning
- keep `slug`, `category`, `summary`, and URL field names stable unless the entire contract is intentionally revised
