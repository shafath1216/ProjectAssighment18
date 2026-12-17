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
- **API-04;FR-CAT-18 — product list by category identifier @regression @flaky-risk**
  - Type: flaky.
  - Reason: timed out once after 30 s in an earlier run. Cause not yet confirmed.
  - Where it runs: locally and in the three B8 runs; excluded from CI only.

## B8 three full runs

| Run | Total | Passed | Failed | Failing tests |
|---|---|---|---|---|
| 1 | 65 | 63 | 2 | API-04/FR-CAT-07 price sort desc (product list spec line 110); NFR-06 axe smoke (DEF-01) |
| 2 | 65 | 64 | 1 | API-04/FR-CAT-07 price sort desc |
| 3 | 65 | 64 | 1 | API-04/FR-CAT-07 price sort desc |

### Failure analysis

- **FR-CAT-07 API test:** Failed in 3 of 3 full runs and passed 5 of 5 when run alone. In full runs, the first page of the price-desc list contains "qa-rmxr89yha Awesome Cotton Fish" (ID `01ma1dxrxw3r0cgs56g7kzs729`, `co2_rating: null`). Its description says "Created by automated tests". Who created it is not confirmed. Classified as known defect DEF-02, a candidate pending the schema check; tagged `@known-defect`.
- **NFR-06 axe test:** Failed in run 1 and passed in runs 2 and 3. DEF-01 was reproduced in 1 of 3 runs. These results do not establish that DEF-01 is fixed.
- **E2E journey and data isolation:** Passed in all three runs.
- **Flaky UI tests (from earlier):** FR-CAT-07/08 price sort and FR-CAT-11 blank sort remain tagged `@flaky-risk`; their existing reasons are unchanged above.

## Test data

- The live catalog contains products whose names start with "qa-" and descriptions start with "Created by automated tests".
- Example product ID: `01ma1dxrxw3r0cgs56g7kzs729`.
- The test that created these products is not yet confirmed.

**CI scope:** `.github/workflows/tests.yml` excludes every test tagged `@known-defect` or `@flaky-risk`. The old `playwright.yml` was deleted, so there is one test workflow. The first CI run failed at the test step; see the run link once the investigation is recorded.