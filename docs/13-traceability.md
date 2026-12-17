# Requirement Traceability

**P1 coverage:** 87 unique P1 requirements; 36 with at least one automated test citing the requirement (41.4%; 36/87).

**P1 traceability:** 87 of 87 P1 requirements traced to test cases and a status; 36 of 87 have an automated test; 51 are manual or blocked (see docs/14).

Rows are derived from `docs/10-test-cases.csv`; acceptance scenarios are taken from `docs/09-acceptance/*.feature`; automated test paths come from Playwright test or describe titles. Statuses use only results recorded in `docs/11-execution-report.md`. `Passed` means at least one explicitly reported test for the requirement passed; it does not assert that every mapped test file passed. `Passed locally; excluded from CI` means a mapped test passed in the recorded local full run but is excluded from the CI run by a tag. `Known defect` means a mapped test is tagged `@known-defect` and fails. A requirement can repeat when separate test cases have different recorded outcomes. `Blocked` means an automated test file cites the requirement but no per-test result is recorded for that row; no pass is inferred. `Not automated` means no automated test file cites the requirement.

| Requirement ID | Acceptance scenario | Test case IDs | Automated test | Status |
|---|---|---|---|---|
| API-04 | none | TC-098, TC-099, TC-100, TC-101, TC-102, TC-103, TC-104, TC-105, TC-106, TC-107, TC-109, TC-110, TC-111, TC-112, TC-113, TC-114, TC-115, TC-116, TC-117 | `tests/api/product-list.spec.js` | Passed |
| API-04 | none | TC-108 | `tests/api/product-list.spec.js` | Known defect |
| API-05 | none | TC-118, TC-119 | `tests/api/product-detail.spec.js` | Passed |
| FR-ACC-01 | my-account.feature: Account overview navigation | TC-074 | none | Not automated |
| FR-ACC-02 | my-account.feature: Favorites list contents | TC-075 | none | Not automated |
| FR-ACC-03 | my-account.feature: Add a favorite | TC-076 | none | Not automated |
| FR-ACC-04 | my-account.feature: Remove a favorite | TC-077 | none | Not automated |
| FR-ACC-05 | my-account.feature: Profile fields | TC-078 | none | Not automated |
| FR-ACC-06 | my-account.feature: Update profile | TC-079 | none | Not automated |
| FR-ACC-07 | my-account.feature: Password form controls | TC-080 | none | Not automated |
| FR-ACC-08 | my-account.feature: Password rules and strength states | TC-081 | none | Not automated |
| FR-ACC-09 | my-account.feature: Change password | TC-082 | none | Not automated |
| FR-ACC-10 | my-account.feature: Invoice list and pagination | TC-083 | none | Not automated |
| FR-ACC-11 | my-account.feature: Invoice details | TC-084 | none | Not automated |
| FR-ACC-12 | my-account.feature: Download invoice PDF | TC-085 | none | Not automated |
| FR-ACC-13 | my-account.feature: Messages empty state | TC-086 | none | Not automated |
| FR-ACC-14 | my-account.feature: Message detail | TC-087 | none | Not automated |
| FR-ACC-15 | my-account.feature: Guest account routes redirect to login | TC-088 | `tests/ui/checkout-and-account.spec.js` | Passed locally; excluded from CI (@known-defect) |
| FR-AUTH-01 | login.feature: Registered customer login<br>login.feature: Valid login transition from guest state | TC-001, TC-129 | `tests/ui/e2e/journey.spec.js` | Passed locally; excluded from CI (@known-defect) |
| FR-AUTH-02 | login.feature: Empty login fields | TC-002 | `tests/ui/login.spec.js` | Passed |
| FR-AUTH-03 | login.feature: Empty login fields | TC-002 | `tests/ui/login.spec.js` | Passed |
| FR-AUTH-04 | login.feature: Wrong or unregistered login credentials<br>login.feature: Invalid credentials preserve guest state | TC-004, TC-127, TC-128 | `tests/api/login-invalid.spec.js`<br>`tests/ui/login.spec.js` | Passed |
| FR-AUTH-05 | login.feature: Disabled account login | TC-005 | none | Not automated |
| FR-AUTH-06 | login.feature: Locked account login | TC-006 | none | Not automated |
| FR-AUTH-07 | login.feature: Malformed login email | TC-003 | none | Not automated |
| FR-AUTH-08 | login.feature: Login registration and recovery links | TC-007 | `tests/ui/login.spec.js` | Passed |
| FR-AUTH-09 | login.feature: Login registration and recovery links | TC-007 | `tests/ui/login.spec.js` | Passed |
| FR-AUTH-10 | login.feature: Password recovery with registered email | TC-009 | none | Not automated |
| FR-AUTH-11 | login.feature: Password recovery empty email | TC-008 | `tests/ui/login.spec.js` | Passed |
| FR-AUTH-12 | login.feature: Password recovery with registered email | TC-009 | none | Not automated |
| FR-AUTH-13 | login.feature: Registration name boundaries<br>login.feature: Empty registration required fields | TC-010, TC-012 | none | Not automated |
| FR-AUTH-14 | login.feature: Registration name boundaries<br>login.feature: Empty registration required fields | TC-010, TC-012 | none | Not automated |
| FR-AUTH-15 | login.feature: Registration date of birth and malformed format | TC-011 | none | Not automated |
| FR-AUTH-16 | login.feature: Registration date of birth and malformed format<br>login.feature: Empty registration required fields | TC-011, TC-012 | none | Not automated |
| FR-AUTH-17 | login.feature: Empty registration required fields<br>login.feature: Registration address and phone boundaries | TC-012, TC-013 | none | Not automated |
| FR-AUTH-18 | login.feature: Empty registration required fields<br>login.feature: Registration address and phone boundaries | TC-012, TC-013 | none | Not automated |
| FR-AUTH-19 | login.feature: Empty registration required fields<br>login.feature: Registration address and phone boundaries | TC-012, TC-013 | none | Not automated |
| FR-AUTH-20 | login.feature: Empty registration required fields<br>login.feature: Registration address and phone boundaries | TC-012, TC-013 | none | Not automated |
| FR-AUTH-21 | login.feature: Empty registration required fields<br>login.feature: Registration address and phone boundaries | TC-012, TC-013 | none | Not automated |
| FR-AUTH-22 | login.feature: Empty registration required fields<br>login.feature: Registration address and phone boundaries | TC-012, TC-013 | none | Not automated |
| FR-AUTH-23 | login.feature: Empty registration required fields<br>login.feature: Registration address and phone boundaries | TC-012, TC-013 | none | Not automated |
| FR-AUTH-24 | login.feature: Empty registration required fields<br>login.feature: Registration email boundaries and duplicate email | TC-012, TC-014 | none | Not automated |
| FR-AUTH-25 | login.feature: Registration email boundaries and duplicate email | TC-014 | none | Not automated |
| FR-AUTH-26 | login.feature: Empty registration required fields<br>login.feature: Registration password rules and UI/API length conflict | TC-012, TC-015 | none | Not automated |
| FR-AUTH-27 | login.feature: Empty registration required fields<br>login.feature: Registration password rules and UI/API length conflict | TC-012, TC-015 | none | Not automated |
| FR-AUTH-28 | login.feature: Registration password rules and UI/API length conflict | TC-015 | none | Not automated |
| FR-AUTH-29 | login.feature: Successful customer registration | TC-016 | none | Not automated |
| FR-CAT-01 | catalog.feature: Home catalog and card data | TC-017, TC-098 | `tests/api/product-list.spec.js`<br>`tests/ui/catalog.spec.js`<br>`tests/ui/home-page.spec.js` | Passed |
| FR-CAT-02 | catalog.feature: Main category navigation | TC-018, TC-124 | `tests/api/categories-brands.spec.js`<br>`tests/ui/catalog.spec.js` | Passed |
| FR-CAT-03 | catalog.feature: Special Tools navigation | TC-019 | `tests/ui/catalog-filters.spec.js` | Passed |
| FR-CAT-04 | catalog.feature: Rentals listing | TC-020, TC-101, TC-102, TC-114, TC-117 | `tests/api/product-list.spec.js`<br>`tests/ui/catalog-filters.spec.js` | Passed |
| FR-CAT-05 | catalog.feature: Name sort orders | TC-021, TC-106 | `tests/api/product-list.spec.js`<br>`tests/ui/catalog-filters.spec.js` | Passed |
| FR-CAT-06 | catalog.feature: Name sort orders | TC-021, TC-107 | `tests/api/product-list.spec.js`<br>`tests/ui/catalog-filters.spec.js` | Passed |
| FR-CAT-07 | catalog.feature: Price sort orders | TC-022 | `tests/ui/catalog-filters.spec.js` | Passed locally; excluded from CI (@flaky-risk) |
| FR-CAT-07 | catalog.feature: Price sort orders | TC-108 | `tests/api/product-list.spec.js` | Known defect |
| FR-CAT-08 | catalog.feature: Price sort orders | TC-022 | `tests/ui/catalog-filters.spec.js` | Passed locally; excluded from CI (@flaky-risk) |
| FR-CAT-08 | catalog.feature: Price sort orders | TC-109, TC-117 | `tests/api/product-list.spec.js` | Passed locally; excluded from CI (@known-defect) |
| FR-CAT-09 | catalog.feature: CO₂ sort orders | TC-023 | none | Not automated |
| FR-CAT-10 | catalog.feature: CO₂ sort orders | TC-023 | none | Not automated |
| FR-CAT-11 | catalog.feature: Default sort reset | TC-024 | `tests/ui/catalog-filters.spec.js` | Passed locally; excluded from CI (@flaky-risk) |
| FR-CAT-12 | catalog.feature: Price range boundaries | TC-025, TC-105 | `tests/api/product-list.spec.js`<br>`tests/ui/catalog-filters.spec.js` | Passed |
| FR-CAT-13 | catalog.feature: Default price range | TC-026, TC-104 | `tests/api/product-list.spec.js`<br>`tests/ui/catalog.spec.js` | Passed |
| FR-CAT-14 | catalog.feature: Default price range | TC-026, TC-104 | `tests/api/product-list.spec.js`<br>`tests/ui/catalog.spec.js` | Passed |
| FR-CAT-15 | catalog.feature: Search matching products | TC-027, TC-120, TC-121, TC-122, TC-123 | `tests/api/product-search.spec.js`<br>`tests/ui/catalog.spec.js` | Passed |
| FR-CAT-16 | catalog.feature: Clear search | TC-028 | `tests/ui/catalog.spec.js` | Passed |
| FR-CAT-17 | catalog.feature: No-results search state | TC-029 | `tests/ui/catalog.spec.js` | Passed |
| FR-CAT-18 | catalog.feature: Category checkbox filters | TC-030, TC-100, TC-113, TC-116, TC-124 | `tests/api/categories-brands.spec.js`<br>`tests/api/product-list.spec.js` | Passed |
| FR-CAT-19 | catalog.feature: Category checkbox filters | TC-030, TC-124 | `tests/api/categories-brands.spec.js` | Passed |
| FR-CAT-20 | catalog.feature: Category checkbox filters | TC-030, TC-124 | `tests/api/categories-brands.spec.js` | Passed |
| FR-CAT-22 | catalog.feature: Brand filters | TC-031, TC-099, TC-112, TC-116, TC-125 | `tests/api/categories-brands.spec.js`<br>`tests/api/product-list.spec.js` | Passed |
| FR-CAT-23 | catalog.feature: Brand filters | TC-031, TC-125 | `tests/api/categories-brands.spec.js` | Passed |
| FR-CAT-24 | catalog.feature: Eco-friendly filter | TC-032 | none | Not automated |
| FR-CAT-26 | catalog.feature: Numbered and next pagination | TC-033 | `tests/ui/catalog.spec.js` | Passed |
| FR-CAT-26 | catalog.feature: Numbered and next pagination | TC-110, TC-111, TC-114, TC-115, TC-117 | `tests/api/product-list.spec.js` | Passed |
| FR-CAT-27 | catalog.feature: Pagination boundaries | TC-034 | none | Not automated |
| FR-CAT-28 | catalog.feature: Home catalog and card data | TC-017 | `tests/ui/catalog.spec.js` | Passed |
| FR-CAT-29 | catalog.feature: Home catalog and card data | TC-017 | `tests/ui/catalog.spec.js` | Passed |
| FR-CAT-30 | product-details.feature: Product card navigation | TC-035, TC-118 | `tests/api/product-detail.spec.js`<br>`tests/ui/e2e/journey.spec.js`<br>`tests/ui/product-details.spec.js` | Passed |
| FR-CAT-31 | product-details.feature: Main product information | TC-036 | `tests/ui/product-details.spec.js` | Passed |
| FR-CAT-32 | product-details.feature: Specifications table | TC-037 | `tests/ui/product-details-more.spec.js` | Passed |
| FR-CAT-33 | product-details.feature: Quantity initial and decrease boundary | TC-038 | `tests/ui/product-details.spec.js` | Passed |
| FR-CAT-34 | product-details.feature: Quantity initial and decrease boundary | TC-038 | `tests/ui/product-details.spec.js` | Passed |
| FR-CAT-35 | product-details.feature: Quantity increase | TC-039 | `tests/ui/product-details.spec.js` | Passed |
| FR-CAT-36 | product-details.feature: Out-of-stock unavailable controls | TC-040 | `tests/ui/product-details.spec.js` | Passed |
| FR-CAT-37 | product-details.feature: Out-of-stock social controls | TC-041 | `tests/ui/product-details-more.spec.js` | Passed |
| FR-CAT-38 | product-details.feature: Related products | TC-042, TC-126 | `tests/api/product-detail.spec.js`<br>`tests/ui/product-details-more.spec.js` | Passed |
| FR-CAT-39 | product-details.feature: Selected quantity added to cart | TC-043 | none | Not automated |
| FR-CAT-40 | product-details.feature: Cart item-count badge | TC-044 | none | Not automated |
| FR-CAT-41 | product-details.feature: Out-of-stock unavailable controls | TC-040 | `tests/ui/product-details.spec.js` | Passed |
| FR-CAT-42 | product-details.feature: Cart addition confirmation toast | TC-045 | none | Not automated |
| FR-CHK-01 | cart-checkout.feature: Checkout stepper order | TC-046 | `tests/ui/checkout-and-account.spec.js`<br>`tests/ui/e2e/data-isolation.spec.js`<br>`tests/ui/e2e/journey.spec.js` | Passed |
| FR-CHK-02 | cart-checkout.feature: Cart item table | TC-047 | none | Not automated |
| FR-CHK-03 | cart-checkout.feature: Cart overall total | TC-048 | none | Not automated |
| FR-CHK-04 | cart-checkout.feature: Remove cart item | TC-049 | none | Not automated |
| FR-CHK-05 | cart-checkout.feature: Proceed to Sign in or Guest | TC-050 | none | Not automated |
| FR-CHK-06 | cart-checkout.feature: Sign in option | TC-051 | `tests/ui/e2e/journey.spec.js` | Passed locally; excluded from CI (@known-defect) |
| FR-CHK-07 | cart-checkout.feature: Guest required fields | TC-052 | none | Not automated |
| FR-CHK-08 | cart-checkout.feature: Guest identity confirmation | TC-053 | none | Not automated |
| FR-CHK-09 | cart-checkout.feature: Guest proceeds to Billing Address | TC-054 | none | Not automated |
| FR-CHK-10 | cart-checkout.feature: Required billing address fields | TC-055 | none | Not automated |
| FR-CHK-11 | cart-checkout.feature: Billing progression disabled | TC-056 | none | Not automated |
| FR-CHK-12 | cart-checkout.feature: Postcode lookup request fields | TC-057 | none | Not automated |
| FR-CHK-13 | cart-checkout.feature: Country length boundary | TC-058 | none | Not automated |
| FR-CHK-14 | cart-checkout.feature: Postcode length boundary | TC-059 | none | Not automated |
| FR-CHK-15 | cart-checkout.feature: Optional house number boundary | TC-060 | none | Not automated |
| FR-CHK-16 | cart-checkout.feature: Lookup population | TC-061 | none | Not automated |
| FR-CHK-17 | cart-checkout.feature: Payment method allowlist | TC-062 | none | Not automated |
| FR-CHK-18 | cart-checkout.feature: Bank Transfer fields | TC-063 | none | Not automated |
| FR-CHK-19 | cart-checkout.feature: Bank Transfer enablement | TC-064 | none | Not automated |
| FR-CHK-20 | cart-checkout.feature: Cash on Delivery | TC-065 | none | Not automated |
| FR-CHK-21 | cart-checkout.feature: Credit Card fields | TC-066 | none | Not automated |
| FR-CHK-22 | cart-checkout.feature: Credit Card format helpers | TC-067 | none | Not automated |
| FR-CHK-23 | cart-checkout.feature: Credit Card payment checking | TC-068 | none | Not automated |
| FR-CHK-24 | cart-checkout.feature: Buy Now Pay Later choices | TC-069 | none | Not automated |
| FR-CHK-25 | cart-checkout.feature: Buy Now Pay Later enablement | TC-070 | none | Not automated |
| FR-CHK-26 | cart-checkout.feature: Gift Card fields and formats | TC-071, TC-130, TC-131 | none | Not automated |
| FR-CHK-27 | cart-checkout.feature: Gift Card enablement | TC-072 | none | Not automated |
| FR-CHK-28 | none | TC-132 | none | Not automated |
| FR-CHK-29 | none | TC-133 | none | Not automated |
| FR-CHK-30 | none | TC-134 | none | Not automated |
| FR-CHK-31 | cart-checkout.feature: Cart quantity endpoint | TC-073 | none | Not automated |
| FR-CON-01 | contact.feature: Contact form controls and separate required names | TC-089 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-02 | contact.feature: Subject options | TC-090 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-03 | contact.feature: Empty form required-field validation | TC-091 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-04 | contact.feature: Empty form required-field validation | TC-091 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-05 | contact.feature: Empty form required-field validation | TC-091 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-06 | contact.feature: Empty form required-field validation | TC-091 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-07 | contact.feature: Empty form required-field validation | TC-091 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-08 | contact.feature: Guest submission requires an email address | TC-092 | none | Not automated |
| FR-CON-09 | contact.feature: Send contact request | TC-093 | none | Not automated |
| FR-CON-10 | contact.feature: API Subject maximum length rejection | TC-094 | none | Not automated |
| FR-CON-11 | contact.feature: API Message maximum length rejection | TC-095 | none | Not automated |
| FR-CON-12 | contact.feature: Contact form controls and separate required names | TC-089 | `tests/ui/contact.spec.js` | Passed |
| FR-CON-13 | contact.feature: API Email maximum length rejection | TC-096 | none | Not automated |
| FR-CON-14 | contact.feature: Attachment file-rule text | TC-097 | `tests/ui/contact.spec.js` | Passed |