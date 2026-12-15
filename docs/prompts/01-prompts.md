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