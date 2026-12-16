## Test plan overview

### Scope (source: docs/01-srs.md sections 1 and 2)

In scope are the six SRS areas: Login and registration, Product catalog, Product details, Cart and checkout, My account, and Contact Us. The admin panel is out of scope.

### Approach (source: docs/07-qa-strategy.md section 2)

Use Playwright Test in JavaScript for UI tests, test documented API endpoints, run one accessibility smoke test with axe, and isolate test data using the team's own account.

### Test levels (source: docs/07-qa-strategy.md section 2)

UI, API, and accessibility.

### Environments (source: docs/01-srs.md section 2)

Test the public Toolshop site and API in Chromium, Firefox, and WebKit. Do not write shared demo data.

### Schedule

Complete phases in order: B2 acceptance scenarios, B3 test cases, B4 review, B5 setup, B6 automation, B7 CI, B8 three runs, B9 defects, B10 traceability, and B11 summary. No calendar dates.

### Roles

One student is the author. AI tools are drafting aids. The instructor is the approver for scope and payment/order submission.

### Risks and mitigations (source: docs/07-qa-strategy.md section 1)

- R-01: Use only a team-created account and owned test data; avoid shared demo accounts; clean up only through documented operations.
- R-02: Restrict recovery checks to the team's dedicated account and confirm the test setup before executing them.
- R-03: Keep UI and API expectations separate; do not mark the shared rule compliant until the conflict is resolved [verify].
- R-04: Mark rejection assertions [verify]; confirm the contract before asserting a rejection status or body.
- R-05: Do not submit payment or an order before instructor approval; then use dedicated account and test values and record the result.
- R-06: Confirm the expected empty-cart behavior before classifying it; preserve the console evidence and avoid treating the candidate as a confirmed failure.
- R-07: Resolve scope with the instructor before designing an admin-dependent test or reporting the requirement as covered [verify].
- R-08: Keep lookup assertions focused on documented query fields; confirm the provider and use an approved deterministic test setup if available [verify].

### Entry, exit and suspension criteria (source: docs/07-qa-strategy.md section 3)

#### Entry criteria

- All **83 of 83 P1 SRS requirements** [verify] have a planned test-case reference, expected result, and traceable SRS ID before execution begins.
- The test plan identifies the owner and cleanup method for every state-changing case; **0** cases may write to shared demo accounts. Use only a team-created account and test data.
- The three required browser engines—Chromium, Firefox, and WebKit—are available for the NFR-04 compatibility run.
- Payment checking and order submission remain blocked until instructor approval (FR-CHK-28–FR-CHK-30).
- The unresolved password minimum, contact rejection behavior, admin CO2 scope, and checkout candidate have a recorded disposition or remain explicitly marked [verify].

#### Exit criteria

- **100%** of planned P1 cases pass in **3 consecutive complete runs** in Chromium, Firefox, and WebKit, with **0** open P1 defects. This is a proposed release gate beyond the SRS NFR thresholds [verify].
- NFR-01: main-content navigation P95 is at most **3 seconds** over **30 runs per route**.
- NFR-02: API response P95 is at most **2 seconds** over **100 requests per endpoint**; run state-changing operations only in an isolated environment.
- NFR-04: planned smoke coverage completes in all **3 browser engines**.
- NFR-05: **0** horizontal-overflow failures across **18 viewport/browser combinations** (**6** viewport widths in **3** engines).
- NFR-06: **0** critical or serious automated accessibility violations on these proposed core pages [verify]: home/catalog, product detail, login and registration, checkout, account, and contact.
- NFR-07: **100%** of the interactive controls on those pages pass the keyboard-access criteria. The proposed inventory [verify] includes navigation, catalog search/filter/sort/pagination, quantity and cart controls, authentication and registration fields, checkout controls, account controls, and contact-form controls.
- NFR-08: form feedback appears within **1 second** of the defined validation trigger.
- NFR-12: both web and API origins negotiate TLS **1.2 or higher**.
- NFR-03, NFR-09, NFR-10, and NFR-11 remain deferred from the exit decision unless the instructor approves and the required monitoring or isolated infrastructure is available [verify].

#### Suspension criteria

- Suspend shared-data or account-state work for R-01 until team-owned data and a confirmed cleanup method are available [verify].
- Suspend password-recovery execution for R-02 until it is restricted to the team's dedicated account [verify].
- Suspend password-rule and cross-layer compliance decisions for R-03 until the conflict is resolved [verify].
- Suspend contact over-limit rejection assertions for R-04 until the rejection contract is confirmed [verify].
- Suspend payment checking and order submission for R-05 until instructor approval is recorded [verify].
- Suspend classification of the checkout candidate for R-06 until empty-cart behavior is confirmed [verify].
- Suspend admin-dependent CO2 scope testing for R-07 until the instructor resolves scope [verify].
- Suspend postcode-lookup assertions for R-08 until the provider and approved deterministic test setup are confirmed [verify].

### Deliverables

Repository files for B1 to B11 as named in the brief: `docs/01-srs.md`, `docs/09-acceptance/`, `docs/10-test-cases.csv`, `docs/06-compliance-review.md`, `docs/05-adr/`, `tests/ui/`, `tests/api/`, `.github/workflows/`, `docs/12-defect-summary.md`, `docs/08-test-plan.md`, and `docs/11-summary.md`.

## Login and registration

### Scenario login-registration.1: Registered customer login
- **SRS IDs:** FR-AUTH-01
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** the team's test account
- **Steps:**
  1. Open `/auth/login` and enter the team's registered email and password → the form accepts the credentials.
  2. Select `Login` → expected: `Sign in` is replaced by the authenticated user dropdown and `POST /users/login` returns `200` with `access_token`, `token_type` = `Bearer` and `expires_in`.
- **Assertions:** `Sign in` is replaced by the authenticated user dropdown.
- **Edge cases:** Valid registered customer credentials only.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires a valid team account and successful login.

### Scenario login-registration.2: Empty login fields
- **SRS IDs:** FR-AUTH-02, FR-AUTH-03
- **Priority:** P1
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/login` and leave both fields empty → select `Login` → the form shows `Email is required` and `Password is required`.
- **Assertions:** Both exact required-field messages are visible after one empty submission.
- **Edge cases:** Empty email and empty password in the same submission.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.3: Malformed login email
- **SRS IDs:** FR-AUTH-07
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Enter a clearly malformed, non-personal email on `/auth/login` and select `Login` → expected: login is rejected and no token is issued; [verify: malformed-email message not confirmed].
- **Assertions:** Login is rejected and no token is issued.
- **Edge cases:** Email not in valid email format.
- **Status:** [verify: malformed-email message not confirmed]
- **Automation:** @manual
- **Manual reason:** Expected malformed-email message not yet confirmed in the browser.

### Scenario login-registration.3a: Wrong or unregistered login credentials
- **SRS IDs:** FR-AUTH-04
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Enter clearly invalid, non-personal credentials and select `Login` → expected: the form shows `Invalid email or password` and no token is issued.
- **Assertions:** Invalid credentials are rejected and no token is issued.
- **Edge cases:** Wrong password or unregistered email.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.3b: Disabled account login
- **SRS IDs:** FR-AUTH-05
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** isolated disabled-account test setup; no shared demo account
- **Steps:**
  1. Call `POST /users/login` for a disabled account → expected: API returns `403` and no token is issued.
- **Assertions:** The login API rejects the disabled account without issuing a token.
- **Edge cases:** Disabled account.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires access to a protected disabled-account setup.

### Scenario login-registration.3c: Locked account login
- **SRS IDs:** FR-AUTH-06
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** isolated locked-account test setup; no shared demo account
- **Steps:**
  1. Call `POST /users/login` for an account locked after too many failed attempts → expected: API returns `423` and no token is issued.
- **Assertions:** The login API rejects the locked account without issuing a token.
- **Edge cases:** Account locked after repeated failures.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires access to a protected locked-account setup.

### Scenario login-registration.4: Login registration and recovery links
- **SRS IDs:** FR-AUTH-08, FR-AUTH-09
- **Priority:** P2
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/login` and select `Register your account` → expected: the app navigates to `/auth/register`.
  2. Return to `/auth/login` and select `Forgot your Password?` → expected: the app navigates to `/auth/forgot-password`.
- **Assertions:** Selecting `Register your account` navigates to `/auth/register`; selecting `Forgot your Password?` navigates to `/auth/forgot-password`.
- **Edge cases:** Direct navigation state and browser history are not required.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.5: Password recovery empty email
- **SRS IDs:** FR-AUTH-11
- **Priority:** P1
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/forgot-password` and leave Email empty → select `Set New Password` → the form shows `Email is required`.
- **Assertions:** The exact required-field message is visible after an empty submission.
- **Edge cases:** Empty email only.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.6: Password recovery with registered email
- **SRS IDs:** FR-AUTH-10, FR-AUTH-12
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-02
- **Preconditions:** the team's test account
- **Steps:**
  1. Call `POST /users/forgot-password` with the team's registered email → expected: API `200`.
  2. Confirm the team's dedicated account password becomes `welcome02` only after successful recovery → expected: the account password is set to `welcome02`.
  3. Do not perform this recovery against a shared demo account or any account outside the team's dedicated test setup.
- **Assertions:** Recovery succeeds only for the owned account and the fixed reset behavior matches FR-AUTH-12.
- **Edge cases:** Registered email success and no use of shared accounts.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Successful recovery changes the team's test account password.

### Scenario login-registration.7: Registration name boundaries
- **SRS IDs:** FR-AUTH-13, FR-AUTH-14
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** isolated registration test data
- **Steps:**
  1. Submit `POST /users/register` with otherwise valid data and a first name of 1 or 40 characters → expected: the request is not rejected for first name.
  2. Submit `POST /users/register` with otherwise valid data and a first name of 0 or 41 characters → expected: `422`.
  3. Submit `POST /users/register` with otherwise valid data and a last name of 1 or 20 characters → expected: accepted for last name.
  4. Submit `POST /users/register` with otherwise valid data and a last name of 0 or 21 characters → expected: `422`.
- **Assertions:** Name boundaries match the documented lengths and no write occurs outside isolated test setup.
- **Edge cases:** First name 1/40/0/41 characters; last name 1/20/0/21 characters.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Boundary cases include valid registration requests that can create accounts.

### Scenario login-registration.8: Registration date of birth and malformed format
- **SRS IDs:** FR-AUTH-15, FR-AUTH-16
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** guest/fresh state for UI validation; isolated API test data for age boundaries
- **Steps:**
  1. Submit a DOB not in `YYYY-MM-DD` format → expected: `Please enter a valid date in YYYY-MM-DD format.`.
  2. Submit `POST /users/register` with DOB exactly 18 or exactly 75 years ago → expected: accepted for the age rule.
  3. Submit `POST /users/register` with DOB less than 18 or more than 75 years ago → expected: `422`.
- **Assertions:** The form shows the specified message for malformed dates; the API accepts the documented age boundaries and rejects out-of-range ages.
- **Edge cases:** Exactly 18 years, exactly 75 years, below 18, above 75, malformed format.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Accepted age-boundary API cases can create accounts.

### Scenario login-registration.9: Empty registration required fields
- **SRS IDs:** FR-AUTH-13, FR-AUTH-14, FR-AUTH-16, FR-AUTH-17, FR-AUTH-18, FR-AUTH-19, FR-AUTH-20, FR-AUTH-21, FR-AUTH-22, FR-AUTH-23, FR-AUTH-24, FR-AUTH-26, FR-AUTH-27
- **Priority:** P1
- **Tags:** @smoke | @regression
- **Risk:** R-03
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/register` and select `Register` with all fields empty → expected: required-field messages appear for first name, last name, DOB, country, postcode, house number, street, city, state, phone, email, and password.
- **Assertions:** Expected empty-submit messages include `First name is required`, `Last name is required`, `Please enter a valid date in YYYY-MM-DD format.`, `Country is required`, `Postcode is required`, `House number is required`, `Street is required`, `City is required`, `State is required`, `Phone is required.`, `Email is required`, and `Password is required`.
  - Messages listed are expected values from docs/evidence/feature-inventory.md, not observed in this run.
- **Edge cases:** Empty values for every required field.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.10: Registration address and phone boundaries
- **SRS IDs:** FR-AUTH-17, FR-AUTH-18, FR-AUTH-19, FR-AUTH-20, FR-AUTH-21, FR-AUTH-22, FR-AUTH-23
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** isolated registration test data
- **Steps:**
  1. Submit `POST /users/register` with empty or over-limit address/phone values as separate API cases → expected: empty street, house number, postal code, city, state, country, and phone values are rejected; 71-character street, 11-character house number, 11-character postal code, 41-character city/state/country, and 25-character phone return `422`.
- **Assertions:** Each over-limit and empty value is rejected according to the documented `422` boundary rules.
- **Edge cases:** Street 70/71; house number 10/11; postal code 10/11; city/state/country 40/41; phone 24/25.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Registration boundary requests are not sent by the planner; they are deferred to the B6 API tests against the team's isolated setup.

### Scenario login-registration.11: Registration email boundaries and duplicate email
- **SRS IDs:** FR-AUTH-24, FR-AUTH-25
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** isolated registration test data
- **Steps:**
  1. Submit `POST /users/register` with otherwise valid data and a well-formed email of 256 characters or fewer → expected: email accepted.
  2. Submit `POST /users/register` with an empty, malformed, or 257-character email → expected: `422`.
  3. Submit `POST /users/register` with an email already used by an account → expected: API `409` and no duplicate account.
- **Assertions:** Email format and length are enforced and duplicate registration is prevented.
- **Edge cases:** Empty; malformed; 256-character; 257-character; already registered.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Registration boundary requests are not sent by the planner; they are deferred to the B6 API tests against the team's isolated setup.

### Scenario login-registration.12: Registration password rules and UI/API length conflict
- **SRS IDs:** FR-AUTH-26, FR-AUTH-27, FR-AUTH-28
- **Priority:** P1
- **Tags:** @critical | @flaky-risk
- **Risk:** R-03
- **Preconditions:** isolated UI/API validation; no successful account creation
- **Steps:**
  1. Submit `POST /users/register` with a 7-character password or an 8-character password missing an uppercase letter, lowercase letter, number, or symbol → expected: the request is rejected.
  2. Submit `POST /users/register` with an 8-character password containing all four character types → expected: the length and character checks pass.
  3. Compare the `/auth/register` form and `POST /users/register` using a 6-character password → expected: both enforce the same minimum length; [verify: the UI/API minimum-length conflict is unresolved].
- **Assertions:** Documents the password-length conflict [verify].
- **Edge cases:** 6/7/8 characters; missing uppercase, lowercase, number, or symbol.
- **Status:** [verify: the UI/API minimum-length conflict is unresolved (R-03)]
- **Automation:** @manual
- **Manual reason:** Full registration-form submission with a 6-character password is needed to confirm the UI/API conflict; no valid account is created.

### Scenario login-registration.13: Successful customer registration
- **SRS IDs:** FR-AUTH-29
- **Priority:** P1
- **Tags:** @critical | @smoke
- **Risk:** R-01
- **Preconditions:** isolated team-owned registration data
- **Steps:**
  1. Call `POST /users/register` with valid `first_name`, `last_name`, `dob`, `email`, and `password` → expected: API `201` and one customer account is created.
- **Assertions:** The successful write occurs only in the isolated team-owned setup and returns `201`.
- **Edge cases:** Minimum required fields and valid field formats.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Successful registration creates an account.

### Scenario login-registration.14: Invalid credentials preserve guest state
- **SRS IDs:** FR-AUTH-04
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** UI
- **Technique:** state transition
- **Test data:** invalid@example.invalid and invalid-non-personal-value; one invalid attempt only
- **Preconditions:** Guest on `/auth/login`
- **Steps:**
  1. Submit the obviously invalid, non-personal credentials → expected: the form shows `Invalid email or password` and the user remains a guest with no token issued.
- **Assertions:** The exact invalid-credentials message is visible; the user remains a guest and no token is issued.
- **Edge cases:** One invalid attempt; do not trigger account-lock behavior.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.15: Valid login transition from guest state
- **SRS IDs:** FR-AUTH-01
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Type:** UI
- **Technique:** state transition
- **Test data:** TEST_USER_EMAIL and TEST_USER_PASSWORD variable names only
- **Preconditions:** Guest state; the team's test account is available through the approved variables
- **Steps:**
  1. Open `/auth/login` and enter TEST_USER_EMAIL and TEST_USER_PASSWORD → the form accepts the credentials.
  2. Select `Login` → expected: `Sign in` is replaced by the authenticated user dropdown and `POST /users/login` returns `200` with `access_token`, `token_type` = `Bearer` and `expires_in`.
- **Assertions:** `Sign in` is replaced by the authenticated user dropdown.
- **Edge cases:** Valid registered-customer credentials from the guest state.
- **Status:** planned
- **Automation:** @automated

**Not covered (and why):**
- Login success, invalid credential API outcomes, disabled/locked accounts, and successful registration API writes require valid or stateful test setup and are not executed.
- Password-recovery API success/reset behavior is state-changing and restricted to the team's dedicated account, so it is planned but not executed.
- Registration over-limit, duplicate-email, DOB-age, name, address, phone, and password API boundaries require isolated API submissions or account writes and are planned rather than executed.

## Product catalog

### Scenario product-catalog.1: Home catalog and card data
- **SRS IDs:** FR-CAT-01, FR-CAT-28, FR-CAT-29
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/` → expected: product cards are displayed.
  2. Observe the catalog cards → expected: each card shows name, price and CO₂ rating.
  3. Observe `Long Nose Pliers` → expected: `Out of stock` is displayed.
- **Assertions:** The home page showed product cards, including name, price and CO₂ rating; `Long Nose Pliers` showed `Out of stock`.
- **Edge cases:** In-stock and out-of-stock cards are both present.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.2: Main category navigation
- **SRS IDs:** FR-CAT-02
- **Priority:** P1
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open Categories and select `Hand Tools` → expected: `/category/hand-tools` is displayed.
  2. Open Categories and select `Power Tools` → expected: `/category/power-tools` is displayed.
  3. Open Categories and select `Other` → expected: `/category/other` is displayed.
- **Assertions:** Each selected category navigation opens its corresponding `/category/{slug}` page.
- **Edge cases:** Hand Tools, Power Tools and Other slugs.
- **Status:** [verify: Hand Tools was confirmed; Power Tools and Other navigation were not confirmed in this browser run]
- **Automation:** @automated

### Scenario product-catalog.3: Special Tools navigation
- **SRS IDs:** FR-CAT-03
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/category/special-tools` from Categories → expected: the Special Tools catalog page is displayed.
- **Assertions:** The observed heading was `Category: Special Tools` and the page showed `There are no products found.`
- **Edge cases:** Empty Special Tools category result.
- **Status:** observed (docs/evidence/a7-results.md: `Category: Special Tools`; `There are no products found.`)
- **Automation:** @automated

### Scenario product-catalog.4: Rentals listing
- **SRS IDs:** FR-CAT-04
- **Priority:** P2
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/rentals` → expected: the excavator, bulldozer and crane rental listing is displayed.
- **Assertions:** The browser displayed headings for `Excavator`, `Bulldozer` and `Crane`.
- **Edge cases:** All three rental products present.
- **Status:** observed (docs/evidence/a7-results.md: `Rentals`; `Excavator`; `Bulldozer`; `Crane`)
- **Automation:** @automated

### Scenario product-catalog.5: Name sort orders
- **SRS IDs:** FR-CAT-05, FR-CAT-06
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Select `name,asc` or `Name (A - Z)` → expected: products are returned in ascending name order.
  2. Select `name,desc` or `Name (Z - A)` → expected: products are returned in descending name order.
- **Assertions:** The displayed order matches the selected ascending or descending name order.
- **Edge cases:** Case and exact name ordering across page boundaries.
- **Status:** [verify: name sort observations are not recorded in docs/evidence/a7-results.md]
- **Automation:** @automated

### Scenario product-catalog.6: Price sort orders
- **SRS IDs:** FR-CAT-07, FR-CAT-08
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Select `price,desc` or `Price (High - Low)` → expected: products are returned in descending price order.
  2. Select `price,asc` or `Price (Low - High)` → expected: products are returned in ascending price order.
- **Assertions:** Every displayed price is in non-increasing order for high-low and non-decreasing order for low-high.
- **Edge cases:** Equal prices and pagination boundaries.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.7: CO₂ sort orders
- **SRS IDs:** FR-CAT-09, FR-CAT-10
- **Priority:** P2
- **Tags:** @regression | @flaky-risk
- **Risk:** R-07
- **Preconditions:** guest/fresh state
- **Steps:**
  1. If `CO₂ Rating (A - E)` is available, select it → expected: products are ordered from rating A through E.
  2. If `CO₂ Rating (E - A)` is available, select it → expected: products are ordered from rating E through A.
- **Assertions:** The browser offers the CO₂ sort options and the displayed order matches A-to-E or E-to-A.
- **Edge cases:** Missing or multiple same-rating products.
- **Status:** [verify: CO₂ sorting availability and behavior were not confirmed]
- **Automation:** @automated

### Scenario product-catalog.8: Default sort reset
- **SRS IDs:** FR-CAT-11
- **Priority:** P3
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Select a sort option, then select the blank sort option → expected: the catalog shows its default order.
- **Assertions:** Selecting blank restores the catalog to the same default product order.
- **Edge cases:** Reset after Name or Price sort.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.9: Price range boundaries
- **SRS IDs:** FR-CAT-12
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Observe the price range control → expected: limits accept 0 and 200 inclusive.
  2. Set a boundary-only limit to 0 or 200 through the control input or supported keyboard interaction, without dragging slider handles → expected: the boundary is accepted.
- **Assertions:** The selected range accepts inclusive limits of 0 and 200.
- **Edge cases:** Minimum 0 and maximum 200.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.10: Default price range
- **SRS IDs:** FR-CAT-13, FR-CAT-14
- **Priority:** P1
- **Tags:** @critical | @smoke
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/` without changing the price range → expected: the selected range is 1 to 100.
  2. Observe every displayed product price → expected: every price is from 1 through 100 inclusive.
- **Assertions:** docs/evidence/a7-results.md records the visible selected range as `1 - 100`; only the visible page's prices were checked.
- **Edge cases:** 1, 100 and data just outside 1 and 100.
- **Status:** [verify: boundary-price data and full default-range filtering are not confirmed]
- **Automation:** @automated

### Scenario product-catalog.11: Search matching products
- **SRS IDs:** FR-CAT-15
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Submit a product name containing the search term → expected: matching products are displayed.
- **Assertions:** At least one returned product name contains the submitted search term.
- **Edge cases:** Partial name match and exact name match.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.12: Clear search
- **SRS IDs:** FR-CAT-16
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state with search state for `nonexistentxyz999`
- **Steps:**
  1. Submit `nonexistentxyz999` → expected: the no-results state is displayed.
  2. Select `X` → expected: the query is cleared and catalog search state is removed.
- **Assertions:** The exact no-results state was visible, and `X` cleared it and restored the catalog.
- **Edge cases:** Clearing after a no-results search.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.13: No-results search state
- **SRS IDs:** FR-CAT-17
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Submit `nonexistentxyz999` using Search → expected: `Searched for: nonexistentxyz999`, `0 products found for 'nonexistentxyz999'` and `There are no products found.` are displayed.
- **Assertions:** All three exact no-results strings were visible.
- **Edge cases:** One SRS-defined no-match term.
- **Status:** observed (docs/evidence/a7-results.md: `Searched for: nonexistentxyz999`; `0 products found for 'nonexistentxyz999'`; `There are no products found.`)
- **Automation:** @automated

### Scenario product-catalog.14: Category checkbox filters
- **SRS IDs:** FR-CAT-18, FR-CAT-19, FR-CAT-20
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Select a listed Hand Tools category such as `Hammer` → expected: only Hand Tools category products are displayed.
  2. Select a listed Power Tools category such as `Drill` → expected: only Power Tools category products are displayed.
  3. Select a listed Other category such as `Tool Belts` → expected: only Other category products are displayed.
- **Assertions:** Every displayed card belongs to the selected category filter.
- **Edge cases:** Parent and child category selection; no-match filters.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.15: Brand filters
- **SRS IDs:** FR-CAT-22, FR-CAT-23
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Select `ForgeFlex Tools` → expected: only ForgeFlex Tools products are displayed.
  2. Clear it and select `MightyCraft Hardware` → expected: only MightyCraft Hardware products are displayed.
- **Assertions:** Every visible card is associated with the selected brand.
- **Edge cases:** Single-brand filter and clearing before selecting the next brand.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.16: Eco-friendly filter
- **SRS IDs:** FR-CAT-24
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-07
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Select `Show only eco-friendly products` → expected: only eco-friendly products are displayed.
- **Assertions:** Each visible card is eco-friendly.
- **Edge cases:** Clearing the eco-friendly filter restores the catalog.
- **Status:** [verify: eco-friendly filter behavior was not confirmed]
- **Automation:** @automated

### Scenario product-catalog.17: Numbered and next pagination
- **SRS IDs:** FR-CAT-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state on a catalog with multiple pages
- **Steps:**
  1. Select `Page-1` through `Page-5` and `Next` → expected: each corresponding catalog page is displayed.
- **Assertions:** The selected page number controls the displayed catalog content.
- **Edge cases:** Pages 1 through 5 and Next at the first page.
- **Status:** planned
- **Automation:** @automated

### Scenario product-catalog.18: Pagination boundaries
- **SRS IDs:** FR-CAT-27
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state on a catalog with multiple pages
- **Steps:**
  1. From the first page, select `Previous` → expected: no previous page is displayed.
  2. From the last page, select `Next` → expected: no next page is displayed.
- **Assertions:** Previous and Next controls do not move beyond the available first and last pages.
- **Edge cases:** First and last page boundaries.
- **Status:** planned
- **Automation:** @automated

**Not covered (and why):**
- FR-CAT-21 is an open question and was intentionally not planned as a scenario.
- FR-CAT-09, FR-CAT-10, FR-CAT-24 and FR-CAT-25 remain [verify] and were not confirmed in the browser; the admin panel was not explored.
- Admin CO₂ setting (FR-CAT-25): admin panel is out of scope (SRS section 1); not planned as a scenario.
- FR-CAT-13 and FR-CAT-14 remain [verify] because boundary-price data was not confirmed.
- Search was limited to the SRS-defined `nonexistentxyz999` term, so successful-name matching is planned rather than browser-confirmed.
- Price slider handles were not dragged; boundary setup is planned only through supported non-drag control interaction.

## Product details

### Scenario product-details.1: Product card navigation
- **SRS IDs:** FR-CAT-30
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Select `Combination Pliers` from the catalog → expected: `/product/{productId}` displays that product's details.
- **Assertions:** The browser navigated to the Combination Pliers detail page (product ID to be confirmed in the browser) and showed `Combination Pliers`.
- **Edge cases:** Catalog card links to the matching product ID.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.2: Main product information
- **SRS IDs:** FR-CAT-31
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open a product detail page → expected: image, title, category pill, brand pill, price, CO₂ rating and description are displayed.
- **Assertions:** Combination Pliers showed image, title, `Pliers`, `ForgeFlex Tools`, `$14.15`, CO₂ rating and full description.
- **Edge cases:** One in-stock product with complete main information.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.3: Specifications table
- **SRS IDs:** FR-CAT-32
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open an in-stock product detail page with specifications → expected: the specification key/value table is displayed.
- **Assertions:** The Combination Pliers page showed `Specifications` with key/value rows for Handle Material, Length, Material, Warranty and Weight.
- **Edge cases:** Products with and without specifications.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.4: Quantity initial and decrease boundary
- **SRS IDs:** FR-CAT-33, FR-CAT-34
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state on an in-stock product detail
- **Steps:**
  1. Open the detail page → expected: Quantity shows `1`.
  2. Select Decrease quantity at quantity 1 → expected: quantity remains 1.
- **Assertions:** The spinbutton value was exactly `1` before and after the decrease action.
- **Edge cases:** Minimum quantity 1.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.5: Quantity increase
- **SRS IDs:** FR-CAT-35
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state on an in-stock product detail
- **Steps:**
  1. With Quantity 1, select Increase quantity → expected: Quantity changes to 2.
- **Assertions:** The spinbutton value changed from `1` to `2`.
- **Edge cases:** One-step increase from the minimum.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.6: Out-of-stock unavailable controls
- **SRS IDs:** FR-CAT-36, FR-CAT-41
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state on `Long Nose Pliers`
- **Steps:**
  1. Open `Long Nose Pliers` → expected: `Out of stock` is displayed.
  2. Observe Decrease quantity, Quantity and Increase quantity → expected: all are disabled.
  3. Observe Add to cart → expected: it is disabled.
- **Assertions:** The browser showed `Out of stock`, three disabled quantity controls and a disabled Add to cart button.
- **Edge cases:** All stock-dependent controls are unavailable together.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.7: Out-of-stock social controls
- **SRS IDs:** FR-CAT-37
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-01
- **Preconditions:** guest/fresh state on `Long Nose Pliers`
- **Steps:**
  1. Open `Long Nose Pliers` → expected: `Out of stock` is displayed.
  2. Observe `Add to favourites` and `Compare` → expected: both remain available.
- **Assertions:** Both controls are enabled despite quantity and cart controls being disabled.
- **Edge cases:** Out-of-stock product with active non-cart controls.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.8: Related products
- **SRS IDs:** FR-CAT-38
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state on a product with related products
- **Steps:**
  1. Open a product detail page → expected: related products are displayed.
  2. Observe each related product card → expected: each has a `More information` link.
- **Assertions:** Combination Pliers displayed four related products, each with `More information`.
- **Edge cases:** Four related products and no related-product state for a product without relations.
- **Status:** planned
- **Automation:** @automated

### Scenario product-details.9: Selected quantity added to cart
- **SRS IDs:** FR-CAT-39
- **Priority:** P1
- **Tags:** @critical | @smoke
- **Risk:** R-01
- **Preconditions:** the team's test account or owned cart setup
- **Steps:**
  1. Open an in-stock product detail and set quantity N → expected: quantity input contains N.
  2. Select `Add to cart` → expected: `POST /carts/{id}` receives `product_id` and `quantity: N`.
- **Assertions:** The cart API call uses the selected product ID and exact quantity N.
- **Edge cases:** Quantity 1 and quantity 2 or another positive N.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Add to cart changes shared cart state and R-01 requires owned test data.

### Scenario product-details.10: Cart item-count badge
- **SRS IDs:** FR-CAT-40
- **Priority:** P1
- **Tags:** @critical | @smoke
- **Risk:** R-01
- **Preconditions:** an owned cart setup with N items
- **Steps:**
  1. Note the header cart badge count N.
  2. Add quantity Q successfully from an in-stock product detail → expected: the header cart badge displays the updated item count.
- **Assertions:** The counting rule is unconfirmed; the prior count N and post-add count cannot determine whether units or distinct cart lines are counted.
- **Edge cases:** Total units versus distinct cart lines.
- **Status:** [verify: badge count rule and whether it counts units or distinct lines are not confirmed]
- **Automation:** @manual
- **Manual reason:** Cart badge verification requires a successful state-changing Add to cart operation on owned cart state.

### Scenario product-details.11: Cart addition confirmation toast
- **SRS IDs:** FR-CAT-42
- **Priority:** P1
- **Tags:** @critical | @smoke
- **Risk:** R-01
- **Preconditions:** an owned cart setup on an in-stock product
- **Steps:**
  1. Select `Add to cart` with a valid positive quantity → expected: a visible confirmation toast is displayed after the cart update completes.
- **Assertions:** The toast becomes visible after successful cart addition.
- **Edge cases:** Quantity 1 and a larger positive quantity.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Toast verification requires a successful cart write and owned test state.

**Not covered (and why):**
- FR-CAT-39, FR-CAT-40 and FR-CAT-42 require successful cart writes and are planned as manual cases only.
- Clicking Add to favourites or Compare in FR-CAT-37 is not covered because those controls may write or change state; only their availability was observed.
- FR-CAT-40 remains [verify] because the unit-versus-line badge count rule was not confirmed.
- Out-of-stock Add to cart behavior was observed as disabled; no cart write was attempted.

## Cart and checkout

### Scenario cart-checkout.1: Checkout stepper order
- **SRS IDs:** FR-CHK-01
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/checkout` → expected: the checkout stepper displays Cart, Sign in, Billing Address, and Payment in order
- **Assertions:** The four step names appear in the documented order.
- **Edge cases:** Direct navigation with no cart state is outside the stated acceptance criteria.
- **Status:** planned
- **Automation:** @automated

### Scenario cart-checkout.2: Cart item table
- **SRS IDs:** FR-CHK-02
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** guest/fresh state with an owned cart item
- **Steps:**
  1. Open `/checkout` with an owned cart item → expected: each row appears under Item, Quantity, Price, and Total
- **Assertions:** Item name, quantity, price, and line total are visible for every row.
- **Edge cases:** One item and multiple distinct items.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires cart items and owned cart state; cart writes were not performed.

### Scenario cart-checkout.3: Cart overall total
- **SRS IDs:** FR-CHK-03
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** guest/fresh state with an owned cart item
- **Steps:**
  1. Open the Cart step → expected: a Total row with the overall cart total is visible
- **Assertions:** The displayed Total row contains the overall cart total.
- **Edge cases:** Empty cart and recalculated totals are not used as successful cart setup.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** A meaningful cart total requires an owned cart item.

### Scenario cart-checkout.4: Remove cart item
- **SRS IDs:** FR-CHK-04
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** guest/fresh state with an owned cart item
- **Steps:**
  1. Select the remove control for an owned item → expected: the item is removed and the cart total is recalculated
- **Assertions:** The row disappears and the total is recalculated.
- **Edge cases:** Remove the only item and remove one of multiple items.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Removal is a prohibited cart write and requires owned state and the remove endpoint.

### Scenario cart-checkout.5: Proceed to Sign in or Guest
- **SRS IDs:** FR-CHK-05
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** Cart step with an owned cart item
- **Steps:**
  1. Select Proceed to checkout → expected: Sign in and Continue as Guest choices are displayed
- **Assertions:** Both checkout choices are available after the Cart step.
- **Edge cases:** No-item direct progression is outside successful cart setup.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires an existing owned cart item.

### Scenario cart-checkout.6: Sign in option
- **SRS IDs:** FR-CHK-06
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** checkout is on the Sign in step
- **Steps:**
  1. Select the Sign in tab → expected: email, password, and Login controls are displayed
- **Assertions:** The three controls are visible.
- **Edge cases:** Empty login fields are covered by FR-AUTH-01–07, not by a valid login submission.
- **Status:** planned
- **Automation:** @automated

### Scenario cart-checkout.7: Guest required fields
- **SRS IDs:** FR-CHK-07
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** checkout is on the Sign in step
- **Steps:**
  1. Select Continue as Guest → expected: email, first name, and last name fields are displayed as required
- **Assertions:** All three fields are present and marked required.
- **Edge cases:** Validation-only submission with empty fields; no valid guest identity.
- **Status:** planned
- **Automation:** @automated

### Scenario cart-checkout.8: Guest identity confirmation
- **SRS IDs:** FR-CHK-08
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** an approved dedicated guest test identity
- **Steps:**
  1. Submit the approved guest email, first name, and last name → expected: `Continuing as guest: <First> <Last> (<email>)` and Proceed to checkout are displayed
- **Assertions:** The confirmation contains the entered first name, last name, and email.
- **Edge cases:** Boundary values are not specified.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires a valid guest identity and a successful guest-continuation submission, neither of which was used.

### Scenario cart-checkout.9: Guest proceeds to Billing Address
- **SRS IDs:** FR-CHK-09
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** guest continuation succeeded with an approved dedicated identity
- **Steps:**
  1. Select Proceed to checkout after guest confirmation → expected: Billing Address is displayed
- **Assertions:** Billing Address is the active checkout step.
- **Edge cases:** Missing required fields are covered by FR-CHK-10 and FR-CHK-11.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires successful guest continuation and an owned checkout setup.

### Scenario cart-checkout.10: Required billing address fields
- **SRS IDs:** FR-CHK-10
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-05
- **Preconditions:** Billing Address reached with an approved setup
- **Steps:**
  1. Submit with each of country, postal code, house number, street, city, or state empty → expected: the form does not proceed to Payment
- **Assertions:** Each of the six fields independently prevents progression when empty.
- **Edge cases:** Test each of the six fields empty separately.
- **Status:** [verify: the SRS marks the API required-field list as not including all six]
- **Automation:** @manual
- **Manual reason:** Reaching Billing Address requires a valid guest or approved account setup.

### Scenario cart-checkout.11: Billing progression disabled
- **SRS IDs:** FR-CHK-11
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-05
- **Preconditions:** Billing Address reached with an approved setup
- **Steps:**
  1. Leave one or more required address fields empty → expected: Proceed to checkout remains disabled
- **Assertions:** Progression is disabled until required address fields are populated.
- **Edge cases:** Empty each required field separately and all fields together.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires reaching Billing Address through approved checkout setup.

### Scenario cart-checkout.12: Postcode lookup request fields
- **SRS IDs:** FR-CHK-12
- **Priority:** P2
- **Tags:** @regression | @flaky-risk
- **Risk:** R-08
- **Preconditions:** approved isolated API test setup, once instructor approval is confirmed
- **Steps:**
  1. Call GET /postcode-lookup with country and postcode, optionally adding house_number → expected: country and postcode are sent and house_number may be included
- **Assertions:** Query parameters match the supplied values.
- **Edge cases:** Country at 40 characters, postcode at 10 characters, optional house number.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires an API response and deterministic lookup setup once instructor approval is confirmed.

### Scenario cart-checkout.13: Country length boundary
- **SRS IDs:** FR-CHK-13
- **Priority:** P2
- **Tags:** @regression | @flaky-risk
- **Risk:** R-08
- **Preconditions:** approved isolated API test setup, once instructor approval is confirmed
- **Steps:**
  1. Call GET /postcode-lookup with country longer than 40 characters → expected: 422
- **Assertions:** The response status is 422.
- **Edge cases:** 40 characters and 41 characters.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires an API request and deterministic lookup environment once instructor approval is confirmed.

### Scenario cart-checkout.14: Postcode length boundary
- **SRS IDs:** FR-CHK-14
- **Priority:** P2
- **Tags:** @regression | @flaky-risk
- **Risk:** R-08
- **Preconditions:** approved isolated API test setup, once instructor approval is confirmed
- **Steps:**
  1. Call GET /postcode-lookup with postcode longer than 10 characters → expected: 422
- **Assertions:** The response status is 422.
- **Edge cases:** 10 characters and 11 characters.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires an API request and deterministic lookup environment once instructor approval is confirmed.

### Scenario cart-checkout.15: Optional house number boundary
- **SRS IDs:** FR-CHK-15
- **Priority:** P2
- **Tags:** @regression | @flaky-risk
- **Risk:** R-08
- **Preconditions:** approved isolated API test setup, once instructor approval is confirmed
- **Steps:**
  1. Request postcode lookup with house_number omitted and with it at up to 10 characters → expected: both satisfy the documented contract
- **Assertions:** House number omission is accepted and its maximum is 10 characters.
- **Edge cases:** 10 characters and 11 characters.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires API responses and deterministic lookup setup once instructor approval is confirmed.

### Scenario cart-checkout.16: Lookup population
- **SRS IDs:** FR-CHK-16
- **Priority:** P2
- **Tags:** @regression | @flaky-risk
- **Risk:** R-08
- **Preconditions:** approved isolated API test setup, once instructor approval is confirmed
- **Steps:**
  1. Receive street, city, and state from postcode lookup → expected: the corresponding billing fields are populated
- **Assertions:** Street, city, and state receive the returned values.
- **Edge cases:** Missing or null lookup values are not specified.
- **Status:** [verify: UI population not tested]
- **Automation:** @manual
- **Manual reason:** Requires an API response and observation of the Billing Address UI.

### Scenario cart-checkout.17: Payment method allowlist
- **SRS IDs:** FR-CHK-17
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-05
- **Preconditions:** approved API test setup
- **Steps:**
  1. Inspect or submit payment requests → expected: payment_method is one of bank-transfer, cash-on-delivery, credit-card, buy-now-pay-later, or gift-card
- **Assertions:** No payment request uses a value outside the allowlist.
- **Edge cases:** Each of the five documented values.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires payment API coverage and instructor approval before payment activity.

### Scenario cart-checkout.18: Bank Transfer fields
- **SRS IDs:** FR-CHK-18
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Requires instructor approval; payment step is outside the permitted browser scope for this run.
- **Steps:**
  1. Select Bank Transfer → expected: Bank Name, Account Name, and Account Number fields are displayed
- **Assertions:** The three fields and the no-spaces-or-hyphens account-number helper are visible.
- **Edge cases:** No real account values are used.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires reaching Payment, which is beyond the permitted browser scope.

### Scenario cart-checkout.19: Bank Transfer enablement
- **SRS IDs:** FR-CHK-19
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Requires instructor approval; payment step is outside the permitted browser scope for this run.
- **Steps:**
  1. Leave any of its three fields empty → expected: Check payment is disabled
  2. Fill all three fields with dedicated test values → expected: Check payment is enabled
- **Assertions:** Enablement follows whether all three fields are filled.
- **Edge cases:** One empty field and all fields filled.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires Payment and approved test payment details.

### Scenario cart-checkout.20: Cash on Delivery
- **SRS IDs:** FR-CHK-20
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Requires instructor approval; payment step is outside the permitted browser scope for this run.
- **Steps:**
  1. Select Cash on Delivery → expected: no additional fields are displayed and Check payment is enabled
- **Assertions:** There are no additional fields and the checking control is enabled.
- **Edge cases:** Switching away and back to the method.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires reaching Payment and approved test setup.

### Scenario cart-checkout.21: Credit Card fields
- **SRS IDs:** FR-CHK-21
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Requires instructor approval; payment step is outside the permitted browser scope for this run.
- **Steps:**
  1. Select Credit Card → expected: Credit Card Number, Expiration Date, CVV, and Card Holder Name are displayed
- **Assertions:** All four documented fields are visible.
- **Edge cases:** Empty and invalid field combinations.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires Payment and dedicated test payment details.

### Scenario cart-checkout.22: Credit Card format helpers
- **SRS IDs:** FR-CHK-22
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Credit Card selected with no card values entered
- **Steps:**
  1. Inspect the number and CVV helpers → expected: number specifies 16 digits grouped with hyphens and CVV specifies 3 or 4 digits
- **Assertions:** Both format helpers match the SRS.
- **Edge cases:** 16-digit grouping and 3-or-4-digit CVV.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires observing fields in the Payment step.

### Scenario cart-checkout.23: Credit Card payment checking
- **SRS IDs:** FR-CHK-23
- **Priority:** P2
- **Tags:** @regression | @flaky-risk
- **Risk:** R-06
- **Preconditions:** Credit Card selected with an approved test setup
- **Steps:**
  1. Leave any Credit Card field empty or invalid → expected: Check payment is disabled
  2. Supply approved valid values for all four fields → expected: Check payment is enabled
- **Assertions:** Enablement requires all four fields to be valid.
- **Edge cases:** Empty, malformed number, malformed CVV, malformed expiration, and valid values.
- **Status:** [verify: expected enablement behavior not verified]
- **Automation:** @manual
- **Manual reason:** Requires dedicated test payment details and the Payment step.

### Scenario cart-checkout.24: Buy Now Pay Later choices
- **SRS IDs:** FR-CHK-24
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Requires instructor approval; payment step is outside the permitted browser scope for this run.
- **Steps:**
  1. Select Buy Now Pay Later → expected: 3, 6, 9, and 12 Monthly Installments choices are offered
- **Assertions:** All four documented choices are visible.
- **Edge cases:** Select each choice in isolation.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires reaching Payment and approved test setup.

### Scenario cart-checkout.25: Buy Now Pay Later enablement
- **SRS IDs:** FR-CHK-25
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Buy Now Pay Later selected
- **Steps:**
  1. Leave no installment chosen → expected: Check payment is disabled
  2. Select one offered choice → expected: Check payment is enabled
- **Assertions:** Enablement depends on a chosen installment.
- **Edge cases:** Each of the four choices.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires reaching Payment and selecting a test payment option.

### Scenario cart-checkout.26: Gift Card fields and formats
- **SRS IDs:** FR-CHK-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Requires instructor approval; payment step is outside the permitted browser scope for this run.
- **Steps:**
  1. Select Gift Card → expected: Gift Card Number and Validation Code fields are displayed
- **Assertions:** The number format is 16 letters and/or digits and the code format is 4 characters.
- **Edge cases:** 16-character number and 4-character code boundaries.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires reaching Payment and dedicated test values.

### Scenario cart-checkout.27: Gift Card enablement
- **SRS IDs:** FR-CHK-27
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-05
- **Preconditions:** Gift Card selected
- **Steps:**
  1. Leave either field empty → expected: Check payment is disabled
  2. Fill both fields with dedicated test values → expected: Check payment is enabled
- **Assertions:** Enablement requires both fields.
- **Edge cases:** One empty field and both fields filled.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires reaching Payment and dedicated test values.

### Scenario cart-checkout.28: Payment check response
- **SRS IDs:** FR-CHK-28
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-05
- **Preconditions:** instructor approval and a dedicated test account with approved test values
- **Steps:**
  1. Call POST /payment/check with a valid payment method and details → expected: 200 with a message field
- **Assertions:** Status is 200 and the response contains message.
- **Edge cases:** Each approved payment method may require dedicated details.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Instructor approval and a dedicated test account are required; payment checking was not submitted.

### Scenario cart-checkout.29: Guest order submission
- **SRS IDs:** FR-CHK-29
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-05
- **Preconditions:** instructor approval, a dedicated test account, approved guest test values, and owned cart state
- **Steps:**
  1. Submit a complete guest order → expected: POST /invoices/guest returns 200 with an InvoiceResponse and displays checkout confirmation
- **Assertions:** The invoice response and confirmation are observed.
- **Edge cases:** Successful submission and documented invoice failure behavior.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Instructor approval and a dedicated test account are required; order submission is prohibited and was not run.

### Scenario cart-checkout.30: Guest invoice request fields
- **SRS IDs:** FR-CHK-30
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-05
- **Preconditions:** instructor approval and a dedicated test account
- **Steps:**
  1. Inspect or submit a guest invoice request → expected: it includes billing_street, billing_city, billing_state, billing_country, billing_postal_code, payment_method, payment_details, and cart_id
- **Assertions:** All eight required fields are present.
- **Edge cases:** Omission is not used as a successful request.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Instructor approval and a dedicated test account are required; request capture needs a guest invoice submission.

### Scenario cart-checkout.31: Cart quantity endpoint
- **SRS IDs:** FR-CHK-31
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** owned cart and approved cart test setup
- **Steps:**
  1. Call PUT /carts/{cartId}/product/quantity with cart ID, product_id, and integer quantity → expected: 200 on success
- **Assertions:** A successful integer-quantity request returns 200.
- **Edge cases:** Quantity bounds are not specified.
- **Status:** [verify: quantity bounds not specified]
- **Automation:** @manual
- **Manual reason:** Requires owned cart state and the quantity endpoint write, prohibited in this run.

### Scenario cart-checkout.32: Invalid Gift Card number format
- **SRS IDs:** FR-CHK-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** requires instructor approval; no submission
- **Type:** UI
- **Technique:** boundary value
- **Test data:** 15-character and 17-character Gift Card number values
- **Steps:** Inspect or enter invalid Gift Card number values of 15 or 17 characters → expected: the format is rejected or identified by validation [verify: invalid-format enforcement not confirmed].
- **Assertions:** Invalid Gift Card number formatting is rejected or identified without submitting payment.
- **Edge cases:** Values below and above the documented 16-character format.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Instructor approval is required and no payment submission is permitted.

### Scenario cart-checkout.33: Invalid Gift Card validation code format
- **SRS IDs:** FR-CHK-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** requires instructor approval; no submission
- **Type:** UI
- **Technique:** boundary value
- **Test data:** 3-character and 5-character validation codes
- **Steps:** Inspect or enter Validation Code values of 3 or 5 characters → expected: the format is rejected or identified by validation [verify: invalid-format enforcement not confirmed].
- **Assertions:** Invalid Validation Code formatting is rejected or identified without submitting payment.
- **Edge cases:** Values below and above the documented 4-character format.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Instructor approval is required and no payment submission is permitted.

**Not covered (and why):**
- Payment-step UI and payment submission beyond the permitted checkout scope.
- Real guest identities, credentials, cart writes, removals, quantities, payment checks, and order submissions.
- Invoice success behavior and request capture without instructor approval and dedicated test setup.
- Deterministic postcode lookup provider behavior remains dependent on R-08.

## My account

### Scenario my-account.1: Account overview navigation
- **SRS IDs:** FR-ACC-01
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** the team's test account. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. With the team's dedicated test account already signed in (outside this plan), open `/account` → expected: the page displays `My account` and `Here you can manage your profile, favorites and orders.`
  2. Inspect account navigation → expected: links named `Favorites`, `Profile`, `Invoices`, and `Messages` are displayed
- **Assertions:** The overview copy and all four account-area links are present.
- **Edge cases:** Direct navigation to `/account` and navigation from a signed-in account session.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** The account overview requires a signed-in customer; credentials were not used in this run.

### Scenario my-account.2: Favorites list contents
- **SRS IDs:** FR-ACC-02
- **Priority:** P1
- **Tags:** @regression | @critical
- **Risk:** R-01
- **Preconditions:** the team's test account has saved favorites. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Open `/account/favorites` with the team's test account → expected: each displayed favorite includes a product image, title, truncated description, and remove (`×`) control
- **Assertions:** Every favorite entry exposes the image, title, truncated description, and remove control.
- **Edge cases:** An account with no favorites and an account with at least one favorite.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Viewing account favorites requires a signed-in customer and account-specific state.

### Scenario my-account.3: Add a favorite
- **SRS IDs:** FR-ACC-03
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-01
- **Preconditions:** the team's test account
- **Steps:**
  1. Select `Add to favourites` for a product with the team's test account → expected: `POST /favorites` sends `product_id` and returns `200`
- **Assertions:** The request body contains `product_id` and the response status is `200`.
- **Edge cases:** One product is added once; duplicate-add behavior is not specified.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** The write path needs the dedicated test account; add-to-favorites was not executed.

### Scenario my-account.4: Remove a favorite
- **SRS IDs:** FR-ACC-04
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** the team's test account has a displayed favorite
- **Steps:**
  1. Select the remove (`×`) control for the favorite → expected: `DELETE /favorites/{favoriteId}` returns `204` and the product is absent from the Favorites list
- **Assertions:** The delete response is `204` and the removed product no longer appears.
- **Edge cases:** Removing the only favorite and removing one favorite from a list with multiple favorites.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** The write path needs the dedicated test account; the remove control was not clicked.

### Scenario my-account.5: Profile fields
- **SRS IDs:** FR-ACC-05
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** the team's test account. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Open `/account/profile` with the team's test account → expected: the page displays `First name`, `Last name`, `Email address`, `Phone`, `Street`, `Postal code`, `City`, `State`, `Country`, and `Update Profile`
- **Assertions:** All documented profile field labels and `Update Profile` are present.
- **Edge cases:** Displayed field values are account-specific and must belong to the dedicated test account.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Profile values require a signed-in customer; credentials were not used.

### Scenario my-account.6: Update profile
- **SRS IDs:** FR-ACC-06
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** the team's test account. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Change a displayed profile field and select `Update Profile` → expected: the fields are submitted to `PUT /users/{userId}` or `PATCH /users/{userId}` with `UserRequest` and the API returns `200`
- **Assertions:** The update request contains the profile fields and returns `200`.
- **Edge cases:** Updating each supported profile field and changing no field.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** The write path needs the dedicated test account; `Update Profile` was not clicked.

### Scenario my-account.7: Password form controls
- **SRS IDs:** FR-ACC-07
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** the team's test account is signed in and `/account/profile` is open. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Inspect the password form → expected: `Current Password`, `New Password`, `Confirm New Password`, visibility toggles for the new and confirmation fields, and `Change Password` are displayed
- **Assertions:** Both password visibility controls and the password action button are present.
- **Edge cases:** Visibility toggles on both new-password fields and the unchanged disabled/enabled state as documented by the UI.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Password-form controls require a signed-in customer and were not inspected in a valid account session.

### Scenario my-account.8: Password rules and strength states
- **SRS IDs:** FR-ACC-08
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** the team's test account is signed in and the password form is open. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Enter candidate values in `New Password` → expected: the checklist specifies at least 8 characters, an uppercase letter, a lowercase letter, a number, and a special symbol
  2. Observe strength feedback across candidate values → expected: the indicator displays `Weak`, `Moderate`, `Strong`, `Very Strong`, or `Excellent`
- **Assertions:** The documented rule checklist and one of the documented strength states are visible for each valid candidate level.
- **Edge cases:** 7 versus 8 characters; missing uppercase, lowercase, number, or symbol.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** The password UI requires a signed-in customer and an account-owned password-change setup.

### Scenario my-account.9: Change password
- **SRS IDs:** FR-ACC-09
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** the team's test account. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Submit the password form with dedicated test values → expected: `POST /users/change-password` receives `current_password`, `new_password`, and `new_password_confirmation` and returns `200`
- **Assertions:** The request body contains all three documented fields and the successful response is `200`.
- **Edge cases:** Matching and mismatched new-password confirmation values.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** The write path needs the dedicated test account; `Change Password` was not clicked.

### Scenario my-account.10: Invoice list and pagination
- **SRS IDs:** FR-ACC-10
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** the team's test account has invoice data. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Open `/account/invoices` with the team's test account → expected: the list displays `Invoice Number`, `Billing Address`, `Invoice Date`, `Total`, and a `Details` link
  2. Inspect pagination → expected: controls are labelled `Page-1` through `Page-11`
- **Assertions:** All documented invoice columns, Details links, and pagination labels are present.
- **Edge cases:** First page `Page-1`, last page `Page-11`, and intermediate pages.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Invoice list and pagination require a signed-in customer with account-owned invoice data.

### Scenario my-account.11: Invoice details
- **SRS IDs:** FR-ACC-11
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** the team's test account has a displayed invoice. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Select `Details` for an invoice → expected: `/account/invoices/{id}` displays `General Information`, `Billing Address`, `Payment Information`, and a `Products` table
  2. Inspect the sections and API-derived values → expected: General Information shows `Invoice Number`, `Invoice Date`, and `Total`; Billing Address shows `Street`, `Postal code`, `City`, `State`, and `Country`; the Products table shows `Quantity`, `Product`, `Price`, and `Total` populated from `invoicelines`
- **Assertions:** The documented invoice sections and table fields are rendered with invoice API values.
- **Edge cases:** Method-specific payment fields are displayed when present and omitted when absent.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Invoice details require a signed-in customer and account-owned invoice data.

### Scenario my-account.12: Download invoice PDF
- **SRS IDs:** FR-ACC-12
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-01
- **Preconditions:** the team's test account has open invoice details
- **Steps:**
  1. Inspect the invoice details action without selecting it → expected: `Download PDF` is provided
  2. Planned only; not to be executed during planning. → expected: the application uses `GET /invoices/{invoice_number}/download-pdf-status` and `GET /invoices/{invoice_number}/download-pdf`
- **Assertions:** The action is present and the two documented PDF endpoints are used.
- **Edge cases:** Download status unavailable or the PDF file unavailable are not specified in the SRS.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** A signed-in customer and invoice are required; `Download PDF` was not clicked.

### Scenario my-account.13: Messages empty state
- **SRS IDs:** FR-ACC-13
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-01
- **Preconditions:** the team's test account has no messages and `GET /messages` returns no customer messages. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Open `/account/messages` with the team's test account → expected: the page displays `There are no messages yet. Navigate to the contact form and fill out the form.`
- **Assertions:** The exact empty-state text is displayed when the messages API returns no messages.
- **Edge cases:** No-message result versus an account with at least one message.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** The messages API and empty state require a signed-in customer with account-owned message state.

### Scenario my-account.14: Message detail
- **SRS IDs:** FR-ACC-14
- **Priority:** P2
- **Tags:** @regression
- **Risk:** R-01
- **Preconditions:** the team's test account has a customer message. Requires the team's dedicated test account, supplied outside this plan; the planner does not sign in.
- **Steps:**
  1. Select a customer message → expected: the message detail displays its `subject`, `message`, and `status`
- **Assertions:** The subject, message text, and status fields are present in the detail view.
- **Edge cases:** Selecting a message and navigating back to the messages list are not specified by field boundaries.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Message detail behavior requires a signed-in customer and account-owned message data.

### Scenario my-account.15: Guest account routes redirect to login
- **SRS IDs:** FR-ACC-15
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Navigate to `/account` → expected: browser redirects to `/auth/login`; exact text seen: `Login`, `Sign in`, `Email address *`, and `Password *`
  2. Navigate to `/account/favorites` → expected: browser redirects to `/auth/login`
  3. Navigate to `/account/profile` → expected: browser redirects to `/auth/login`
  4. Navigate to `/account/invoices` → expected: browser redirects to `/auth/login`
  5. Navigate to `/account/messages` → expected: browser redirects to `/auth/login`
- **Assertions:** All five routes end on `https://practicesoftwaretesting.com/auth/login`.
- **Edge cases:** Direct navigation to each protected route in a guest session.
- **Status:** observed (exact text seen in the browser: `Login`, `Sign in`, `Email address *`, `Password *`)
- **Automation:** @automated

**Not covered (and why):**
- Signed-in account overview, favorites, profile, password, invoice, and messages behavior, because this run did not sign in and did not use credentials.
- Favorite add/remove, profile update, password change, and PDF download execution, because these controls require the dedicated test account and write or download state.

## Contact form

### Scenario contact.1: Contact form controls and separate required names
- **SRS IDs:** FR-CON-01, FR-CON-12
- **Priority:** P1
- **Tags:** @smoke
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/contact` → expected: the page displays `First name`, `Last name`, `Email address`, `Subject`, `Message`, `Attachment`, and a `Send` button.
- **Assertions:** The recorded control labels are present: `First name`, `Last name`, `Email address`, `Subject`, `Message *`, `Attachment`, and `Send`.
- **Edge cases:** Confirm only the labels recorded in the evidence.
- **Status:** observed (exact text recorded in `docs/evidence/a7-results.md`: `First name`, `Last name`, `Email address`, `Subject`, `Message *`, `Attachment`, `Send`)
- **Automation:** @automated

### Scenario contact.2: Subject options
- **SRS IDs:** FR-CON-02
- **Priority:** P1
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state on `/contact`
- **Steps:**
  1. Open the Subject selector → expected: the options are `Customer service`, `Webmaster`, `Return`, `Payments`, `Warranty`, and `Status of my order`.
- **Assertions:** The Subject selector exposes all six specified options.
- **Edge cases:** Verify the complete option set, including the multiword `Status of my order`.
- **Status:** planned
- **Automation:** @automated

### Scenario contact.3: Empty form required-field validation
- **SRS IDs:** FR-CON-03, FR-CON-04, FR-CON-05, FR-CON-06, FR-CON-07
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** none
- **Preconditions:** Validation-only: a Send click with all fields empty; no data entered.
- **Steps:**
  1. Select `Send` with all fields empty → expected: `First name is required`, `Last name is required`, `Email is required`, `Subject is required`, and `Message is required` are displayed.
- **Assertions:** Each of the five exact required messages is displayed after empty submission.
- **Edge cases:** All five required fields empty in the same submission.
- **Status:** planned
- **Automation:** @automated

### Scenario contact.4: Guest submission requires an email address
- **SRS IDs:** FR-CON-08
- **Priority:** P1
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state on `/contact`
- **Steps:**
  1. Leave Email address empty and populate the other required fields with non-personal test values, without submitting → select Send → expected: submission is blocked and Email is required is displayed.
- **Assertions:** The guest submission remains blocked while Email address is empty and the required-email message is displayed.
- **Edge cases:** Email address left empty while the other required fields are populated.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** This rejection case was not exercised; API rejection behavior and Attachment file enforcement are unconfirmed, and no contact data was submitted.
  - Not executed during planning; the Send step with populated fields is deferred to B6.

### Scenario contact.5: Send contact request
- **SRS IDs:** FR-CON-09
- **Priority:** P1
- **Tags:** @regression
- **Risk:** R-01
- **Preconditions:** guest/fresh state and requires instructor approval and approved synthetic contact data
- **Steps:**
  1. Using approved synthetic contact data, select `Send` → expected: the application calls `POST /messages` using `ContactRequest`; a successful API response is `200` with `success: true`.
- **Assertions:** Verify the documented request and success response only in an approved isolated test setup.
- **Edge cases:** Successful response is `200` with `success: true`; response behavior was not verified in this run.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** This requires valid contact data and a successful message write, neither of which may be performed in this exploration; API rejection behavior and Attachment file enforcement are unconfirmed.

### Scenario contact.6: API Subject maximum length rejection
- **SRS IDs:** FR-CON-10
- **Priority:** P1
- **Tags:** @regression | @flaky-risk
- **Risk:** R-04
- **Preconditions:** guest/fresh state and approved isolated API test setup
- **Steps:**
  1. Submit an API `ContactRequest` with a 121-character subject → expected: the request is rejected [verify: rejection status and response are undocumented].
- **Assertions:** Verify rejection only after the API rejection contract is confirmed; do not assume a status or response body.
- **Edge cases:** The documented API maximum is 120 characters; test the 120-character boundary and 121-character over-limit value. The UI Subject selector is a dropdown, not free text.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** API rejection behavior is unconfirmed and the UI dropdown cannot enter a 121-character subject; Attachment file enforcement is also unconfirmed.

### Scenario contact.7: API Message maximum length rejection
- **SRS IDs:** FR-CON-11
- **Priority:** P1
- **Tags:** @regression | @flaky-risk
- **Risk:** R-04
- **Preconditions:** guest/fresh state and approved isolated API test setup
- **Steps:**
  1. Submit an API `ContactRequest` with a 251-character message → expected: the request is rejected [verify: rejection status and response are undocumented].
- **Assertions:** Verify rejection only after the API rejection contract is confirmed; do not assume a status or response body.
- **Edge cases:** The documented API maximum is 250 characters; compare the 250-character boundary with the 251-character over-limit value.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** API rejection behavior is unconfirmed and this request was not submitted; Attachment file enforcement is also unconfirmed.

### Scenario contact.8: API Email maximum length rejection
- **SRS IDs:** FR-CON-13
- **Priority:** P1
- **Tags:** @regression | @flaky-risk
- **Risk:** R-04
- **Preconditions:** guest/fresh state and approved isolated API test setup
- **Steps:**
  1. Submit a contact request with a 257-character Email address → expected: the request is rejected [verify: rejection status and response are undocumented].
- **Assertions:** Verify rejection only after the API rejection contract is confirmed; do not assume a status or response body.
- **Edge cases:** The documented API maximum is 256 characters; compare the 256-character boundary with the 257-character over-limit value.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** API rejection behavior is unconfirmed and this request was not submitted; Attachment file enforcement is also unconfirmed.

### Scenario contact.9: Attachment file-rule text
- **SRS IDs:** FR-CON-14
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state on `/contact`; no file attached
- **Steps:**
  1. Inspect the Attachment control → expected: it displays `Only files with the txt extension are allowed, and files must be 0kb.`
- **Assertions:** The exact file-rule text is displayed beside the Attachment control.
- **Edge cases:** The SRS specifies `.txt` and 0 KB as the displayed rule; actual file enforcement is unconfirmed and no file is selected.
- **Status:** planned
- **Automation:** @automated

**Not covered (and why):**
- FR-CON-08 behavior with all other required values populated; this was kept planned and manual as requested.
- Successful contact submission and any API response, because valid contact data and a successful message write were not submitted.
- API over-limit rejection responses for Subject, Message, and Email; the rejection behavior is undocumented/unconfirmed (R-04).
- Attachment upload or enforcement of the `.txt` and 0 KB rule; no file was attached and enforcement is unconfirmed.

## API

### API traceability mapping

| Endpoint | SRS IDs | Source |
|---|---|---|
| `GET /products/search` | FR-CAT-15 | `docs/evidence/openapi.json#/paths/~1products~1search/get` |
| `GET /categories` | FR-CAT-02, FR-CAT-18, FR-CAT-19, FR-CAT-20 | `docs/evidence/openapi.json#/paths/~1categories/get` |
| `GET /brands` | FR-CAT-22, FR-CAT-23 | `docs/evidence/openapi.json#/paths/~1brands/get` |
| `GET /products/{productId}/related` | FR-CAT-38 | `docs/evidence/openapi.json#/paths/~1products~1{productId}~1related/get` |

FR-CAT-16 is not mapped to an API case because clearing the search field is a UI-state action, not behavior of `GET /products/search`.

### Scenario api.01: Product list default response
- **SRS IDs:** API-04, FR-CAT-01
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** No query parameters.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products with no query parameters → expected: HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Edge cases:** No additional boundary behavior is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.02: Product list by brand identifier
- **SRS IDs:** API-04, FR-CAT-22
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** by_brand=1 (string identifier; matching brand is not asserted).
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?by_brand=1 → expected: HTTP 200; the body conforms to PaginatedProductResponse; no brand-membership result is asserted.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse; no brand-membership result is asserted.
- **Edge cases:** A string brand ID is supplied; confirm a known brand ID before asserting filtered membership.
- **Status:** planned
- **Automation:** @automated

### Scenario api.03: Product list by category identifier
- **SRS IDs:** API-04, FR-CAT-18
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** by_category=1 (string identifier; matching category is not asserted).
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?by_category=1 → expected: HTTP 200; the body conforms to PaginatedProductResponse; no category-membership result is asserted.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse; no category-membership result is asserted.
- **Edge cases:** A string category ID is supplied; confirm a known category ID before asserting filtered membership.
- **Status:** planned
- **Automation:** @automated

### Scenario api.04: Product list rental flag true
- **SRS IDs:** API-04, FR-CAT-04
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** is_rental=true.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?is_rental=true → expected: HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Edge cases:** No additional boundary behavior is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.05: Product list rental flag false
- **SRS IDs:** API-04, FR-CAT-04
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** is_rental=false.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?is_rental=false → expected: HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Edge cases:** No additional boundary behavior is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.06: Product list documented price range
- **SRS IDs:** API-04
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** between=price,10,30 (OpenAPI example).
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?between=price,10,30 → expected: HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Edge cases:** No additional boundary behavior is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.07: Product list default price range
- **SRS IDs:** API-04, FR-CAT-13, FR-CAT-14
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** API
- **Technique:** boundary value
- **Test data:** between=price,1,100.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?between=price,1,100 → expected: HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Edge cases:** Range endpoints 1 and 100.
- **Status:** planned
- **Automation:** @automated

### Scenario api.08: Product list price-control bounds
- **SRS IDs:** API-04, FR-CAT-12
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** boundary value
- **Test data:** between=price,0,200.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?between=price,0,200 → expected: HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and returned product items conform to ProductResponse.
- **Edge cases:** Range endpoints 0 and 200.
- **Status:** planned
- **Automation:** @automated

### Scenario api.09: Product list sort name asc
- **SRS IDs:** API-04, FR-CAT-05
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** sort=name,asc.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?sort=name,asc → expected: HTTP 200; the body conforms to PaginatedProductResponse and products are in ascending name order.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and products are in ascending name order.
- **Edge cases:** Products with equal sort keys; their relative order is not asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.10: Product list sort name desc
- **SRS IDs:** API-04, FR-CAT-06
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** sort=name,desc.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?sort=name,desc → expected: HTTP 200; the body conforms to PaginatedProductResponse and products are in descending name order.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and products are in descending name order.
- **Edge cases:** Products with equal sort keys; their relative order is not asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.11: Product list sort price desc
- **SRS IDs:** API-04, FR-CAT-07
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** sort=price,desc.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?sort=price,desc → expected: HTTP 200; the body conforms to PaginatedProductResponse and products are in descending price order.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and products are in descending price order.
- **Edge cases:** Products with equal sort keys; their relative order is not asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.12: Product list sort price asc
- **SRS IDs:** API-04, FR-CAT-08
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** sort=price,asc.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?sort=price,asc → expected: HTTP 200; the body conforms to PaginatedProductResponse and products are in ascending price order.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and products are in ascending price order.
- **Edge cases:** Products with equal sort keys; their relative order is not asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.13: Product list first page
- **SRS IDs:** API-04, FR-CAT-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** page=1.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?page=1 → expected: HTTP 200; the body conforms to PaginatedProductResponse and current_page equals 1.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and current_page equals 1.
- **Edge cases:** First documented pagination page value.
- **Status:** planned
- **Automation:** @automated

### Scenario api.14: Product list second page
- **SRS IDs:** API-04, FR-CAT-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** page=2.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?page=2 → expected: HTTP 200; the body conforms to PaginatedProductResponse and current_page equals 2.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and current_page equals 2.
- **Edge cases:** Next page after page 1.
- **Status:** planned
- **Automation:** @automated

### Scenario api.15: Product list brand plus name sort
- **SRS IDs:** API-04, FR-CAT-22
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** decision table
- **Test data:** by_brand=1&sort=name,asc
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?by_brand=1&sort=name,asc → expected: HTTP 200; by_brand=1 and sort=name,asc are accepted together and the response is paginated product data.
- **Assertions:** HTTP 200; by_brand=1 and sort=name,asc are accepted together and the response is paginated product data.
- **Edge cases:** Optional query values are combined; no AND/OR or combined filtering result is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.16: Product list category plus price sort
- **SRS IDs:** API-04, FR-CAT-18
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** decision table
- **Test data:** by_category=1&sort=price,desc
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?by_category=1&sort=price,desc → expected: HTTP 200; by_category=1 and sort=price,desc are accepted together and the response is paginated product data.
- **Assertions:** HTTP 200; by_category=1 and sort=price,desc are accepted together and the response is paginated product data.
- **Edge cases:** Optional query values are combined; no AND/OR or combined filtering result is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.17: Product list rental plus page
- **SRS IDs:** API-04, FR-CAT-04, FR-CAT-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** decision table
- **Test data:** is_rental=true&page=1
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?is_rental=true&page=1 → expected: HTTP 200; is_rental=true and page=1 are accepted together and the response is paginated product data.
- **Assertions:** HTTP 200; is_rental=true and page=1 are accepted together and the response is paginated product data.
- **Edge cases:** Optional query values are combined; no AND/OR or combined filtering result is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.18: Product list price range plus page
- **SRS IDs:** API-04, FR-CAT-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** decision table
- **Test data:** between=price,10,30&page=2
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?between=price,10,30&page=2 → expected: HTTP 200; between=price,10,30 and page=2 are accepted together and the response is paginated product data.
- **Assertions:** HTTP 200; between=price,10,30 and page=2 are accepted together and the response is paginated product data.
- **Edge cases:** Optional query values are combined; no AND/OR or combined filtering result is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.19: Product list brand and category IDs
- **SRS IDs:** API-04, FR-CAT-18, FR-CAT-22
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** decision table
- **Test data:** by_brand=1&by_category=1
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?by_brand=1&by_category=1 → expected: HTTP 200; by_brand=1 and by_category=1 are accepted together and the response is paginated product data.
- **Assertions:** HTTP 200; by_brand=1 and by_category=1 are accepted together and the response is paginated product data.
- **Edge cases:** Optional query values are combined; no AND/OR or combined filtering result is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.20: Product list rental, sort and page
- **SRS IDs:** API-04, FR-CAT-04, FR-CAT-08, FR-CAT-26
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** decision table
- **Test data:** is_rental=false&sort=price,asc&page=1
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products?is_rental=false&sort=price,asc&page=1 → expected: HTTP 200; is_rental=false, sort=price,asc and page=1 are accepted together and the response is paginated product data.
- **Assertions:** HTTP 200; is_rental=false, sort=price,asc and page=1 are accepted together and the response is paginated product data.
- **Edge cases:** Optional query values are combined; no AND/OR or combined filtering result is asserted.
- **Status:** planned
- **Automation:** @automated

### Scenario api.21: Product detail existing ID
- **SRS IDs:** API-05, FR-CAT-30
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** productId=1 (OpenAPI path example).
- **Preconditions:** The public API is available; productId 1 must identify an existing product. No authentication or data writes are used.
- **Steps:** Send GET /products/1 → expected: HTTP 200; the body conforms to ProductResponse.
- **Assertions:** HTTP 200; the body conforms to ProductResponse.
- **Edge cases:** Existing product ID; confirm the example ID before execution.
- **Status:** planned
- **Automation:** @automated

### Scenario api.22: Product detail unknown ID
- **SRS IDs:** API-05
- **Priority:** P1
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** productId=nonexistent-product-id.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products/nonexistent-product-id → expected: HTTP 404; no response body is asserted.
- **Assertions:** HTTP 404; no response body is asserted.
- **Edge cases:** Unknown product ID.
- **Status:** planned
- **Automation:** @automated

### Scenario api.23: Product search exact name
- **SRS IDs:** FR-CAT-15
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** q=Combination Pliers.
- **Preconditions:** The public API is available; the read-only test catalog includes Combination Pliers. No authentication or data writes are used.
- **Steps:** Send GET /products/search?q=Combination%20Pliers → expected: HTTP 200; the body conforms to PaginatedProductResponse and includes the matching product name.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and includes the matching product name.
- **Edge cases:** Exact product-name query.
- **Status:** planned
- **Automation:** @automated

### Scenario api.24: Product search partial name
- **SRS IDs:** FR-CAT-15
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** q=Pliers.
- **Preconditions:** The public API is available; the read-only test catalog includes Combination Pliers. No authentication or data writes are used.
- **Steps:** Send GET /products/search?q=Pliers → expected: HTTP 200; the body conforms to PaginatedProductResponse and returned matching product names contain Pliers.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and returned matching product names contain Pliers.
- **Edge cases:** Partial product-name query.
- **Status:** planned
- **Automation:** @automated

### Scenario api.25: Product search no-match query shape
- **SRS IDs:** FR-CAT-15
- **Priority:** P1
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** q=nonexistentxyz999.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /products/search?q=nonexistentxyz999 → expected: HTTP 200; the body conforms to PaginatedProductResponse. No exact no-match count or message is asserted.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse. No exact no-match count or message is asserted.
- **Edge cases:** SRS-defined no-match query; do not assert UI-only no-results text.
- **Status:** planned
- **Automation:** @automated

### Scenario api.26: Product search second page
- **SRS IDs:** FR-CAT-15
- **Priority:** P1
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** q=Pliers&page=2.
- **Preconditions:** The public API is available; the read-only test catalog includes Combination Pliers. No authentication or data writes are used.
- **Steps:** Send GET /products/search?q=Pliers&page=2 → expected: HTTP 200; the body conforms to PaginatedProductResponse and current_page equals 2.
- **Assertions:** HTTP 200; the body conforms to PaginatedProductResponse and current_page equals 2.
- **Edge cases:** Search result pagination.
- **Status:** planned
- **Automation:** @automated

### Scenario api.27: Category list for navigation and filters
- **SRS IDs:** FR-CAT-02, FR-CAT-18, FR-CAT-19, FR-CAT-20
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** No query parameters; expected names: Hand Tools, Power Tools, Other.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /categories with no query parameters → expected: HTTP 200; the body is an array of CategoryResponse objects and includes Hand Tools, Power Tools and Other.
- **Assertions:** HTTP 200; the body is an array of CategoryResponse objects and includes Hand Tools, Power Tools and Other.
- **Edge cases:** Verify the complete named category set stated in the requirements.
- **Status:** planned
- **Automation:** @automated

### Scenario api.28: Brand list for catalog filters
- **SRS IDs:** FR-CAT-22, FR-CAT-23
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** No query parameters; expected names: ForgeFlex Tools, MightyCraft Hardware.
- **Preconditions:** The public API is available; requests are read-only and use no authentication.
- **Steps:** Send GET /brands with no query parameters → expected: HTTP 200; the body is an array of BrandResponse objects and includes ForgeFlex Tools and MightyCraft Hardware.
- **Assertions:** HTTP 200; the body is an array of BrandResponse objects and includes ForgeFlex Tools and MightyCraft Hardware.
- **Edge cases:** Verify both named brand filter values stated in the requirements.
- **Status:** planned
- **Automation:** @automated

### Scenario api.29: Related products for an existing product
- **SRS IDs:** FR-CAT-38
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** productId=1 (OpenAPI path example; related-product fixture required).
- **Preconditions:** The public API is available; productId 1 must identify a product with related products. No authentication or data writes are used.
- **Steps:** Send GET /products/1/related → expected: HTTP 200; the body is an array of ProductResponse objects with at least one related product.
- **Assertions:** HTTP 200; the body is an array of ProductResponse objects with at least one related product.
- **Edge cases:** Use an existing product known to have related products.
- **Status:** planned
- **Automation:** @automated

### Scenario api.30: Invalid login response
- **SRS IDs:** API-01, FR-AUTH-04
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Type:** API
- **Technique:** equivalence partitioning
- **Test data:** email=invalid@example.invalid; password=invalid-non-personal-value.
- **Preconditions:** Use only the reserved invalid@example.invalid address and a fabricated invalid value; no real account or credentials are used.
- **Steps:** Send POST /users/login once with obviously invalid, non-personal email and password values → expected: HTTP 401; no access_token is issued.
- **Assertions:** HTTP 401; no access_token is issued.
- **Edge cases:** One invalid attempt only; do not trigger account-lock behavior.
- **Status:** planned
- **Automation:** @automated
