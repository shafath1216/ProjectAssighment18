# AI Review Log

Tools: Copilot Chat (Agent mode) for drafting. Every finding below was checked against `docs/evidence/feature-inventory.md` and `docs/evidence/openapi.json`.

---

## SRS-R1: Login and registration first draft (3.1, prompt `02-srs-login.md`)

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| FR-AUTH-11 (reset to `welcome02`) was written as a normal P1 requirement with no flag | High | Changed | Treated as a security-relevant behaviour; it was later reworded (see SRS-R6). |
| FR-AUTH-26 bundled the length rule and the four character classes in one row | Medium | Changed | Split into a length row and a character-class row so one failure doesn't hide the other. |
| Status codes `201` and `409` for registration were cited | Low | Accepted | Checked `openapi.json`: both are documented on `POST /users/register`. |
| Minimum password length: UI says 6, API says 8 | High | Changed | Recorded as a conflict requirement (FR-AUTH-28) and marked `[verify]`. |
| Street, house number, city, state, country, postal code and phone cited as required | Medium | Changed | The spec's `address` object and `phone` have no `required` list. Each row now cites `maxLength` and is tagged `[verify]`. |
| "Sign in with Google" in the UI, not in the spec | Low | Changed | Removed from the table; kept as an open question in section 6. |
| Login link and forgot-password link combined in one row | Low | Changed | Split into FR-AUTH-08 and FR-AUTH-09. |
| Negative and boundary cases missing for first and last name | Low | Changed | Added 0 and over-limit cases (FR-AUTH-13, 14). |
| Malformed email rejection on login cited as an API rule | Medium | Changed | Source set to `Assumption [verify]`; the spec does not document it. |
| **My error:** I said the spec documents a `400` for invalid email format on forgot-password | High | Changed | Checked the spec: `400` is listed only as "Bad Request" with no detail. Corrected in review. |

## SRS-R2: Second pass on 3.1 (Copilot revision)

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| FR-AUTH-13 and 14 said "not rejected" with no observable outcome | Medium | Changed | Added the 0 and 41 (or 21) rejection outcomes. |
| No row covering a valid-format email | Medium | Changed | FR-AUTH-24 now tests both a valid and an invalid email. |
| FR-AUTH-28 "valid complete data" did not name the fields | Medium | Changed | Renamed to FR-AUTH-29, naming the required fields. |
| FR-AUTH-12 "must not be a fixed password" was not testable | Medium | Changed | Reworded to a single observable check (later changed again in SRS-R6). |
| FR-AUTH-04 cited `401` as a documented response for login | Medium | Changed | `401` is a shared response on this path; tagged `[verify]`. |

## SRS-R3: Catalog plan review (3.2, plan stage of prompt `03-srs-catalog.md`)

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| CO₂ sorting and eco filter cited as API | High | Changed | The `sort` parameter documents only `name` and `price`. Set to `Screen [verify]`. |
| Name and price sorting had no API citation | Low | Changed | `GET /products` `sort` documents these values; cited as `API; Screen`. |
| Price range (`between`) cited for the 0 to 200 limits | Medium | Changed | The 0 to 200 limits come from the UI slider; cited as `Screen`. |
| Admin CO₂ setting row missing | Medium | Accepted | Added as FR-CAT-25 (`Screen [verify: requires admin account]`). |
| "Reject or exclude" gave two possible outcomes | Medium | Changed | Rewritten as an inclusive-range rule with boundary checks. |
| AND logic for filters stated without evidence | High | Changed | Replaced with a test-first decision row (FR-CAT-21). |
| Brand and category on product cards not in the inventory | Medium | Changed | Removed from the card requirement. |
| Quantity cannot go below 1: no evidence | Medium | Changed | Tagged `[verify]`. |
| Out-of-stock cart block cited to `POST /carts/{id}` | High | Changed | The spec has no out-of-stock response; Source set to `Screen`. |
| Toast text `Product added to shopping cart.` not in the inventory | Medium | Changed | Exact text tagged `[verify]`; the criterion is "a confirmation toast is displayed". |
| Empty-search behaviour untested | Medium | Changed | Tagged `[verify]`, then moved out of the table to section 6 (see open items). |
| Special Tools missing from the plan | Medium | Changed | Added as its own row (FR-CAT-03). |
| Favourites persistence (`POST /favorites`) not in plan | Low | Accepted | Not added to the catalog plan. Favourites belong to the account area and are not part of the catalog requirements in 3.2. |
| Rentals listing (`is_rental`) cited | Low | Accepted | Checked the `is_rental` parameter; kept with `[verify]` for the page itself. |

## SRS-R4: Catalog table wording review

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| FR-CAT-13 cited `between` for inclusive boundary products | Medium | Changed | The parameter filters but does not prove data exists at 1 and 100. Tagged `[verify: boundary products]`. |
| Empty-search row contained a placeholder `<exact result>` | High | Changed | Placeholder removed; the requirement moved to section 6 until tested. |
| FR-CAT-21 stated an unconfirmed AND/OR rule as fact | Medium | Changed | Now a `[verify]` decision row. |
| FR-CAT-10 described implementation ("no documented sort value is applied") | Low | Changed | Rewritten as observable behaviour. |
| FR-CAT-14 said "according to the API search rule" | Low | Changed | Now names the `name` column. |
| FR-CAT-38 and 41 wording unclear | Low | Changed | Rewritten as observable outcomes. |
| FR-CAT-42 criterion included a note about the toast text | Low | Changed | Note removed from the criterion; text kept as `[verify]`. |
| FR-CAT-12 default range cited as API behaviour | Medium | Changed | The default is a UI setting; Source set to `Screen`. |

## SRS-R5: Catalog completion and ID review

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| Special Tools in the navigation had no row | Medium | Accepted | Added as FR-CAT-03 with `Screen [verify]`. |
| FR-CAT-36 and 41 overlapped on out-of-stock behaviour | Low | Changed | FR-CAT-36 covers the label and quantity controls; FR-CAT-41 covers cart blocking. |
| Duplicate or missing IDs in the catalog section | Low | Accepted | Checked: FR-CAT-01 to 42 each appear once. The earlier draft's FR-CAT-43 was renumbered to FR-CAT-03. |

**ID note:** several drafts used different numbers for the same requirement. Traceability (B10) uses only the final IDs in `docs/01-srs.md`.

## SRS-R6: Password recovery behaviour

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| FR-AUTH-12 treated the `welcome02` reset as a defect the app must not show | High | Changed | The spec documents the reset as intended behaviour for this practice app, so the requirement now records it (FR-AUTH-12, `API`). The security risk is recorded in `docs/07-qa-strategy.md` as a known weakness, with impact and likelihood. Testing uses a dedicated account. |

## SRS-R7: Cart and checkout

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| Billing form required states need to be distinguished from API schema requirements | Medium | Changed | FR-CHK-10 records the UI-required address fields; the invoice schema's required fields are separately captured in FR-CHK-30. |
| Payment method values and method-specific fields should follow the API schemas | Medium | Accepted | FR-CHK-17–18, 20–21, 24 and 26 cite the documented enum and payment detail schemas; UI-only constraints cite Screen. |
| Credit Card payment check became enabled with empty fields | High | Accepted | Logged as DEF-CHK-01 and linked to FR-CHK-23; order submission was not performed. |
| Payment-check and guest-invoice behavior was not explored during initial exploration | High | Accepted | Earlier entry recorded these as verified; that was incorrect. FR-CHK-28 to 30 remain unverified until tested on a dedicated test account with instructor approval. |

## SRS-R8: My account follow-up

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| Guest access to My Account routes had no specified redirect target | Medium | Marked [verify] | FR-ACC-15 expects a redirect to `/auth/login`, but the inventory does not record this outcome. |
| Invoice product name mapping was not explicit | Low | Clarified | FR-ACC-11 maps `InvoiceResponse.invoicelines` and its nested `product.name` to the UI `Products` table. |
| FR-ACC-06 included an unsupported password field | Medium | Removed | FR-ACC-06 now covers only profile fields and the documented update API; password changes remain in FR-ACC-07–09. |

## SRS-R9: Scope, API traceability, and table consistency

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| Demo account identifiers and an admin account were listed in Section 2 | Medium | Removed | Deleted the demo-accounts table; credentials are managed outside the SRS, consistent with the Section 1 scope exclusion. |
| ContactRequest.name has no corresponding UI field | Medium | Kept API-only | Kept the 120-character schema limit in API-16, stated that rejection is untested, and kept FR-CON-15 out of Section 3. |
| Registration and guest-invoice response claims needed confirmation | Low | Confirmed | `openapi.json` documents `201` with `UserResponse` for `POST /users/register` and `200` with `InvoiceResponse` for `POST /invoices/guest`. |
| FR-ACC-15 placed an unverified redirect marker in the criterion | Low | Corrected | Kept `[verify]` in the Source cell only; the acceptance criterion states the expected redirect. |
| Contact form verification notes needed consistent placement | Low | Kept in Source | FR-CON-13 and FR-CON-14 retain their `[verify]` notes in the Source cells, not the criteria. |
| Earlier checkout verification status conflicted with the current unrun status | High | Reopened [verify] | FR-CHK-28–30 remain unverified in the current SRS; do not treat payment/order submission as executed without documented testing on a dedicated account and instructor approval. |
| Several functional rows lacked a space before the closing pipe | Low | Corrected | Normalized the affected rows in Sections 3.1 and 3.2; no missing trailing pipes were found. |
| Review-chat-derived evidence may not be an approved assignment tool | Medium | Accepted | Review-derived rows are not counted as approved-tool evidence until the instructor confirms that the tool is allowed. |

## SRS-R10: Non-functional target status and browser coverage

| Finding | Severity | Decision | Reason |
|---------|----------|----------|--------|
| NFR numerical targets were not measured or agreed | High | Marked as proposed | Added a Section 5 status note that all measures are proposed targets pending instructor approval; they are not reported as measured results. |
| Browser targets did not match B6 | Medium | Corrected | NFR-04 and NFR-05 now specify Chromium, Firefox, and WebKit. |

## Checkout verification status

SRS-R7 recorded an earlier confirmation and tag removal. The current SRS reopens FR-CHK-28–30 as unverified pending documented testing on a dedicated test account and instructor approval. The shared demo data precaution remains relevant for any future order testing.

---

## API-R1: Catalog endpoint traceability

| Finding | Severity | Decision | Reason |
|---|---|---|---|
| The OpenAPI documents catalog read endpoints without dedicated Section 4 API IDs | Medium | Mapped to existing functional IDs | Mapped `GET /products/search` to FR-CAT-15, `GET /categories` to FR-CAT-02 and FR-CAT-18–20, `GET /brands` to FR-CAT-22–23, and `GET /products/{productId}/related` to FR-CAT-38. The checks are API-side support for those functional requirements; no new SRS IDs were added. FR-CAT-16 remains UI-only because clearing search state is not endpoint behavior. |

## Rejected findings

| Rejected Copilot suggestion | Decision | Reason / evidence |
|---|---|---|
| FR-AUTH-12 should require password recovery not to set the password to `welcome02` | Rejected | The user clarified that the SRS records the existing practice application's behavior; the OpenAPI description says the endpoint sets `welcome02`. FR-AUTH-12 records that behavior. |
| Cite the API `between` parameter as evidence for the catalog slider's 0–200 bounds | Rejected | The API documents a price-range query parameter, not the UI slider bounds. The 0–200 range is sourced to Screen. |
| Require category and brand filters to combine with AND logic | Rejected | No evidence established AND rather than OR. FR-CAT-21 was kept as an unresolved decision instead of asserting either rule. |
| Remove the empty-search result from Section 3 until it is tested | Rejected after observation | The feature inventory records the observed no-results messages; FR-CAT-17 captures those messages as testable output. |
| Keep the first/last-page navigation criterion marked `[verify]` | Rejected after user check | The user reported checking catalog navigation and asked to remove the unverified marker; the source was changed to Screen. |
| Move NFR-03 availability out of Section 5 because a month of monitoring is unavailable | Rejected | The user chose to retain all 12 NFRs to meet the assignment minimum; NFR-03 remains explicitly a proposed target pending instructor approval. |
| Move NFR-09 reliability out of Section 5 because isolated testing is unavailable | Rejected | The user chose to retain all 12 NFRs to meet the assignment minimum; NFR-09 remains explicitly a proposed target pending instructor approval. |
| Move NFR-10 capacity out of Section 5 because load-generation infrastructure is unavailable | Rejected | The user chose to retain all 12 NFRs to meet the assignment minimum; NFR-10 remains explicitly a proposed target pending instructor approval. |
| Move NFR-11 recoverability out of Section 5 because backup/restore infrastructure is unavailable | Rejected | The user chose to retain all 12 NFRs to meet the assignment minimum; NFR-11 remains explicitly a proposed target pending instructor approval. |

---

## AI mistakes caught (for the reflection, `docs/14-test-summary.md`)

1. **Copilot made the `welcome02` reset a P1 requirement with no flag (SRS-R1, R6).**
   - Catch: review against the OpenAPI description, which says the endpoint sets `welcome02`.
   - Fix: FR-AUTH-12 records the behaviour as documented, with the risk logged in `docs/07-qa-strategy.md`.
   - Evidence: `docs/evidence/openapi.json`.
2. **Copilot cited status codes and required-field rules the spec does not document (SRS-R1).**
   - Catch: checked each cited code and `required` list against `openapi.json`.
   - Fix: the codes that are documented were kept; the required-field rules were tagged `[verify]` or removed.
   - Evidence: `docs/evidence/openapi.json`.
3. **I stated that the spec documents a `400` for invalid email format. It doesn't (SRS-R1).**
   - Catch: checked the spec for the forgot-password response.
   - Fix: the `400` is recorded only as "Bad Request" with no detail.
   - Evidence: `docs/evidence/openapi.json`.
4. **Copilot treated the UI's 6-character minimum and the API's 8 as one rule (SRS-R1).**
   - Catch: compared the UI and API sources side by side.
   - Fix: recorded as a conflict (FR-AUTH-28) and marked `[verify]`.
   - Evidence: `docs/evidence/feature-inventory.md` and `docs/evidence/openapi.json`.
5. **Copilot proposed an AND-logic rule for filters with no evidence (SRS-R3).**
   - Catch: no source supported AND over OR.
   - Fix: replaced with a test-first decision row (FR-CAT-21).
   - Evidence: `docs/evidence/feature-inventory.md`.
6. **Copilot cited `POST /carts/{id}` for an out-of-stock block the spec does not document (SRS-R3).**
   - Catch: searched the spec for an out-of-stock response.
   - Fix: Source set to `Screen`.
   - Evidence: `docs/evidence/openapi.json` and the live-site observation in `docs/evidence/a7-results.md`.
7. **Copilot left a placeholder in a requirement row (SRS-R4).**
   - Catch: the empty-search row contained `<exact result>`.
   - Fix: placeholder removed; the requirement moved to section 6 until tested.
   - Evidence: the SRS table in `docs/01-srs.md`.

---

## Finding count

Total findings logged: [recount] (SRS-R1 to R12). Rejected: 12.

## SRS-R11-A3

| Finding | Severity | Decision | Reason |
|---|---|---|---|
| FR-AUTH-01 is a token check only, not a UI sign-in outcome | Medium | Changed | Keep the API token assertion; add a separate UI sign-in outcome if needed. |
| FR-AUTH-15 does not state whether ages 18 and 75 are accepted | Medium | Changed | Add boundary cases after checking the age rule against the spec. |
| FR-AUTH-28 minimum-length conflict lacks exact expected messages | Medium | Changed | Kept open until the minimum is resolved; expected messages to be stated after resolution. |
| FR-CAT-17 marks observed messages as [verify] | Low | Accepted | Observed messages stay as observed; open question wording aligned. |
| FR-CAT-21 is an investigation, not a pass/fail requirement | Medium | Accepted | Converted to an open question until the filter logic is decided. |
| FR-CAT-28 requires an availability state not recorded in the inventory | Medium | Accepted | The live catalog shows an Out of stock badge only; in-stock cards have no availability label. Limit the criterion to the observed display. |
| FR-CAT-40 badge count rule is undefined | Low | Changed | Count rule to be decided and checked in the app. |
| FR-CHK-11 "invalid" billing fields undefined | Medium | Accepted | The inventory supports a disabled-until-valid gate, but does not define field-specific invalid values; keep those rules unasserted pending evidence. |
| FR-CHK-23 expected behaviour conflicts with observed behaviour | Medium | Accepted | Keep the expected rule; track the observed behaviour as a defect. |
| FR-CHK-31 no quantity bounds in the spec | Medium | Changed | Limits recorded as an open question, not invented. |
| FR-ACC-14 UI message detail stated as confirmed without [verify] | Medium | Accepted | The requirement is kept. Verified with a signed-in test customer: the message detail displayed its subject, message and status. The unauthenticated page returned 401 without showing message details. |
| NFR-01 and NFR-07 route and control sets undefined | Medium | Accepted | The route/locator and interactive-control inventories are not listed, so the measures cannot yet be reproduced or scored. |

## SRS-R12: Verification gaps from user review

| Finding | Severity | Decision | Reason |
|---|---|---|---|
| FR-CON-10, FR-CON-11, FR-CON-13 and API-16: the rejection status and message for over-limit input are not documented. The tested inputs are Subject 121 characters, Message 251 characters, Email 257 characters and name 121 characters. `POST /messages` documents only `200`, `404` and `405`. | Medium | Accepted | Not yet verified. Submission method: [UI form / direct API, your choice]. Observed status: [your result]. Observed message: [your result]. Instructor approval for submission: [yes / no]. Do not mark as passed until these are filled in. |
| FR-CON-14: the attachment control displays "Only files with the txt extension are allowed, and files must be 0kb." The enforcement behaviour is not recorded for a non-`.txt` file or a file over 0 KB. | Low | Accepted | Not yet verified. Non-`.txt` file: [your result]. File over 0 KB: [your result]. Message shown: [your result]. Instructor approval for submission: [yes / no]. |
| NFR-04: Chromium is the only browser that has been run. Firefox and WebKit results are not recorded. | Medium | Accepted | Chromium: [pass / fail]. Firefox: [your result]. WebKit: [your result]. Do not mark NFR-04 as passed until all three are recorded. |
| NFR-05: the responsive overflow check (`scrollWidth <= clientWidth` at 320, 375, 768, 1024, 1440 and 1920 px across three browsers, 18 combinations) has no recorded results. The check has not been written yet. | Medium | Accepted | Not yet verified. Overflow results: [your result, or "not run"]. Check written: [yes / no]. Do not mark NFR-05 as passed until results are recorded. |

## API-R2: Invalid-login mapping and UI state transitions

| Finding | Severity | Decision | Reason |
|---|---|---|---|
| TC-127 cited API-01 for invalid credentials | Medium | Corrected | API-01 covers valid login and token issuance, not invalid-login behavior. FR-AUTH-04 is the matching requirement. OpenAPI lists `401` for `POST /users/login`, and FR-AUTH-04 cites API `401`, so TC-127 keeps its expected status without a `[verify]` marker and now cites only FR-AUTH-04. |
| Login state transitions were not represented as automated UI cases | Low | Added | Added planned guest-to-guest invalid-login and guest-to-authenticated valid-login cases (TC-128 and TC-129) under the login section. The valid case uses variable names only and copies TC-001's Expected value. TC-127 also records the one-attempt, single-browser-project precaution for FR-AUTH-06 lockout risk. |

## TC-R1: test case review

| Finding | Severity | Affected rows | Decision | Reason |
|---|---|---|---|---|
| TC-R1-01: duplicate login rows | High | TC-001, TC-129 | Changed | TC-129 remains as a state-transition check and now references TC-001 for the full login assertion. |
| TC-R1-02: duplicate invalid-login behavior | High | TC-004, TC-128 | Changed | TC-128 remains as a state-transition check and now references TC-004 for the field-level credential check. |
| TC-R1-03: unresolved password-length conflict asserted as compliance | High | TC-015 | Accepted | TC-015 now documents the password-length conflict [verify] instead of claiming compliance. |
| TC-R1-04: valid contact submission lacks recorded approval | High | TC-093 | Rejected | Preconditions already require instructor approval. |
| TC-R1-05: combined API query rows do not demonstrate decision outcomes | Medium | TC-112 to TC-117 | Accepted | Each combination now states that the documented query values are accepted together and that the response is paginated product data. |
| TC-R1-06: payment allowlist lacks an unsupported-method negative case | Medium | TC-062 | Rejected | An unsupported-method negative would require submitting a payment request, which needs instructor approval. |
| TC-R1-07: Gift Card coverage lacks invalid-format boundaries | Medium | TC-071, TC-072 | Changed | Added manual invalid-number and invalid-validation-code format rows, with instructor approval required and no submission. |
| TC-R1-08: observed required-field evidence is incomplete | Medium | TC-089 | Accepted | TC-089 now asserts only the control labels recorded in docs/evidence/a7-results.md. |
| TC-R1-09: valid-login Expected value is vague | Medium | TC-001, TC-129 | Accepted | TC-001 and TC-129 now expect that `Sign in` is replaced by the authenticated user dropdown. |
| TC-R1-10: cart badge update rule is vague and unconfirmed | Medium | TC-044 | Accepted | TC-044 retains `[verify]` and explicitly records that the counting rule is unconfirmed. |
| TC-R1-11: Section 4 API requirements have missing row coverage | Medium | TC-098 to TC-127 | Changed | Each endpoint is mapped to an FR ID through the API traceability table in docs/08-test-plan.md. |
| TC-R1-12: FR-CAT-25 remains uncovered | Medium | FR-CAT-25 | Rejected | The admin panel is out of scope under SRS section 1, and the compliance review records this as a Conflict. |
| TC-R1-13: payment and guest-order requirements remain uncovered | Medium | FR-CHK-28 to FR-CHK-30 | Changed | Added blocked manual rows for these IDs; execution remains gated by instructor approval and is not performed. |
| TC-R1-14: UI/API composite Type value is outside the allowed values | Medium | TC-017 to TC-129 | Accepted | Composite Type values are normalized to one value, UI or API, per row. |
| TC-R1-15: Technique values are inconsistently capitalized | Medium | Technique column | Accepted | Technique values are normalized to equivalence partitioning, boundary value, decision table, or state transition. |
| TC-R1-16: login state-transition acceptance scenarios are missing | Medium | TC-128, TC-129; login.feature | Accepted | Added two matching state-transition scenarios to docs/09-acceptance/login.feature. |

Findings: 16, Accepted: 8, Changed: 5, Rejected: 3, Pending: 0
