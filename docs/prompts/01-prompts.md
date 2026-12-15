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