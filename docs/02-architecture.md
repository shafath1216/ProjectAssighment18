# Toolshop — Architecture

## 1. Context diagram

```mermaid
flowchart LR
    Browser[Browser] --> UI[UI: practicesoftwaretesting.com]
    UI --> API[API: api.practicesoftwaretesting.com]
    API -. "postcode lookup dependency [verify]" .-> Postcode[External postcode lookup service]
```

The OpenAPI description says postcode lookup can use a local faker driver by default or a configurable external HTTP service. Whether the deployed API uses an external service is [verify].

## 2. Endpoint table

Auth required is `yes` only when the operation has a `security` entry in `openapi.json`. The table contains one row per OpenAPI path and method.

| Method | Path | Operation ID | Auth required | SRS ID |
|---|---|---|---|---|
| GET | `/brands` | `getBrands` | no | FR-CAT-22, FR-CAT-23 |
| POST | `/brands` | `storeBrand` | no | out of scope (admin) |
| GET | `/brands/{brandId}` | `getBrand` | no | none (gap) |
| PUT | `/brands/{brandId}` | `updateBrand` | no | out of scope (admin) |
| DELETE | `/brands/{brandId}` | `deleteBrand` | yes | out of scope (admin) |
| PATCH | `/brands/{brandId}` | `patchBrand` | no | out of scope (admin) |
| GET | `/brands/search` | `searchBrand` | no | out of scope (admin) |
| POST | `/carts` | `createCart` | no | none (gap) |
| POST | `/carts/{id}` | `addItem` | no | FR-CAT-39 |
| GET | `/carts/{cartId}` | `getCart` | no | FR-CHK-02 |
| DELETE | `/carts/{cartId}` | `deleteCart` | no | none (gap) |
| PUT | `/carts/{cartId}/product/quantity` | `updateCartQuantity` | no | FR-CHK-31 |
| DELETE | `/carts/{cartId}/product/{productId}` | `deleteProductFromCart` | no | FR-CHK-04 |
| GET | `/categories/tree` | `getCategoriesTree` | no | FR-CAT-02, FR-CAT-03 |
| GET | `/categories` | `getCategories` | no | FR-CAT-02, FR-CAT-03 |
| POST | `/categories` | `storeCategory` | no | out of scope (admin) |
| GET | `/categories/tree/{categoryId}` | `getCategory` | no | FR-CAT-02, FR-CAT-03 |
| GET | `/categories/search` | `searchCategory` | no | out of scope (admin) |
| PUT | `/categories/{categoryId}` | `updateCategory` | no | out of scope (admin) |
| DELETE | `/categories/{categoryId}` | `deleteCategory` | yes | out of scope (admin) |
| PATCH | `/categories/{categoryId}` | `patchCategory` | no | out of scope (admin) |
| GET | `/messages` | `getMessages` | yes | FR-ACC-13, FR-ACC-14 |
| POST | `/messages` | `sendMessage` | no | FR-CON-09, API-15, API-16 |
| POST | `/messages/{messageId}/attach-file` | `attachFile` | no | FR-CON-14 |
| GET | `/messages/{messageId}` | `getMessage` | yes | FR-ACC-14 |
| POST | `/messages/{messageId}/reply` | `replyToMessage` | yes | out of scope (admin) |
| PUT | `/messages/{messageId}/status` | `updateMessageStatus` | yes | out of scope (admin) |
| GET | `/favorites` | `getFavorites` | yes | FR-ACC-02, API-07 |
| POST | `/favorites` | `storeFavorite` | yes | FR-ACC-03, API-08 |
| GET | `/favorites/{favoriteId}` | `getFavorite` | yes | none (gap) |
| DELETE | `/favorites/{favoriteId}` | `deleteFavorite` | yes | FR-ACC-04, API-09 |
| GET | `/images` | `getImages` | no | FR-CAT-31 |
| GET | `/invoices` | `getInvoices` | yes | FR-ACC-10, API-11 |
| POST | `/invoices` | `storeInvoice` | yes | none (gap) |
| POST | `/invoices/guest` | `storeGuestInvoice` | no | FR-CHK-29, FR-CHK-30, API-14 |
| GET | `/invoices/{invoiceId}` | `getInvoice` | yes | FR-ACC-11, API-12 |
| PUT | `/invoices/{invoiceId}` | `updateInvoice` | yes | out of scope (admin) |
| PATCH | `/invoices/{invoiceId}` | `patchInvoice` | yes | out of scope (admin) |
| GET | `/invoices/{invoice_number}/download-pdf` | `downloadPDF` | yes | FR-ACC-12 |
| GET | `/invoices/{invoice_number}/download-pdf-status` | `downloadPDFStatus` | yes | FR-ACC-12 |
| PUT | `/invoices/{invoiceId}/status` | `updateInvoiceStatus` | yes | out of scope (admin) |
| GET | `/invoices/search` | `searchInvoice` | yes | out of scope (admin) |
| POST | `/payment/check` | `checkPayment` | no | FR-CHK-28, API-13 |
| GET | `/postcode-lookup` | `postcodeLookup` | no | FR-CHK-12–FR-CHK-16 |
| GET | `/products` | `getProducts` | no | API-04; FR-CAT-01, FR-CAT-04–FR-CAT-08, FR-CAT-11–FR-CAT-14, FR-CAT-18–FR-CAT-20, FR-CAT-22–FR-CAT-23, FR-CAT-26–FR-CAT-27, FR-CAT-29 |
| POST | `/products` | `storeProduct` | no | out of scope (admin) |
| GET | `/products/{productId}` | `getProduct` | no | FR-CAT-30, FR-CAT-31, API-05 |
| PUT | `/products/{productId}` | `updateProduct` | no | out of scope (admin) |
| DELETE | `/products/{productId}` | `deleteProduct` | yes | out of scope (admin) |
| PATCH | `/products/{productId}` | `patchProduct` | no | out of scope (admin) |
| GET | `/products/{productId}/related` | `getRelatedProducts` | no | FR-CAT-38 |
| GET | `/products/search` | `searchProduct` | no | FR-CAT-15 |
| GET | `/products/{productId}/specs` | `getProductSpecs` | no | FR-CAT-32 |
| POST | `/products/{productId}/specs` | `storeProductSpec` | yes | out of scope (admin) |
| GET | `/products/{productId}/specs/{specId}` | `getProductSpec` | no | FR-CAT-32 |
| PUT | `/products/{productId}/specs/{specId}` | `updateProductSpec` | yes | out of scope (admin) |
| DELETE | `/products/{productId}/specs/{specId}` | `deleteProductSpec` | yes | out of scope (admin) |
| GET | `/product-specs/names` | `getSpecNames` | no | out of scope (admin) |
| GET | `/reports/total-sales-per-country` | `getTotalSalesPerCountry` | yes | out of scope (admin) |
| GET | `/reports/top10-purchased-products` | `getTopPurchasedProducts` | yes | out of scope (admin) |
| GET | `/reports/top10-best-selling-categories` | `getBestSellingCategories` | yes | out of scope (admin) |
| GET | `/reports/total-sales-of-years` | `getTotalSalesOfYears` | yes | out of scope (admin) |
| GET | `/reports/average-sales-per-month` | `getAverageSalesPerMonth` | yes | out of scope (admin) |
| GET | `/reports/average-sales-per-week` | `getAverageSalesPerWeek` | yes | out of scope (admin) |
| GET | `/reports/customers-by-country` | `getCustomersByCountry` | yes | out of scope (admin) |
| GET | `/sales-stream` | `salesStream` | no | none (gap) |
| POST | `/totp/setup` | `setupTotp` | yes | none (gap) |
| POST | `/totp/verify` | `verifyTotp` | yes | none (gap) |
| GET | `/users` | `getUsers` | yes | out of scope (admin) |
| POST | `/users/register` | `storeUser` | no | FR-AUTH-29, API-02 |
| POST | `/users/login` | `login-customer` | no | FR-AUTH-01, API-01 |
| POST | `/users/forgot-password` | `forgotPassword` | no | FR-AUTH-10, FR-AUTH-12 |
| POST | `/users/change-password` | `changePassword` | yes | FR-ACC-09, API-10 |
| GET | `/users/me` | `get-current-customer-info` | yes | FR-ACC-05, API-03 |
| GET | `/users/logout` | `logOut` | yes | none (gap) |
| GET | `/users/refresh` | `refreshToken` | yes | none (gap) |
| GET | `/users/{userId}` | `getUser` | yes | out of scope (admin) |
| PUT | `/users/{userId}` | `updateUser` | yes | FR-ACC-06 |
| DELETE | `/users/{userId}` | `deleteUser` | yes | out of scope (admin) |
| PATCH | `/users/{userId}` | `patchUser` | yes | FR-ACC-06 |
| GET | `/users/search` | `searchUser` | yes | out of scope (admin) |

Endpoint row count: **81** (42 with `Auth required` = `yes`; 39 = `no`).

## 3. Auth flow

1. The client submits the customer's credentials to `POST /users/login`. The operation has no `security` entry. A successful response is `200` and contains `access_token`, `token_type` (`Bearer`), and `expires_in` (FR-AUTH-01, API-01).
2. The client uses the returned token as a bearer token when calling an operation whose endpoint-table `Auth required` value is `yes`.
3. `GET /users/refresh` has a `security` entry and returns a refreshed token response (`access_token`, `token_type`, and `expires_in`) on `200`. The endpoint table is the complete list of operations with security entries; the current SRS does not define a separate refresh-token requirement.

## 4. Test seams

| Seam | Observation or control | SRS IDs |
|---|---|---|
| Login API | Assert the `200` token response fields; the UI's authenticated user dropdown is the visible sign-in outcome. | FR-AUTH-01, API-01 |
| Bearer-protected API operations | Use the endpoint table's `Auth required = yes` entries to identify requests that require authentication. | API-03, API-07–API-12 |
| Cart creation and ID | Capture the identifier returned by `POST /carts` and use it in cart retrieval, add, quantity-update, and item-removal requests. | FR-CAT-39, FR-CHK-02, FR-CHK-04, FR-CHK-31 |
| Postcode lookup | Control `country` and `postcode`; include optional `house_number`; observe returned address fields and any UI population. | FR-CHK-12–FR-CHK-16 |
| Contact submission | Observe the UI request to `POST /messages`; schema lengths are documented, but rejection statuses for overlength inputs are not. | FR-CON-09–FR-CON-14, API-15, API-16 |
| Payment and guest order | Observe `POST /payment/check` and `POST /invoices/guest` responses only with approved test data and a non-shared test environment. | FR-CHK-28–FR-CHK-30, API-13, API-14 |

## 5. Testability risks

| Risk | Affected SRS IDs | Mitigation |
|---|---|---|
| The demo environment uses shared data; order tests can affect other users. | FR-CHK-28–FR-CHK-30 | Do not submit orders to the shared demo. Use a dedicated test account and test values only after instructor approval; otherwise retain `[verify]`. |
| `POST /messages` documents field limits but does not document rejection statuses for overlength input. | FR-CON-10, FR-CON-11, FR-CON-13, API-16 | Assert only documented schema constraints until the response is confirmed; keep rejection status and body `[verify]`. |
| Password recovery sets the account password to the fixed value `welcome02`. | FR-AUTH-12 | Use only a dedicated test account for recovery checks; do not use personal or shared credentials. |
| The registration UI documents a 6-character password minimum while the API specifies 8. | FR-AUTH-26, FR-AUTH-28 | Keep UI and API assertions separate and preserve the open question until the authoritative minimum is decided. |
| Payment checking and guest order submission have not been run with approved test values. | FR-CHK-28–FR-CHK-30 | Keep these behaviors `[verify]`; test only in an approved isolated environment with dedicated test data. |
| The postcode endpoint may use an external HTTP lookup service, but the deployed dependency is unconfirmed. | FR-CHK-12–FR-CHK-16 | Verify the configured lookup driver before testing; use the documented local faker or an approved controlled external service. |

Risk count: **6**.