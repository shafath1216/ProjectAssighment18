# P1 Design Compliance Review

This review checks each P1 requirement in `01-srs.md` against the design documents. It assesses design traceability only; it does not claim that any test has been written or run.

## 1. P1 requirement coverage

| SRS ID | Requirement summary | Design reference | Status | Action |
|---|---|---|---|---|
| FR-AUTH-01 | Valid customer login and token response | IF-01; 02 §3; ADR 0001 | Compliant | Assign the planned IF-01 UI and API assertions to B6. |
| FR-AUTH-02 | Empty email login message | IF-01 | Partial | Add the exact empty-email message to the planned login UI case. |
| FR-AUTH-03 | Empty password login message | IF-01 | Partial | Add the exact empty-password message to the planned login UI case. |
| FR-AUTH-04 | Invalid credentials are rejected | IF-01; 02 §3 | Partial | Add the invalid-credentials UI message and no-token assertion to the login plan. |
| FR-AUTH-10 | Password recovery accepts a registered email | 02 §2 | Compliant | Add a planned API assertion for the documented success response. |
| FR-AUTH-11 | Empty email recovery message | None | Missing | Add an empty-email recovery case to the UI design. |
| FR-AUTH-12 | Recovery sets the password to `welcome02` | 02 §5 | Partial | Keep the recovery behavior isolated to the team account and verify the resulting state [verify]. |
| FR-AUTH-13 | Registration first-name length limits | IF-02 | Partial | Add 0, 1, 40, and 41 character boundary cases to the API plan. |
| FR-AUTH-14 | Registration last-name length limits | IF-02 | Partial | Add 0, 1, 20, and 21 character boundary cases to the API plan. |
| FR-AUTH-15 | Registration age range | IF-02 | Partial | Add exact-age boundary cases for 18 and 75, plus outside-range cases. |
| FR-AUTH-16 | Malformed registration date message | IF-02 | Partial | Add the exact date-format message to the planned registration UI cases. |
| FR-AUTH-17 | Registration street length limit | IF-02 | Partial | Add empty, 70, and 71 character street cases to the API plan. |
| FR-AUTH-18 | Registration house-number length limit | IF-02 | Partial | Add empty, 10, and 11 character house-number cases to the API plan. |
| FR-AUTH-19 | Registration postal-code length limit | IF-02 | Partial | Add empty, 10, and 11 character postal-code cases to the API plan. |
| FR-AUTH-20 | Registration city length limit | IF-02 | Partial | Add empty, 40, and 41 character city cases to the API plan. |
| FR-AUTH-21 | Registration state length limit | IF-02 | Partial | Add empty, 40, and 41 character state cases to the API plan. |
| FR-AUTH-22 | Registration country length limit | IF-02 | Partial | Add empty, 40, and 41 character country cases to the API plan. |
| FR-AUTH-23 | Registration phone length limit | IF-02 | Partial | Add empty, 24, and 25 character phone cases to the API plan. |
| FR-AUTH-24 | Registration email format and length | IF-02 | Partial | Add format and 256/257 character email cases to the API plan. |
| FR-AUTH-25 | Duplicate registration email is rejected | IF-02 | Partial | Add a duplicate-email case and assert the documented conflict status. |
| FR-AUTH-26 | Registration password minimum length | IF-02; 02 §5 | Partial | Keep separate UI/API minimum-length assertions and resolve the conflict [verify]. |
| FR-AUTH-27 | Registration password composition rules | IF-02 | Partial | Add assertions for each documented password composition rule. |
| FR-AUTH-28 | UI and API enforce the same password minimum | IF-02; 02 §5 | Partial | Resolve the UI/API minimum-length conflict before defining a passing shared rule [verify]. |
| FR-AUTH-29 | Guest registration with valid required fields | IF-02; 02 §2 | Compliant | Assign the planned registration flow and API response assertion to B6. |
| FR-CAT-01 | Home page displays the product catalog | IF-08; 02 §2 | Partial | Add an explicit home-page catalog visibility assertion to the UI plan. |
| FR-CAT-02 | Category menu links to the three catalog areas | IF-05–IF-07; 02 §2 | Partial | Add UI navigation assertions for each category-menu destination. |
| FR-CAT-13 | Default catalog price range is 1 to 100 | IF-08; 02 §2 | Partial | Add an assertion for the default range and its applied product results. |
| FR-CAT-14 | Default range includes prices 1 through 100 | IF-08; 02 §2 | Partial | Add inclusive-boundary product cases at 1 and 100 and outside them. |
| FR-CAT-15 | Search returns products matching the name query | 02 §2 | Partial | Add a product-search interface and assign a name-match API case. |
| FR-CAT-17 | Exact no-results search state | None | Missing | Add a UI search-empty-state case with the exact required text. |
| FR-CAT-25 | Admin CO2 setting controls catalog CO2 features | 02 §2 (admin operations marked out of scope) | Conflict | Reconcile the P1 setting with the admin-out-of-scope design and resolve scope [verify]. |
| FR-CAT-28 | Product cards show name, price, and CO2 rating | IF-08; 02 §2 | Partial | Add the three visible card fields to the planned UI assertions. |
| FR-CAT-29 | Unavailable products display `Out of stock` | IF-08; 02 §2 | Partial | Add an unavailable-product UI case that checks the label. |
| FR-CAT-30 | Product card opens its detail page | IF-09; 02 §2 | Partial | Add a card-click navigation assertion to the UI plan. |
| FR-CAT-31 | Product detail page displays main information | IF-09; 02 §2 | Partial | Specify the required detail fields in the planned UI case. |
| FR-CAT-33 | Product detail quantity starts at 1 | None | Missing | Add the initial quantity value to the product-detail UI design. |
| FR-CAT-34 | Quantity cannot decrease below 1 | None | Missing | Add a minimum-quantity boundary case to the product-detail UI design. |
| FR-CAT-35 | Quantity increases with the plus control | None | Missing | Add a quantity-increment case to the product-detail UI design. |
| FR-CAT-36 | Out-of-stock detail disables quantity controls | IF-08–IF-09; 02 §2 | Partial | Add a product-detail assertion for disabled quantity controls when unavailable. |
| FR-CAT-39 | Cart addition uses selected quantity | 02 §2 | Partial | Add a cart-add interface and assert the selected quantity is sent. |
| FR-CAT-40 | Cart badge updates after successful addition | None | Missing | Add a UI design case for the post-addition badge count. |
| FR-CAT-41 | Out-of-stock product cannot be added to cart | None | Missing | Add an unavailable-product cart-action case to the UI design. |
| FR-CAT-42 | Successful cart addition shows confirmation | None | Missing | Add the success confirmation to the planned cart-add UI case. |
| FR-CHK-01 | Checkout displays four steps in order | None | Missing | Add the ordered checkout-stepper states to the UI design. |
| FR-CHK-02 | Cart table shows item, quantity, price, and line total | 02 §2 | Partial | Add a cart interface and specify the row fields in its contract test. |
| FR-CHK-03 | Cart displays an overall total | None | Missing | Add an overall-total assertion to the cart design. |
| FR-CHK-04 | Removing a cart item removes it and updates the total | 02 §2 | Partial | Add a cart-removal interface and assert the updated item list and total. |
| FR-CHK-05 | Cart offers sign-in or guest checkout | None | Missing | Add both checkout choices to the Cart-step UI design. |
| FR-CHK-06 | Checkout provides a sign-in option | None | Missing | Add a checkout sign-in control and its destination to the UI design. |
| FR-CHK-07 | Guest checkout requests email and names | None | Missing | Add the three guest identity fields to the checkout UI design. |
| FR-CHK-08 | Guest continuation confirms entered identity | None | Missing | Add the exact guest identity confirmation to the UI design. |
| FR-CHK-09 | Guest can proceed to Billing Address | None | Missing | Add the guest-to-billing navigation state to the UI design. |
| FR-CHK-10 | Billing address fields are required | None | Missing | Add the required address fields and API/UI coverage to the design. |
| FR-CHK-11 | Empty required address field blocks progression | None | Missing | Add a disabled-progression case for each required address field. |
| FR-CHK-17 | Payment requests use API-defined method values | IF-22 | Partial | List the allowed payment method values in the payment interface test plan. |
| FR-CHK-28 | Valid payment check returns 200 with a message | IF-22; 02 §§2, 4; ADR 0002 | Partial | Confirm message requiredness and assign the response assertion to the approved API plan [verify]. |
| FR-CHK-29 | Guest order returns invoice and checkout confirmation | IF-18; 02 §§2, 4; ADR 0002 | Partial | Add the UI confirmation assertion alongside the planned invoice response check. |
| FR-CHK-30 | Guest invoice includes all schema-required fields | IF-18; 02 §2; ADR 0002 | Partial | Enumerate required request fields in the interface contract test. |
| FR-CHK-31 | Cart quantity updates through the cart endpoint | 02 §2 | Partial | Add a cart-quantity interface and assign an API contract assertion. |
| FR-ACC-01 | Account overview displays customer-area navigation | None | Missing | Add the account overview route and navigation items to the UI design. |
| FR-ACC-02 | Favorites page displays saved products | IF-13; 02 §2 | Partial | Specify the visible favorite-product fields in the planned UI case. |
| FR-ACC-04 | Customer can remove a favorite product | 02 §2; ADR 0002 | Partial | Add a favorite-removal interface and its post-removal assertion. |
| FR-ACC-05 | Profile page displays customer profile fields | IF-03; 02 §2 | Partial | Enumerate the required visible profile fields in the planned UI case. |
| FR-ACC-06 | Profile updates use the documented user API | 02 §2; ADR 0002 | Partial | Add a profile-update interface with request and response assertions. |
| FR-ACC-07 | Password form displays fields and controls | None | Missing | Add the password-form controls to the account UI design. |
| FR-ACC-08 | New Password displays rules and strength states | None | Missing | Add each password rule and strength state to the UI design. |
| FR-ACC-09 | Password change submits documented fields | 02 §2; ADR 0002 | Partial | Add a change-password interface and request-field contract case. |
| FR-ACC-10 | Invoices page displays list and pagination | IF-16; 02 §2 | Partial | Specify invoice-list fields and pagination behavior in the UI plan. |
| FR-ACC-11 | Invoice details display recorded information | IF-19; 02 §2 | Partial | Specify invoice-detail fields in the planned UI assertions. |
| FR-ACC-15 | My Account routes require sign-in | None | Missing | Add route-guard and guest-redirect behavior to the architecture. |
| FR-CON-01 | Contact page displays the form controls | IF-20; 02 §4 | Partial | List the required contact controls in the planned UI case. |
| FR-CON-02 | Subject selector offers the specified options | None | Missing | Add the exact subject options to the contact-form design. |
| FR-CON-03 | Empty First name shows its required message | None | Missing | Add the exact First name validation message to the UI design. |
| FR-CON-04 | Empty Last name shows its required message | None | Missing | Add the exact Last name validation message to the UI design. |
| FR-CON-05 | Empty Email address shows its required message | None | Missing | Add the exact Email address validation message to the UI design. |
| FR-CON-06 | Empty Subject shows its required message | None | Missing | Add the exact Subject validation message to the UI design. |
| FR-CON-07 | Empty Message shows its required message | None | Missing | Add the exact Message validation message to the UI design. |
| FR-CON-08 | Unauthenticated contact submission requires email | IF-20; 02 §4 | Partial | Add an unauthenticated empty-email case and expected UI result to the plan. |
| FR-CON-09 | Send submits a valid contact request | IF-20; 02 §4 | Compliant | Assign the planned IF-20 submission assertion to B6. |
| FR-CON-10 | API limits Subject to 120 characters | IF-20; 02 §5 | Partial | Keep the rejection status [verify] and define the assertion after confirmation. |
| FR-CON-11 | API rejects Message over 250 characters | IF-20; 02 §5 | Partial | Keep the rejection status [verify] and define the assertion after confirmation. |
| FR-CON-12 | Contact form has separate First and Last name fields | None | Missing | Add the separate required name controls to the contact-form design. |
| FR-CON-13 | Contact form rejects email over API limit | IF-20; 02 §5 | Partial | Keep the rejection behavior [verify] and define the assertion after confirmation. |

P1 requirements reviewed: **83**.

## 2. Design elements not requested by a P1 requirement

- IF-15 (`GET /favorites/{favoriteId}`) and IF-17 (`POST /invoices`) are reserved interface entries with `none (gap)` traceability.
- IF-21 (admin message reply) and the admin-only endpoints in 02 §2 are outside the P1 requirements reviewed.
- IF-23 and the postcode lookup driver/dependency design in 02 §§1–2 support postcode requirements that are not P1.
- The TOTP operations, sales stream, refresh-token operation, and admin reports in 02 §2 have no P1 requirement mapping.
- Optional Planner, generator, and healer agents in ADR 0001 are tooling choices, not P1 requirements.

## 3. Count summary

| Status | Count |
|---|---:|
| Compliant | 4 |
| Partial | 50 |
| Missing | 28 |
| Conflict | 1 |
| **Total P1 requirements** | **83** |
