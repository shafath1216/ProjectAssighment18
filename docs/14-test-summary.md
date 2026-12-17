# Test Summary

## Results

- CI (`tests.yml`, chromium, tag filter applied): 55 tests run, all passed. See [execution report](./11-execution-report.md).
- Local full run (chromium): 65 tests, 64 passed, 1 failed (API-04;FR-CAT-07 price desc, `@known-defect`).
- Full B8 runs (chromium, three runs): run 1 63 passed / 2 failed; run 2 64 passed / 1 failed; run 3 64 passed / 1 failed. The failing tests were the price-desc API test and, in run 1, the NFR-06 axe test.

## Coverage

See the [requirement traceability report](./13-traceability.md).

- P1 requirements: 87. All 87 are traced to test cases and a status.
- P1 requirements with at least one automated test: 36 (41.4%).
- P1 requirements not automated: 51. Most are checkout payment and guest order steps that need instructor approval, plus account pages that need the team's dedicated test account.

## Open defects

- **DEF-01:** Open, intermittent. Failed in B8 run 1; passed in runs 2 and 3 and in the latest local run. [Issue #1](https://github.com/shafath1216/ProjectAssighment18/issues/1).
- **DEF-02:** Candidate. Pending check of `docs/evidence/openapi.json` `co2_rating` schema. [Issue #2](https://github.com/shafath1216/ProjectAssighment18/issues/2).
- **DEF-CHK-01:** Open. Screenshot evidence still to be captured. [Issue #3](https://github.com/shafath1216/ProjectAssighment18/issues/3).
- **DEF-CHK-02:** Candidate; unconfirmed.

## Risks

- **Excluded from CI:** the end-to-end journey, FR-ACC-15 guest routes and the FR-CHK-01 data-isolation test are tagged `@known-defect` and do not run in CI. The journey is the only end-to-end checkout test, so CI does not cover checkout until it is fixed.
- **Shared catalog:** other automated runs add products to the shared catalog, including products with null `co2_rating`. Product-list tests depend on what is in the catalog, which is why they failed in CI.
- **Test account password:** expires after one or two logins, which causes login-dependent tests to fail.
- **Manual coverage:** 51 of 87 P1 requirements have no automated test. Payment and guest order steps are blocked until instructor approval is given.

## Go/No-Go

**Recommendation: GO**

I recommend GO. CI is green on the excluded-tests setup, and 64 of 65 tests pass locally. The one local failure (FR-CAT-07 price-desc API) is a candidate defect (DEF-02) pending a schema check. The checkout journey passes locally but is excluded from CI, so CI does not cover checkout until it is fixed. 51 of 87 P1 requirements have no automated test, and DEF-01 and DEF-CHK-01 remain open. These limitations are documented in the risks section.

## Reflection

| AI error | What was actually true | How I caught it |
|---|---|---|
| The AI reported a rejected finding count of 8 in the review log. | The correct count was 12 based on the final decided rows. | I manually checked and counted the decided rows in the review log. |
| Copilot claimed that the UI sort entries and defect rows were already correct. | The entries still contained inaccuracies. | I used `Select-String` to inspect the relevant entries in the files. |
| The AI returned a pasted version of the review log without preserving the `[verify]` tags. | The tags were required to retain the verification context. | I compared the returned version against the original and restored the missing tags. |
| The AI proposed traceability statuses that were not checked against CI results. FR-ACC-15 was marked Passed even though the latest CI run failed it. | Statuses must be supported by recorded execution results, not assumed. | I compared the traceability entries against the Playwright test files and CI results. |
| The AI treated the output of `npx playwright test --list` as proof that the listed tests passed. | `--list` shows which tests the filter selects, not whether they passed. The evidence was CI's "55 passed" summary. | I separated the output of `--list` from the actual execution results. |