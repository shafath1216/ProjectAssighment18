# Practice Software Testing — Automated QA Project

Automated test suite for the Toolshop demo app.

- UI: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com

**Demo video (5 minutes):** https://drive.google.com/file/d/1riWPp54nvAlhdOkYJR6WLTHREF1SLRPp/view?usp=sharing

## AI tool and model

- Tool: GitHub Copilot Chat (Agent mode)
- Model: Copilot Fusion
- Used for: drafting test cases, Gherkin scenarios, Playwright specs, CI workflow and documentation. Every AI output was reviewed and checked against the SRS and test results. See `docs/00-ai-usage-log.md` and `docs/00-ai-review-log.md`.

## Project structure

- `docs/` — SRS, test cases, acceptance scenarios, execution report, defect summary, traceability matrix and test summary.
- `tests/api/` — API tests.
- `tests/ui/` — UI tests, including the end-to-end journey and data-isolation test.
- `.github/workflows/tests.yml` — CI workflow.
- `playwright.config.js` — Playwright configuration (projects: chromium, firefox, webkit).

## Setup

Requirements: Node.js 20 or later.

```bash
npm ci
npx playwright install --with-deps
```

Create a local `.env` file from `.env.example`:

```
TEST_USER_EMAIL=your-test-account@example.com
TEST_USER_PASSWORD=your-test-password
```

`.env` is git-ignored. Never commit real credentials. The test account is used for write actions only. Do not use a shared demo account.

## Running the tests

```bash
# All tests, all browsers
npx playwright test

# Chromium only, as in CI
npx playwright test --project=chromium --grep-invert "@known-defect|@flaky-risk"

# Open the HTML report
npx playwright show-report
```

Tags:
- `@smoke`, `@regression`, `@critical` — test priority and scope.
- `@known-defect` — the test fails because of a known product defect. Excluded from CI.
- `@flaky-risk` — the test is intermittent. Excluded from CI.

## CI

GitHub Actions runs `tests.yml` on every push. It runs chromium with the tag filter above, uses the test credentials from GitHub Secrets (`TEST_USER_EMAIL`, `TEST_USER_PASSWORD`), and uploads the HTML report as an artifact.

## Known issues and quarantined tests

- Five tests are excluded from CI as known defects or dependent tests (see `docs/11-execution-report.md`). They still run locally.
- Defects are tracked as GitHub Issues and summarised in `docs/12-defect-summary.md`.

## Documentation

- [Execution report](docs/11-execution-report.md)
- [Defect summary](docs/12-defect-summary.md)
- [Requirement traceability](docs/13-traceability.md)
- [Test summary and go/no-go](docs/14-test-summary.md)