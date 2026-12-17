# Quarantine and CI Prompt

```text
In D:\ProjectAssignment18, make these edits directly. Do not run the full test suite and do not touch the live site.

1. tests/ui/accessibility.spec.js: add @known-defect after @smoke in the test titled "NFR-06 axe smoke: home page has no critical or serious violations".
2. tests/ui/catalog-filters.spec.js: add @flaky-risk after @regression in the tests titled "FR-CAT-07;FR-CAT-08 descending and ascending price sort" and "FR-CAT-11 blank sort restores the default product order". Do not change any assertion.
3. Create .github/workflows/tests.yml: on push; Node 20 with npm cache; npm ci; npx playwright install --with-deps chromium; npx playwright test --project=chromium --grep-invert "@known-defect|@flaky-risk"; upload playwright-report/ with if: always(); env TEST_USER_EMAIL and TEST_USER_PASSWORD from secrets.TEST_USER_EMAIL and secrets.TEST_USER_PASSWORD. Do not change other files in .github/workflows/.
4. Add a "Quarantined tests" section to docs/11-execution-report.md: the axe test is a known defect (DEF-01, NFR-06, #language label mismatch); the two sort tests are flaky (price-order expect.poll timed out about 1 in 5 runs, cause not confirmed). Both are excluded from CI only and still run locally and in the three B8 runs.
5. Add a DEF-01 entry to docs/12-defect-summary.md: NFR-06, Medium, button id="language" has aria-label "Select language" but visible text "EN", WCAG 2.5.3, test tests/ui/accessibility.spec.js.

Show me the git diff when done. Never write a password or token into any file.
```
