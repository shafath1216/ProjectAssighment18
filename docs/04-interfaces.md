# Toolshop — Interfaces

## 1. Interface list

`Auth` is `bearer` only when the operation has a `security` entry in `openapi.json`. Error cases list only response status codes documented for that operation. For component response schemas used below, OpenAPI does not declare response fields as required; property-presence checks are marked `[verify]` where requiredness is not specified. Inline schemas are described as inline and are not given invented component names.

| ID | Method and path | Request | Response | Auth | Error cases | Contract test | SRS IDs |
|---|---|---|---|---|---|---|---|
| IF-01 | POST `/users/login` | Inline request object; no `components.schemas` entry | Inline token response object; no `components.schemas` entry | none | 400 [verify: described as "Invalid or expired token"; applicability to login credentials unclear], 401, 403, 423 | Assert `200` and `access_token`, `token_type`, and `expires_in` are present [verify: inline schema does not declare them required]. | FR-AUTH-01, API-01 |
| IF-02 | POST `/users/register` | `UserRequest` | `UserResponse` | none | 400, 401, 403, 409, 422 | Assert `201` and response `id` is present [verify: `UserResponse` declares no required fields]. | FR-AUTH-29, API-02 |
| IF-03 | GET `/users/me` | No body | `UserResponse` | bearer | 401 | Assert `200` and response `id` is present [verify: `UserResponse` declares no required fields]. | FR-ACC-05, API-03 |
| IF-04 | GET `/brands` | No body | Array of `BrandResponse` | none | 404, 405 | Assert `200` and each returned item has `id` [verify: `BrandResponse` declares no required fields]. | FR-CAT-22, FR-CAT-23 (catalog filters consume these brand options indirectly) |
| IF-05 | GET `/categories` | No body | Array of `CategoryResponse` | none | 404, 405 | Assert `200` and each returned item has `id` [verify: `CategoryResponse` declares no required fields]. | FR-CAT-02, FR-CAT-03 |
| IF-06 | GET `/categories/tree` | No body; query parameter `by_category_slug` | Array of `CategoryTreeResponse` | none | 404, 405 | Assert `200` and each returned item has `id` [verify: `CategoryTreeResponse` declares no required fields]. | FR-CAT-02, FR-CAT-03 |
| IF-07 | GET `/categories/tree/{categoryId}` | No body; path parameter `categoryId` | `CategoryTreeResponse` | none | 404, 405 | Assert `200` and response `id` is present [verify: `CategoryTreeResponse` declares no required fields]. | FR-CAT-02, FR-CAT-03 |
| IF-08 | GET `/products` | No body; query parameters `by_brand`, `by_category`, `is_rental`, `between`, `sort`, `page` | Inline paginated object containing an array of `ProductResponse`; no named pagination component | none | 404, 405 | Assert `200` and `data` contains `ProductResponse` items [verify: inline schema does not declare `data` required]. | FR-CAT-22, FR-CAT-23, API-04 |
| IF-09 | GET `/products/{productId}` | No body; path parameter `productId` | `ProductResponse` | none | 404, 405 | Assert `200` and response `id` is present [verify: `ProductResponse` declares no required fields]. | FR-CAT-30, API-05 |
| IF-10 | GET `/products/{productId}/related` | No body; path parameter `productId` | Array of `ProductResponse` | none | 404, 405 | Assert `200` and each returned item has `id` [verify: `ProductResponse` declares no required fields]. | FR-CAT-38 |
| IF-11 | GET `/products/{productId}/specs` | No body; path parameter `productId` | Array of `ProductSpecResponse` | none | None listed | Assert `200` and each returned item has `id` [verify: `ProductSpecResponse` declares no required fields]. | FR-CAT-32 |
| IF-12 | GET `/products/{productId}/specs/{specId}` | No body; path parameters `productId`, `specId` | `ProductSpecResponse` | none | None listed | Assert `200` and response `id` is present [verify: `ProductSpecResponse` declares no required fields]. | FR-CAT-32 |
| IF-13 | GET `/favorites` | No body | Array of `FavoriteWithProductResponse` | bearer | 401, 404, 405 | Assert `200` and each returned item has `id` [verify: `FavoriteWithProductResponse` declares no required fields]. | FR-ACC-02, API-07 |
| IF-14 | POST `/favorites` | `FavoriteRequest` | `FavoriteResponse` | bearer | 401, 404, 405, 409, 422 | Assert `200` and response `id` is present [verify: `FavoriteResponse` declares no required fields]. | FR-ACC-03, API-08 |
| IF-15 | GET `/favorites/{favoriteId}` | No body; path parameter `favoriteId` | `FavoriteResponse` | bearer | 401, 404, 405 | Assert `200` and response `id` is present [verify: `FavoriteResponse` declares no required fields]. | none (gap) |
| IF-16 | GET `/invoices` | No body; query parameter `page` | Inline paginated object containing an array of `InvoiceResponse`; no named pagination component | bearer | 401, 404, 405 | Assert `200` and `data` contains `InvoiceResponse` items [verify: inline schema does not declare `data` required]. | FR-ACC-10, API-11 |
| IF-17 | POST `/invoices` | `InvoiceRequest` | `InvoiceResponse` | bearer | 401, 404, 405, 422 | Assert `200` and response `id` is present [verify: `InvoiceResponse` declares no required fields]. | none (gap) |
| IF-18 | POST `/invoices/guest` | `InvoiceRequest` plus inline guest fields (`allOf`; no named combined component) | `InvoiceResponse` | none | 422 | Assert `200` and response `id` is present [verify: `InvoiceResponse` declares no required fields]. | FR-CHK-29, API-14 |
| IF-19 | GET `/invoices/{invoiceId}` | No body; path parameter `invoiceId` | `InvoiceResponse` | bearer | 401, 404, 405 | Assert `200` and response `id` is present [verify: `InvoiceResponse` declares no required fields]. | FR-ACC-11, API-12 |
| IF-20 | POST `/messages` | `ContactRequest` | Inline response object; no `components.schemas` entry | none | 404, 405 | Assert `200` and inline response `success` is `true` [verify: response property is not marked required]. | FR-CON-09, API-15 |
| IF-21 | POST `/messages/{messageId}/reply` | `ContactRequest`; path parameter `messageId` | `ContactReplyResponse` | bearer | 401, 404, 405 | Assert `200` and response `id` is present [verify: `ContactReplyResponse` declares no required fields]. | none (gap) |
| IF-22 | POST `/payment/check` [verify: external dependency] | `PaymentRequest` | Inline response object; no `components.schemas` entry | none | None listed | Assert `200` and inline response `message` is present [verify: response property is not marked required]. | FR-CHK-28, API-13 |
| IF-23 | GET `/postcode-lookup` [verify: deployed external dependency] | No body; query parameters `country`, `postcode`, optional `house_number` | Inline response object; no `components.schemas` entry | none | 422, 502 | Assert `200` and inline response `postcode` is present [verify: response property is not marked required]. | FR-CHK-12, API-06 |

## 2. Planned contract test layers

These are planned coverage layers; they do not claim that the tests have been written or executed.

- IF-01: UI (Playwright)
- IF-02: UI (Playwright)
- IF-03: UI (Playwright)
- IF-04: UI (Playwright)
- IF-05: UI (Playwright)
- IF-06: UI (Playwright)
- IF-07: API
- IF-08: UI (Playwright)
- IF-09: UI (Playwright)
- IF-10: UI (Playwright)
- IF-11: UI (Playwright)
- IF-12: API
- IF-13: UI (Playwright)
- IF-14: API
- IF-15: API
- IF-16: UI (Playwright)
- IF-17: API
- IF-18: API
- IF-19: UI (Playwright)
- IF-20: UI (Playwright)
- IF-21: API
- IF-22: API
- IF-23: API

## 3. Error handling expectations

- Registration uses the documented `409` duplicate and `422` invalid-data cases; do not assert undocumented error-body text. (API-02)
- Protected current-user, favorites, and invoice interfaces document `401` for unauthorized requests; assert the status, not an undocumented response message. (API-03, API-07, API-11)
- `POST /messages` documents `404` and `405`, but no rejection status for the documented maximum-length violations. Do not assert a `422` or other rejection status until verified. (FR-CON-10, FR-CON-11, FR-CON-13, API-16)
- Guest invoice submission documents `422` as its error status; its error body or reason is not specified here. (FR-CHK-29, API-14)
- Payment checking documents only `200`; its external dependency and any failure response are [verify]. (FR-CHK-28, API-13)
- Postcode lookup documents `422` and `502`; the deployed external dependency is [verify]. (FR-CHK-12, API-06)

Interface count: **23**.