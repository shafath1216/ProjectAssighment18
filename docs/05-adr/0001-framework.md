# 0001 Test framework

**Status:** Accepted

## Context

The project tests the Toolshop web UI and REST API. The assignment requires Playwright with JavaScript or TypeScript and test coverage on Chromium, Firefox, and WebKit. The team is one person using AI tools, so the framework should support UI and API checks with reviewable evidence and manageable setup.

## Options considered

### Playwright Test (JavaScript)
**Pros:** Meets the assignment's Playwright and JavaScript requirement; supports Chromium, Firefox, and WebKit; includes API request testing, traces, and HTML reports.
**Cons:** Requires installing and maintaining Playwright's browser binaries in addition to the Node.js dependency.

### Cypress
**Pros:** Provides a JavaScript end-to-end test runner and an interactive workflow for running and debugging browser tests.
**Cons:** Does not meet the assignment's named Playwright requirement. Fit for all three required engines and the project's evidence needs must be verified [verify].

### Selenium with WebdriverIO
**Pros:** Provides JavaScript/TypeScript browser automation through the WebDriver ecosystem and supports multiple browser drivers.
**Cons:** Does not meet the assignment's named Playwright requirement. Driver setup and the required API and evidence workflow would need additional configuration [verify].

## Decision

Use Playwright Test with JavaScript. It meets the assignment's framework and language requirement, supports the three required browser engines, includes API request testing for the REST API, and provides built-in traces and HTML reports for evidence.

### Tooling
- Playwright Test is the runner configured by `playwright.config.js` and used for `tests/`.
- The Playwright CLI may run and inspect tests; it does not change this decision.
- Planner, generator, and healer AI agents are optional. The author must review every generated or healed test, must not weaken an assertion to make a test pass, and must deliberately break the behavior to confirm that the test fails.

## Consequences

- Test code is organized under `tests/ui` and `tests/api`.
- Playwright Test must be installed in B5, and Playwright must install the Chromium, Firefox, and WebKit browsers.
- AI-generated and healed tests follow the review and deliberate-break rule above.
- This ADR records a decision; it does not claim that tests have been written or run.

## Links

- SRS: [01-srs.md](../01-srs.md) — NFR-04, NFR-05, and FR-AUTH-01 as an API test example.
- Architecture: [02-architecture.md](../02-architecture.md#2-endpoint-table), section 2.
