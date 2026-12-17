# Defect Summary

| ID | Title | Related requirement | Status | Evidence |
|----|-------|---------------------|--------|----------|
| DEF-01 | Language selector accessible name does not include visible text | NFR-06 | Open | Axe result in [11-execution-report.md](./11-execution-report.md); test in [accessibility.spec.js](../tests/ui/accessibility.spec.js). |
| DEF-02 | Product list may contain null CO₂ ratings | API-04; FR-CAT-07 | Candidate. Pending check of docs/evidence/openapi.json co2_rating schema. | [B8 three full runs](./11-execution-report.md#b8-three-full-runs). |
| DEF-CHK-01 | Credit Card payment check is enabled while all fields are empty | FR-CHK-23 | Open | Exploratory observation recorded in [feature-inventory.md](./evidence/feature-inventory.md), Step 4: Payment. A screenshot or trace showing this specific state has not been captured. |
| DEF-CHK-02 | Checkout logs an error when cart state is null (candidate) | FR-CHK-23 | Candidate; unconfirmed | [a7-FR-CHK-23.png](./evidence/a7-FR-CHK-23.png); console: `TypeError: Cannot read properties of null (reading 'cart_items')`. |

## DEF-01 — Language selector accessible name mismatch

- **Related requirement:** NFR-06.
- **Severity:** Medium.
- **Steps to reproduce:** Open practicesoftwaretesting.com and inspect the button with `id="language"`.
- **Expected:** The accessible name includes the visible text "EN", as required by WCAG 2.5.3.
- **Actual:** The button has `aria-label="Select language"` while its visible text is "EN".
- **Evidence:** Axe result in [11-execution-report.md](./11-execution-report.md); automated check in [accessibility.spec.js](../tests/ui/accessibility.spec.js).
- **GitHub Issue:** [shafath1216/ProjectAssighment18#1](https://github.com/shafath1216/ProjectAssighment18/issues/1)

## DEF-02 — Product list co2_rating null (candidate)

- **Related requirements:** API-04; FR-CAT-07.
- **Severity:** TBD.
- **Status:** Candidate. Pending check of docs/evidence/openapi.json co2_rating schema.
- **Steps to reproduce:** Run API-04 in `tests/api/product-list.spec.js` (line 110) against `GET /products`; observe a product with `co2_rating: null`.
- **Expected:** The test expects `co2_rating` to be a string; the intended schema contract is pending the OpenAPI check.
- **Actual:** `GET /products` returns `co2_rating: null` for some products.
- **B8 evidence:** `API-04;FR-CAT-07 product list sort price desc` failed in runs 1, 2, and 3. The affected product was `qa-rmxr89yha Awesome Cotton Fish`, ID `01ma1dxrxw3r0cgs56g7kzs729`.
- **Evidence:** [B8 three full runs](./11-execution-report.md#b8-three-full-runs).
- **GitHub Issue:** [shafath1216/ProjectAssighment18#2](https://github.com/shafath1216/ProjectAssighment18/issues/2)

## DEF-CHK-01 — Credit Card payment check enabled with empty fields

- **Steps to reproduce:** Open checkout Payment, select Credit Card, and leave all four Credit Card fields empty.
- **Expected:** `Check payment` remains disabled until all Credit Card fields are valid (FR-CHK-23).
- **Actual:** The exploratory inventory records that `Check payment` became enabled immediately after selecting Credit Card, with all fields empty.
- **Impact:** A user can attempt payment checking without entering the required Credit Card details.
- **Order status:** No payment check or order submission was performed for this defect report.
- **Evidence note:** Capture a screenshot or trace of the enabled button with empty fields if the behavior is safely reproducible.
- **GitHub Issue:** [shafath1216/ProjectAssighment18#3](https://github.com/shafath1216/ProjectAssighment18/issues/3)

## DEF-CHK-02 — Checkout console error when cart state is null (candidate)

- **Steps observed:** Opened `/checkout` directly as a guest without adding an item to the cart.
- **Expected:** [verify] The SRS does not define the expected behavior for direct checkout navigation with no cart; confirm the intended empty-cart state before classifying this as a defect.
- **Actual:** Only the checkout stepper rendered. The browser console reported `TypeError: Cannot read properties of null (reading 'cart_items')`. No payment-check request was sent.
- **Status:** Candidate observation, not a confirmed defect.
- **Related requirement:** FR-CHK-23. This is separate from DEF-CHK-01, which concerns the enabled Credit Card payment check with empty fields.
- **Evidence:** [a7-FR-CHK-23.png](./evidence/a7-FR-CHK-23.png).

## Observations (not classified as defects)

| ID | Observation | Related requirement | Evidence |
|----|-------------|---------------------|----------|
| OBS-ACC-01 | During a guest request to `/account`, `GET /users/refresh` returned `500`; the browser ended at `/auth/login` as required by FR-ACC-15. The refresh status is recorded as an observation, not a confirmed defect. | FR-ACC-15 | [a7-FR-ACC-15.png](./evidence/a7-FR-ACC-15.png) |
