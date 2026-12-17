# SRS Prompts

## A1 — Rules and reviewer setup

The exact A1 setup prompt is not present in the retained session history, so it is not reproduced here.

## A2 — Section 3.1 — Login and registration

```
You are a senior business analyst writing an SRS for testers.

Inputs: docs/evidence/feature-inventory.md, docs/evidence/openapi.json and the screenshots in docs/evidence/.

Fill the table under section 3.1 "Login and registration" in docs/01-srs.md. Do not touch any other section.

Rules:
- One behaviour per requirement. IDs: FR-AUTH-01, 02 ...
- Priority P1 (must work), P2 (important) or P3 (nice to have).
- Acceptance criteria must be pass/fail testable: exact messages, limits and states. Never "fast", "user-friendly" or "properly".
- Include negative and boundary behaviour (empty, too long, wrong format, duplicate, unauthorised).
- Fill the Source column with Screen, API or Assumption. If something is not in my inputs, write Source = Assumption and add [verify].
- Do not invent endpoints, fields or messages.
- Where the UI message and the API rule disagree (for example, password length 6 vs 8), write both as separate requirements and mark the conflict [verify].

Plan first: list the requirement IDs and one-line summaries you will write, then stop and wait for my approval before editing the file.
```

## A2 — Section 3.2 — Product catalog

Note: The original prompt covers product-detail behavior in the same run; those requirements were later split into Section 3.3.

```
You are a senior business analyst writing an SRS for testers.

Inputs: docs/evidence/feature-inventory.md, docs/evidence/openapi.json and the screenshots in docs/evidence/.

Fill the table under section 3.2 "Product catalog" in docs/01-srs.md. Do not touch any other section.

Cover: the home and category pages, sorting, price range, search, category and brand filters, sustainability filter, pagination, product cards, and the product detail page (quantity controls, out-of-stock behaviour, related products, add to cart).

Rules:
- One behaviour per requirement. IDs: FR-CAT-01, 02 ...
- Priority P1 (must work), P2 (important) or P3 (nice to have).
- Acceptance criteria must be pass/fail testable: exact messages, limits and states. Never "fast", "user-friendly" or "properly".
- Include negative and boundary behaviour (no results, empty search, price limits 0 and 200, quantity limits).
- Fill the Source column with Screen, API or Assumption. If something is not in my inputs, write Source = Assumption and add [verify].
- Do not invent endpoints, fields, messages or limits.
- Do not write defects as requirements. If the UI and API disagree, write the required behaviour and mark the conflict [verify].

Plan first: list the requirement IDs and one-line summaries you will write, then stop and wait for my approval before editing the file.
```

## A2 — Section 3.4 — Cart and checkout

Note: This prompt was sent before the SRS renumbering and refers to Section 3.3.

```
You are a senior business analyst writing an SRS for testers.

Inputs: docs/evidence/feature-inventory.md, docs/evidence/openapi.json and the screenshots in docs/evidence/.

Fill the table under section 3.3 "Cart and checkout" in docs/01-srs.md. Do not touch any other section.

Cover: the 4-step checkout stepper (Cart, Sign in or Guest, Billing Address, Payment), the cart table and totals, the guest checkout, the billing address fields and postcode lookup, and each payment method (bank transfer, cash on delivery, credit card, buy now pay later, gift card).

Rules:
- Do not repeat the add-to-cart, badge, quantity and out-of-stock rules from FR-CAT-33 to FR-CAT-42. Reference them by ID instead.
- IDs: FR-CHK-01, 02 ... Priority P1, P2 or P3.
- Acceptance criteria must be pass/fail: exact messages, limits and states. No "fast", "easy" or "properly".
- Do not write defects as requirements. Where the app's observed behaviour differs from the correct behaviour, write the correct behaviour and mark [verify].
- Payment field rules come from the spec's schemas (CreditCardDetails, BankTransferDetails, GiftCardDetails, BuyNowPayLaterDetails). Cite them as API. Anything only seen in the UI is Screen.
- Order submission was not executed during exploration. Mark any row that depends on placing an order as [verify] and do not write it as confirmed behaviour.
- Never include real card numbers or account data in the table or examples.
- Do not invent endpoints, fields, messages or limits.

Plan first: list the requirement IDs and one-line summaries, then stop and wait for my approval before editing the file.
```

## A2 — Section 3.5 — My account

Note: This prompt was sent before the SRS renumbering and refers to Section 3.4.

```
You are a senior business analyst writing an SRS for testers.

Inputs: docs/evidence/feature-inventory.md, docs/evidence/openapi.json and the screenshots in docs/evidence/.

Fill the table under section 3.4 "My account" in docs/01-srs.md. Do not touch any other section.

Cover only what the inventory records for a logged-in customer: account overview, favourites list and removal, profile fields and update, change password fields and rules, invoices list and invoice detail (including Download PDF), and customer messages (empty state and thread view).

Rules:
- IDs: FR-ACC-01, 02 ... Priority P1, P2 or P3.
- Acceptance criteria must be pass/fail: exact messages, limits and states. No "fast", "easy" or "properly".
- Source is Screen, API, or Assumption. Anything not in my inputs is Assumption with [verify].
- Cite endpoints from openapi.json where they exist (for example GET /users/me, GET /favorites, DELETE /favorites/{favoriteId}, GET /invoices, GET /invoices/{invoiceId}, GET /invoices/{invoice_number}/download-pdf, GET /messages, POST /users/change-password).
- Do not invent fields, endpoints or messages. The spec's UserRequest has no separate password field for profile update; say so rather than inventing one.
- Do not write defects as requirements.
- Refer to "a registered test customer" only. Never write any email, password or account name for a test account.
- Do not write rules for the admin role here.
- Write-path rows (profile update, password change, favourites add and remove) must have Source [verify: write path not yet run on test account].

Plan first: list the requirement IDs and one-line summaries, then stop and wait for my approval before editing the file.
```

## A2 — Section 3.6 — Contact form

Note: This prompt was sent before the SRS renumbering and refers to Section 3.5.

```
You are a senior business analyst writing an SRS for testers.

Inputs: docs/evidence/feature-inventory.md, docs/evidence/openapi.json and the screenshots in docs/evidence/.

Fill the table under section 3.5 "Contact form" in docs/01-srs.md. Do not touch any other section.

Cover the Contact Us page (/contact): First name, Last name, Email address, Subject, Message, the Attachment control and rule, the Send button, and the empty-submit messages.

Rules:
- IDs: FR-CON-01, 02 ... Priority P1, P2 or P3.
- Acceptance criteria must be pass/fail: exact messages, limits and states. No "fast", "easy" or "properly".
- Source is Screen, API, or Assumption. Anything not in my inputs is Assumption with [verify].
- Cite POST /messages from openapi.json for submission. Use ContactRequest for required fields and maxLength (subject 120, message 250, name 120, email 256). Note where the UI and spec differ rather than choosing one silently.
- The Subject list (Customer service, Webmaster, Return, Payments, Warranty, Status of my order) is Screen only; the spec's subject field is free text with maxLength 120.
- The attachment rule (txt files only, 0 kb) is Screen. Cite POST /messages/{messageId}/attach-file as API. Mark the file-type and size rule [verify] because it is not in the spec.
- Do not write defects as requirements.
- Do not invent fields, endpoints or messages.

Plan first: list the requirement IDs and one-line summaries, then stop and wait for my approval before editing the file.
```

## A2 — Sections 4–5 — API and NFR requirements

Excerpt from the SRS-completion request:

```
4. Sections 4 and 5 are empty. Section 4 needs at least 10 API requirements. Section 5 needs at least 10 NFRs, each with a unit-based measure.
```

## A3 — AI review of the SRS

### Section 5 — Non-functional requirements

```
eview only section 5 "Non-functional requirements" in docs/01-srs.md. Do not edit the file yet. Do not change any other section.

For each NFR-01 to NFR-12, report:
- Whether the measure is testable with a tool the assignment allows: Playwright (Chromium, Firefox, WebKit), axe-core, DevTools, or a curl/API request.
- The exact tool and method that would produce the measure.
- Whether the number is a target you can measure in this project, or an unsupported number that should be removed or marked as a proposed target.
- Whether the row is traceable to something in docs/evidence/feature-inventory.md. If not, say so.

Rules:
- Do not invent new NFRs or new numbers. If a measure is unsupported, say "remove" or "keep as proposed", not a replacement number.
- Flag any row that needs infrastructure this project doesn't have, such as load testing at 100 concurrent sessions, availability monitoring over a month, or recovery objectives. These are not testable in this assignment.
- Flag NFR-12 separately: explain how TLS version would be checked.
- Keep your reply to a table with columns: ID | Testable here? | Tool and method | Action (keep / keep as proposed / remove / move to section 6).

Stop after the table and wait for my decision.
```

## Architecture — docs/02-architecture.md

```
Fill docs/02-architecture.md. Do not edit any other file.

Sections:
1. Context diagram: a simple text or Mermaid diagram of the browser, the UI (practicesoftwaretesting.com), the API (api.practicesoftwaretesting.com), and the external postcode lookup service. Mark the postcode service as an external dependency [verify].
2. Endpoint table: one row per path and method in docs/evidence/openapi.json with columns Method | Path | Operation ID | Auth required | SRS ID. Auth required is "yes" only if the operation has a security entry. SRS ID is the covering requirement from docs/01-srs.md, or "none (gap)", or "out of scope (admin)". Do not invent IDs.
3. Auth flow: describe the token flow from POST /users/login (access_token, Bearer, expires_in) and GET /users/refresh, and which endpoints require the bearer token. Reference FR-AUTH-01 and API-01.
4. Test seams: the points where tests can observe or control behaviour, such as the API endpoints, the login token, the cart ID, and the postcode lookup query parameters. Cite the SRS IDs.
5. Testability risks: at least 5 risks, each with the affected SRS IDs and a mitigation. Include the shared demo data, the undocumented rejection statuses on POST /messages, the welcome02 password reset, the UI/API password-length conflict, and the unrun payment and order endpoints.

Rules:
- Do not invent endpoints, fields, status codes or SRS IDs.
- Mark any unconfirmed statement [verify].
- Report the endpoint row count and the number of risks, then stop and wait for my approval before saving.
```

## Data model — docs/03-data-model.md

```
ill docs/03-data-model.md. Do not edit any other file.

1. Level-0 DFD: the system as one process, with the Guest, Registered customer and Payment/postcode external entities, and the main data flows.
2. Level-1 DFD: at least 5 processes (for example authentication, catalog, cart, checkout and invoicing, account, contact) and at least 4 data stores (for example users, products, carts, invoices, messages). Use only schemas named in openapi.json.
3. ER model: 6 entities from the spec's schemas (for example User, Product, Cart, Invoice, InvoiceLine, Favorite, Message, Brand, Category), with primary keys, foreign keys and cardinalities (1:N, N:M). Derive each relation from a field in the spec, such as invoicelines.product_id.
4. Test ideas: at least 10, each citing SRS IDs.

Rules:
- Do not invent entities, fields or relations not in openapi.json. Mark anything inferred as [verify].
- Report the entity count, process count, store count and test-idea count, then stop and wait for my approval before saving.
```

Spot-check the entity list against the spec's schema names and the relations against the `_id` fields,

## Data-model schema validation — docs/03-data-model.md

```
Edit only docs/03-data-model.md. Do not change any other file or section structure.

Check every schema name used in the diagrams and tables against components.schemas in docs/evidence/openapi.json, and correct any that do not exist.

Specifically:
1. In the Level-1 DFD, verify each data-store label and flow label. Remove any schema name that is not in components.schemas. Do not replace it with a name you have not checked.
2. Confirm CartItemResponse exists in components.schemas. If it exists, keep it; if it does not, remove it.
3. Rename the data store D6 to "D6 Contact schemas" so it is clearly a schema group rather than a single store, or remove it if it does not map to a database-style store.
4. In section 4, keep test ideas 11 to 13 with "[verify]" wording, and do not describe any of them as covered or executed.
5. Keep the counts line accurate after your edits. Recount processes, data stores, entities and test ideas and update the counts.

Do not invent new entities, fields, relations or SRS IDs. Mark anything you cannot confirm in the spec as [verify].

When finished, list every change you made as a bullet list, then stop and wait for my approval before saving.
```

## Prompt archive update

```
check the prompts file and update it with the prompts i gave after the last prompt recorded
```

## Subsequent prompts — interfaces, evidence, ADRs, compliance, and QA strategy

### Interfaces — docs/04-interfaces.md

```
Fill docs/04-interfaces.md. Do not edit any other file.

Section 1: at least 15 interfaces, IF-01 onward. Each interface is one endpoint or one integration point taken from docs/evidence/openapi.json. Columns:
| ID | Method and path | Request | Response | Auth | Error cases | Contract test | SRS IDs |

Rules:
- Request and Response name the schema from components.schemas (for example UserRequest, UserResponse). Do not invent fields.
- Auth is "bearer" only where the operation has a security entry in openapi.json; otherwise "none".
- Error cases list only status codes documented for that operation in openapi.json. Do not add codes the spec does not list.
- Contract test is a one-line assertion (status code, required response field), not a full test.
- SRS IDs must exist in docs/01-srs.md. Use "none (gap)" if no requirement covers it.
- The postcode lookup and payment interfaces are external dependencies; mark them [verify].

Section 2: one line per interface stating which Playwright or API test layer will cover it (UI or API).
Section 3: a short list of error handling expectations, each citing an SRS ID.

Report the interface count, then stop and wait for my approval before saving.
```

### Interface review corrections

```
1. IF-04 cites FR-CAT-22 and FR-CAT-23 for `GET /brands`. Those rows are about the catalog brand filter, not the brands endpoint. Mark the SRS ID as `none (gap)` or cite the filter rows with a note that they consume brands indirectly.
2. IF-15 and IF-17 are marked "none (gap)", which is honest. Keep them, since the rubric checks for gaps.
3. IF-20 cites FR-CON-10, 11 and 13 for the contract test, but the test only asserts `success: true` on a valid submission. Those rows test rejection, which this interface doesn't assert. Remove them from the SRS ID column or add a note.
4. Error codes: IF-01 lists `400`, but that's from the shared `Invalid or expired token` response on the path. Mark it `[verify]`, the same way FR-AUTH-04 is marked.
5. Section 2 is a list of layers, not tests. It's acceptable, but the B-phase will expect a Playwright or API test per interface, so keep it as a plan.
```

### A7 — Initial read-only browser evidence

```
Using browser automation, check only these read-only items on https://practicesoftwaretesting.com and https://api.practicesoftwaretesting.com. Do not click Login, Submit, Add to cart, Place order, Save or any button that changes data. Do not enter real credentials.

For each item, save a screenshot to docs/evidence/a7-<ID>.png and record: URL, exact visible text, and any HTTP status seen in the network panel. Write the results to docs/evidence/a7-results.md in a table with columns Item | Expected (SRS) | Observed | Screenshot | Match or difference. Do not edit docs/01-srs.md.

Items: FR-CAT-17 (search for nonexistentxyz999), FR-AUTH-28 (6-character password on /auth/register, after typing it, not submitting), FR-CHK-23 (Check payment state with empty Credit Card fields at checkout step 4), FR-ACC-15 (open /account as a guest), FR-CAT-42 (toast text, only if reachable without writing data; otherwise mark Not run).
```

### A7 — Evidence review and additional read-only checks

```
What the results show

- Match (2): FR-CAT-17 and FR-ACC-15. These can have their [verify] tags removed in SRS v1.2.
- Partial (1): FR-AUTH-28. The visible minimum is 8 characters, which supports the API rule. Submission rejection was not tested, so keep the conflict open.
- Not run (2): FR-CHK-23 and FR-CAT-42. Both needed cart or checkout actions, so keep their tags.

Possible defects to log (not SRS changes)

- FR-CHK-23: the checkout page logged `TypeError: Cannot read properties of null (reading 'cart_items')`. Log it in `docs/12-defect-summary.md` as a candidate, with the screenshot and console text.
- FR-ACC-15: `GET /users/refresh` returned `500` on the redirect path. Record it as an observation or candidate defect.

Fix before committing

- The "Match or difference" column for FR-AUTH-28 says "Partial observation", which isn't one of the two allowed values. Change it to "Difference: visible minimum is 8; submission not tested".

Not enough yet
The brief requires at least 10 [verify] items checked. You have 5 rows and 2 confirmed matches. Add at least 5 more read-only checks (for example FR-CAT-13/14 from the price-slider boundary, FR-CAT-09 CO₂ sort if the setting is visible, FR-CON-08 logged-out contact submission, the date-format message in FR-AUTH-16 on the register form without submitting, and FR-CHK-16 postcode lookup by entering a country and postcode without submitting).
```

### A7 — Additional read-only checks

```
Using browser automation, perform only the read-only checks listed below on https://practicesoftwaretesting.com and its API at https://api.practicesoftwaretesting.com.

Hard limits:
- Do not click Add to cart, Add to favourites, Compare, Login, Register, Send, Submit, Save, Place order, Update Profile, Change Password, Clear storage, or any button that writes data.
- Do not enter real or test credentials. Do not type into any form field except the price slider and the catalog search box.
- Do not go past the checkout stepper.
- Do not edit docs/01-srs.md.

Checks to run, each with a screenshot saved as docs/evidence/a7-<ID>.png:
1. FR-CAT-29: open the product page for Long Nose Pliers (or any product showing Out of stock). Record whether the Out of stock label is shown and whether Add to cart is disabled.
2. FR-CAT-33: open any in-stock product detail page. Record the quantity input value on load. Do not change it.
3. FR-CAT-26: on the home catalog, select Page-2. Record the visible page indicator and the product list. Record the GET request to api.practicesoftwaretesting.com and its status.
4. FR-CAT-03 and FR-CAT-04: open the Special Tools category page (/category/special-tools) and the Rentals page (/rentals). Record the heading and whether products or rental items are listed.
5. FR-CAT-12: on the catalog price slider, observe the endpoints (0 and 200). Do not drag or change values; record the visible labels only.
6. FR-CON-01: open /contact. Record the visible control labels (First name, Last name, Email address, Subject, Message, Attachment, Send). Do not press Send.

For each check, record: URL, exact visible text relevant to the row, any HTTP status seen in the network panel, and the screenshot file name.

Then update docs/evidence/a7-results.md:
- Append rows for these six checks in the same table format.
- Change "Partial observation", "Not conclusive" or any other free-text result to one of exactly: Match, Difference, Inconclusive, or Not run. Put the detail in the Observed column.
- Do not remove any existing row.

Report a summary table of the six results with their allowed value, then stop and wait for my review before saving anything else.
```

### ADR 0001 — Test framework

```
Fill docs/05-adr/0001-framework.md. Do not edit any other file.

Write an Architecture Decision Record with these sections:
1. Title and status: "0001 Test framework", status "Accepted".
2. Context: the project tests a web UI and a REST API of Toolshop; tests must run on Chromium, Firefox and WebKit; the brief requires Playwright with JavaScript or TypeScript; the team is one person using AI tools.
3. Options considered (at least 3 with pros and cons each):
   - Playwright Test (JavaScript)
   - Cypress
   - Selenium with WebdriverIO
4. Decision: Playwright Test in JavaScript. Give the reasons: three required browser engines, built-in API request testing for the REST API, built-in trace and HTML reports for evidence, and the assignment's stated language requirement.
5. Tooling within the decision:
   - Playwright Test is the runner for playwright.config.js and tests/.
   - Playwright CLI may be used to run and inspect tests; it does not change the decision.
   - Planner, generator and healer AI agents are optional. If used, every generated or healed test must be reviewed by the author, must not weaken an assertion to make a test pass, and must be checked by a deliberate break that makes it fail.
6. Consequences: test code lives in tests/ui and tests/api; the framework must be installed in B5; the three browsers must be installed by Playwright; AI-generated tests carry the review rule above.
7. Links: reference SRS IDs in 01-srs.md that the framework supports (NFR-04, NFR-05, FR-AUTH-01 as an API example) and the architecture doc section 2.

Rules:
- Do not invent facts about Cypress or Selenium beyond general, well-known characteristics. Mark any uncertain claim [verify].
- Do not claim any test has been written or run.
- Keep the ADR under two pages.

Report the word count and stop for my approval before saving.
```

### ADR 0002 — Test data and authentication

```
Fill docs/05-adr/0002-test-data-and-auth.md. Do not edit any other file.

Write an Architecture Decision Record with these sections:
1. Title and status: "0002 Test data and auth strategy", status "Accepted".
2. Context: Toolshop has a shared public demo with shared data; the brief forbids changing or deleting other people's data; automation must use the team's own registered account; passwords must never be committed.
3. Options considered (at least 3, with pros and cons):
   - Shared demo accounts for all tests
   - One registered test account created by the team, with setup and teardown through the API
   - Creating a fresh registered user per test run through POST /users/register
4. Decision: a registered test account for login and UI tests, read from .env (TEST_USER_EMAIL, TEST_USER_PASSWORD) and loaded once through an auth setup step; test data created through the API where the spec documents an endpoint, and removed afterwards where the spec allows; no writes to the shared demo accounts; order submission (FR-CHK-28 to FR-CHK-30) only after instructor approval.
5. Secrets: .env is never committed; .env.example lists variable names only; CI reads credentials from GitHub Secrets.
6. Consequences: data-isolation test is required; cleanup is limited to what the spec's DELETE endpoints document (favorites, cart product); any data that cannot be removed is recorded as a known leftover.
7. Links: FR-ACC-03, FR-ACC-04, FR-ACC-06, FR-ACC-09, FR-CHK-28 to FR-CHK-30, and architecture section 4 (test seams).

Rules:
- Do not claim any credential, account or data state exists beyond what the team creates.
- Do not invent endpoints; cite only those in openapi.json.
- Mark any unconfirmed cleanup or deletion behaviour [verify].
- Keep under two pages.

Report the word count and stop for my approval before saving.
```

### P1 compliance review — docs/06-compliance-review.md

```
Fill docs/06-compliance-review.md. Do not edit any other file.

Purpose: check every P1 requirement in docs/01-srs.md against the design documents (docs/02-architecture.md, docs/04-interfaces.md, docs/05-adr/0001-framework.md, docs/05-adr/0002-test-data-and-auth.md).

Section 1: a table with columns | SRS ID | Requirement summary | Design reference | Status | Action |
- Include every P1 requirement in docs/01-srs.md, in SRS ID order. Do not skip any; count them and report the total.
- Status is exactly one of: Compliant, Partial, Missing, Conflict.
  - Compliant: a design element (interface, endpoint, test seam or ADR decision) covers the requirement.
  - Partial: covered only in part, or covered only by an interface that has no test layer assigned.
  - Missing: no design element covers it.
  - Conflict: a design element contradicts the requirement.
- Design reference cites the interface ID (IF-xx), architecture section, or ADR. Do not invent IDs.
- Action is one concrete next step (for example "assign to B6 API test", "add interface", "mark [verify] in SRS"). Do not state an action as already done.

Section 2: a bulleted list of design elements that no P1 requirement asks for (for example reserved interfaces, the admin-only endpoints, or the postcode driver configuration).

Section 3: a short count summary: totals per status.

Rules:
- Do not change any requirement or design document.
- Do not claim a test has been written or run.
- Mark any uncertain status [verify].

Report the counts, then stop and wait for my approval before saving.
```

### QA strategy — docs/07-qa-strategy.md

```
Fill docs/07-qa-strategy.md. Do not edit any other file.

1. Risk table: at least 8 risks specific to Toolshop, each with ID, description, impact (H/M/L), likelihood (H/M/L), priority (P1/P2/P3) and SRS IDs. Include these, taken from the SRS and our review logs:
   - shared demo data being changed by tests
   - the welcome02 password reset (FR-AUTH-12)
   - unresolved UI/API password minimum (FR-AUTH-28)
   - undocumented rejection status on POST /messages (FR-CON-10, FR-CON-11, FR-CON-13)
   - payment and order submission not yet run (FR-CHK-28 to FR-CHK-30)
   - the checkout TypeError candidate (FR-CHK-23)
   - the admin CO2 setting scope conflict (FR-CAT-25)
   - flaky tests from timing and the external postcode lookup dependency (FR-CHK-12)
2. Test mix: the share of effort across UI, API and accessibility, and the planned split of P1, P2 and P3 tests. Give target percentages and justify each from the risks. Do not state counts of tests as already written.
3. Entry and exit criteria: measurable, using the NFR thresholds in 01-srs.md section 5 marked as proposed. Examples: all P1 SRS rows traced to a test case; zero open P1 defects; pass rate on three consecutive runs. Use only numbers you can state a unit for.
4. Review findings: list at least 8 findings from reviewing this strategy, each with Finding, Severity, and a Decision of Accepted, Changed or Rejected, with a reason. Leave the decision column as "[your decision]" for the user to fill in.

Rules:
- Do not claim any test has been written or run.
- Mark any unconfirmed risk or threshold [verify].
- Do not invent SRS IDs.

Report the risk count and finding count, then stop for my approval before saving.
```

### QA strategy decision follow-up

```
don't leave anything upto me
```

### Prompt archive update

```
update the prompts file since the last recorded prompt
```

### Contact form test-plan planning

```
Use the playwright-test-planner agent in .github/agents/playwright-test-planner.agent.md. Explore https://practicesoftwaretesting.com using the validation-only rules in that file.

Plan the Contact form area (SRS section 3.6, FR-CON-01 to FR-CON-14) and append it to docs/08-test-plan.md under a "Contact form" heading. Do not change any existing section or any other file.

Validation-only: open /contact, observe the controls and the Subject options, and click Send with empty fields to observe the required-field messages. Never submit valid contact data or any value that could create a message. Do not attach files.
FR-CON-08 through FR-CON-13 remain planned and @manual with a Manual reason when API rejection or file enforcement is unconfirmed.
Mark observed only with exact text seen in this run; otherwise planned or [verify: reason].
Every scenario must include SRS IDs, priority, tags, risk ID, preconditions, steps, assertions, edge cases, status, and an Automation tag.
```

### Contact form test-plan corrections

```
Edit only the "Contact form" section of docs/08-test-plan.md. Do not change any other section or file.

Update scenario statuses against docs/evidence/a7-results.md, keep FR-CON-08 through FR-CON-13 appropriately manual, add exact validation-only preconditions, remove @manual from scenario Tags lines where only Automation should remain @manual, update the instructor-approval precondition for FR-CON-09, and verify the exact evidence-backed control labels and Attachment rule text.
```

### Test-plan overview additions

```
Edit only docs/08-test-plan.md. Add headings at the top before "## Login and registration":
Scope, Approach, Test levels, Environments, Schedule, Roles, Risks and mitigations, Entry, exit and suspension criteria, and Deliverables.

Use the source descriptions from docs/01-srs.md and docs/07-qa-strategy.md, copy R-01 to R-08 with their mitigations, keep numbers unchanged, mark unconfirmed criteria [verify], and do not change any scenario or SRS ID.

Then add a "## Test plan overview" heading above the overview subsections, change those headings to "###", change Entry, Exit and Suspension subheadings to "####", add [verify] after "83 of 83 P1 SRS requirements", and preserve docs/11-summary.md in Deliverables.
```

### Acceptance feature corrections — password recovery and payment checks

```
Edit only the files in docs/09-acceptance/. Do not change docs/08-test-plan.md, docs/10-test-cases.csv, or any other file.

1. In login.feature, scenario "Password recovery with registered email" (FR-AUTH-10, FR-AUTH-12), replace the expected password-reset Then line with:
   Then the response documents that the password is reset to the documented value [verify: FR-AUTH-12 states welcome02]
   Do not put TEST_USER_PASSWORD in an expected result. Keep @manual and the Given line about the dedicated test account.
2. In cart-checkout.feature, check scenarios using "Given instructor approval and the permitted scope to inspect the Payment step" against their plan rows. Ensure plan-manual scenarios have @manual, not @automated. Do not change payment-method selection steps.
3. Ensure every scenario in all acceptance files has exactly one of @automated or @manual, matching its plan row. Do not add scenarios or change other expected results.

Report scenario totals per file, overall @automated and @manual counts, each change by file and scenario, and show changed lines. Do not commit.
```

### Login API mapping and state-transition cases

```
Edit only docs/10-test-cases.csv and docs/08-test-plan.md. Do not edit any other file. Do not make any request or browser action that writes data.

1. TC-127: change SRS_ID to FR-AUTH-04 only. Check the invalid-login status against OpenAPI and FR-AUTH-04; add [verify: invalid-login status code not confirmed] to Notes only if the status is undocumented. Keep the one-attempt note.
2. Add two planned, automated UI state-transition rows: invalid credentials from guest state (FR-AUTH-04) and valid login from the same state (FR-AUTH-01). Use TEST_USER_EMAIL and TEST_USER_PASSWORD as variable names only; copy the valid-login expected result from TC-001.
3. Add matching login scenarios to docs/08-test-plan.md.

Report TC-127's final SRS_ID and verify status, new row IDs and SRS IDs, total rows, state-transition count, Type counts, Automation counts, and show the changed rows. Do not commit.
```

### TC-R1 test-case review dispositions

```
Edit only docs/00-ai-review-log.md, docs/10-test-cases.csv, docs/09-acceptance/login.feature, and docs/08-test-plan.md.

Apply all TC-R1 reviewer decisions:
- Keep duplicate login and invalid-login rows with explicit cross-references.
- Mark TC-015 [verify], reject TC-093 and TC-062 without their requested row changes, and add manual no-submission Gift Card and blocked payment/order rows.
- Accept evidence-based corrections for TC-089 and TC-001/TC-129.
- Preserve the FR-CAT-25 admin out-of-scope rejection and FR-CHK-28 to FR-CHK-30 blocking.
- Normalize composite Types and Technique casing.
- Add matching login state-transition acceptance scenarios.
- Update TC-R1 decisions and the final Accepted/Changed/Rejected/Pending count line.

Show the log section, changed rows, and new scenarios. Do not commit.
```

### Automation framework setup

```
Set up the Playwright automation framework while editing only:
- playwright.config.js
- src/pages/BasePage.js
- src/pages/LoginPage.js
- src/pages/CatalogPage.js
- src/api/client.js
- src/fixtures/auth.setup.js
- .gitignore

Do not edit docs/ or tests/ and do not create test files.

Confirm baseURL https://practicesoftwaretesting.com, testDir tests, three projects (chromium/firefox/webkit), and HTML reporting.
Create BasePage and two page objects with Playwright locator conventions and no assertions.
Create an API client for https://api.practicesoftwaretesting.com.
Create an authentication setup that validates TEST_USER_EMAIL and TEST_USER_PASSWORD and writes storage-state.json.
Ensure .env, storage-state.json, and .playwright-cli/ are ignored.

Report changed files, ignore coverage, and npx playwright test --list output. Do not commit.
```

### Product-detail API test implementation

```
Implement the product-detail API coverage in tests/api/product-detail.spec.js while following the project Playwright conventions.

Import test and expect directly from @playwright/test, import ApiClient from src/api/client.js, and import the existing product fixture from tests/data/api-catalog.json with { type: 'json' }.

Create read-only tests for:
- API-05 and FR-CAT-30: GET /products/{existingProductId} returns 200 and a product response with id, name, description, price, is_location_offer, is_rental, in_stock, co2_rating, and is_eco_friendly with the observed JSON types.
- API-05: GET /products/nonexistent-product-id returns 404.
- FR-CAT-38: GET /products/{existingProductId}/related returns 200 and an array; verify that each item contains id, name, description, and price with the observed JSON types.

Use the existing product ID from tests/data/api-catalog.json. Tag tests @critical or @regression according to their risk classification, and do not make write requests or edit documentation.

Run the smallest Playwright test command that covers tests/api/product-detail.spec.js and report the result. Do not commit.
```

## 2026-12-17 — B6/B7 quarantine and CI

Prompt: [Quarantine tags, CI workflow, and defect documentation](./02-quarantine-and-ci.md).

## 2026-12-17 — CI known-defect tags and reporting

### Known-defect test titles

```text
In tests/api/product-list.spec.js, add @known-defect to the price-asc test, the rental/sort/page test and the price-desc test (the price-desc test already has it, keep it). In tests/ui/e2e/journey.spec.js, add @known-defect to the E2E-JOURNEY test title. In tests/ui/e2e/data-isolation.spec.js, add @known-defect to the test title. In tests/ui/checkout-and-account.spec.js, add @known-defect to the FR-ACC-15 test title. Do not change any assertion. Then run npx playwright test --list --grep-invert "@known-defect|@flaky-risk" and report the count.
```

### Execution report update

```text
Update docs/11-execution-report.md. Do not change any test files or assertions.

1. Add a section "CI run (green)" near the top with:
   - Run URL: <RUN_URL>
   - Command: npx playwright test --project=chromium --grep-invert "@known-defect|@flaky-risk"
   - Result: 55 tests run, all passed
   - Date: 2026-12-17

2. Add a section "Tests excluded from CI" with one row per test:
   | Test | Tag | Failure observed in CI run 50001890627 | Reason excluded | Link |
   - API-04;FR-CAT-08 product list sort price asc | @known-defect | expect(...).toEqual failed: co2_rating null on product qa-rmxr98hce qayypopzvsrh Tasty Granite Shoes | Shared catalog contains a product with null co2_rating created by other automated test runs; see DEF-02 | DEF-02
   - API-04;FR-CAT-04;FR-CAT-08;FR-CAT-26 product list rental, sort and page | @known-defect | same co2_rating null failure | same as above | DEF-02
   - API-04;FR-CAT-07 product list sort price desc | @known-defect | co2_rating null failure in all three B8 runs | same as above | DEF-02
   - E2E-JOURNEY log in, browse, add to cart, reach checkout, clean up @critical | @known-defect | "Combination Pliers" heading not visible on product page after navigating by ID | Failed on every attempt; cause not yet confirmed from trace. Excluded means CI does not cover the end-to-end checkout journey. | TBD
   - FR-CHK-01 data isolation: cart is empty after cleanup @regression | @known-defect | Timed out waiting for .cart-state.json, which the journey writes | Depends on the journey; excluded with it | TBD
   - FR-ACC-15 guest account routes redirect to login @smoke | @known-defect | /account/favorites did not redirect to login | Failed on every attempt; not confirmed whether app or test is wrong | TBD

3. Under the table, add one sentence: "These tests are excluded from CI only. They still run locally with npx playwright test. Excluding the journey and FR-ACC-15 means CI does not cover checkout or guest route protection until they are fixed."

Keep the existing content of the file unchanged. Only add these sections.
```

### Defect issue links

```text
Update docs/12-defect-summary.md. Only change the GitHub Issue lines, and do not change any other content.

- DEF-01: replace "GitHub Issue: TODO" with "GitHub Issue: [shafath1216/ProjectAssighment18#1](https://github.com/shafath1216/ProjectAssighment18/issues/1)
- DEF-02: replace "GitHub Issue: TODO" with "GitHub Issue: [shafath1216/ProjectAssighment18#2](https://github.com/shafath1216/ProjectAssighment18/issues/2)
- DEF-CHK-01: replace "GitHub Issue: TODO" with "GitHub Issue: [shafath1216/ProjectAssighment18#3](https://github.com/shafath1216/ProjectAssighment18/issues/3)

If DEF-CHK-02 is in the file with a TODO issue link, leave it unchanged. Then show me the lines that changed.
```