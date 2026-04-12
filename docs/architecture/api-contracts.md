# API Contracts

This project does not need live APIs for v1, but the contract shape should be locked now so future API work stays consistent.

## 1. Route structure

Use versioned resource-oriented route handlers:

```text
app/api/v1/<resource>/route.ts
app/api/v1/<resource>/[slug]/route.ts
```

Examples for future use:

```text
app/api/v1/companies/route.ts
app/api/v1/companies/[slug]/route.ts
app/api/v1/jobs/route.ts
app/api/v1/news/route.ts
```

## 2. Default response envelope

### Success shape

```json
{
  "data": {},
  "meta": {
    "requestId": "optional-string",
    "version": "v1"
  },
  "error": null
}
```

### Error shape

```json
{
  "data": null,
  "meta": {
    "requestId": "optional-string",
    "version": "v1"
  },
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Human-readable summary",
    "details": {}
  }
}
```

## 3. DTO conventions

Use DTOs when serializing domain data for API output.

Examples:
- `CompanyDto`
- `JobDto`
- `NewsItemDto`

Keep DTOs stable and explicit. Do not leak raw persistence-specific fields into response shapes later.

## 4. Request / response type conventions

Use:
- `ListCompaniesRequest`
- `ListCompaniesResponse`
- `GetCompanyResponse`

Even if an endpoint has no complex input yet, keep the response type explicit.

## 5. Resource naming

- use plural resource names for collections: `/companies`, `/jobs`, `/news`
- use stable identifiers in path segments
- prefer `slug` for public content resources when the UI is slug-driven

## 6. Meta rules

`meta` should be lightweight. Lock in only:

- `version`
- optional `requestId`

Possible future additions:
- pagination metadata
- freshness metadata
- crawl source metadata

Do not require those until the feature actually needs them.

## 7. Error code guidelines

Use machine-readable uppercase codes:

- `INVALID_REQUEST`
- `UNAUTHORIZED`
- `FORBIDDEN`
- `RESOURCE_NOT_FOUND`
- `CONFLICT`
- `INTERNAL_ERROR`

Keep `message` human-readable and safe to surface in logs/UI as appropriate.

## 8. Pagination convention

If a future endpoint becomes list-heavy, prefer:

```json
{
  "data": [],
  "meta": {
    "version": "v1",
    "page": 1,
    "pageSize": 20,
    "total": 100
  },
  "error": null
}
```

Do not add pagination structure to simple endpoints before it is needed.

## 9. Example future contracts

### `GET /api/v1/companies`

Returns the public company directory data used by the site.

```json
{
  "data": {
    "items": [
      {
        "slug": "blackstone",
        "name": "Blackstone",
        "category": "Private Equity",
        "summary": "Global alternative asset manager.",
        "websiteUrl": "https://www.blackstone.com",
        "careersUrl": "https://www.blackstone.com/careers/",
        "location": "New York, United States"
      }
    ]
  },
  "meta": {
    "version": "v1"
  },
  "error": null
}
```

### `GET /api/v1/companies/[slug]`

Returns one company detail object using the same contract shape as the list item unless the feature later requires richer detail fields.

## 10. What is intentionally not fixed yet

Do not finalize in this document without confirmation:

- auth token format
- internal service-to-service contracts
- database record schema
- crawler ingestion payload internals
- billing/payment provider payload shape
- multilingual response negotiation strategy
