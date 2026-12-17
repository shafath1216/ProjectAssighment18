# Execution Report

## Historical quarantine run record

- FR-CAT-16 (TC-028): Passed 4 consecutive full Chromium runs, 62/62 each time, on 2026-12-17.
- FR-CAT-26 (TC-033): Passed 4 consecutive full Chromium runs, 62/62 each time, on 2026-12-17.
- FR-CAT-07;FR-CAT-08: Passed 4 consecutive full Chromium runs, 62/62 each time, on 2026-12-17 (historical run record; this does not establish a fix).
- FR-ACC-15: Passed the same four full Chromium runs, 62/62 each time, on 2026-12-17.

## Defect candidate: home-page language selector

- Date: 2026-12-17
- Selector: `#language`
- Axe violation: `label-content-name-mismatch` (serious)
- Reproduction:
  1. Open `https://practicesoftwaretesting.com/`.
  2. Run an Axe scan for critical and serious impact violations.
  3. Observe `label-content-name-mismatch` reported for `#language`; its `aria-label` is "Select language", and Axe reports that visible text inside the button is not included in its accessible name.

## Quarantined tests

- **NFR-06 — axe smoke: home page has no critical or serious violations @smoke @known-defect**
  - Type: known defect.
  - Reason: NFR-06 axe smoke fails on serious `label-content-name-mismatch` on `#language`. Defect DEF-01, see [docs/12-defect-summary.md](./12-defect-summary.md).
  - Where it runs: locally and in the three B8 runs; excluded from CI only.
- **FR-CAT-07;FR-CAT-08 — descending and ascending price sort @regression @flaky-risk**
  - Type: flaky.
  - Reason: Price-order check (`expect.poll`, 5 s default) timed out on about 1 in 5 runs. Cause not yet confirmed. Quarantined with `@flaky-risk`; listed for explanation in B8.
  - Where it runs: locally and in the three B8 runs; excluded from CI only.
- **FR-CAT-11 — blank sort restores the default product order @regression @flaky-risk**
  - Type: flaky.
  - Reason: Price-order check (`expect.poll`, 5 s default) timed out on about 1 in 5 runs. Cause not yet confirmed. Quarantined with `@flaky-risk`; listed for explanation in B8.
  - Where it runs: locally and in the three B8 runs; excluded from CI only.

### Not yet classified: API-04/FR-CAT-07 price sort

- `tests/api/product-list.spec.js:110` failed in two full runs and passed when run alone.
- Cause under investigation: the failure occurs when a product with `co2_rating: null` appears on the first page.
- Classification is pending a check of the `co2_rating` schema in `docs/evidence/openapi.json`.

## Test data

- The live catalog contains products whose names start with "qa-" and descriptions start with "Created by automated tests".
- Example product ID: `01MA1DXRXW3R0CGS56G7KZS729`.
- The test that created these products is not yet confirmed.

**CI scope [verify]:** The new `tests.yml` excludes these tags. The existing `playwright.yml` still runs the unfiltered suite on pushes and pull requests; it was left unchanged as requested, so these tests remain included in that workflow.
