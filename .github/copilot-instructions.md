# Project rules for AI agents

You are working in a Playwright JavaScript automation project for Toolshop.
Follow these rules for every code change.

## Stack

- Playwright Test (@playwright/test) with JavaScript, Node 20+
- Reporter: built-in HTML (`playwright-report/`)
- CI is a later task (B7), not part of the stack

## Folder structure

- `src/pages/`: Page Object classes, one file per page
- `src/utils/`: pure helpers, no test logic (only if created)
- `tests/ui/` and `tests/api/`: spec files, mirroring app URL structure
- `tests/data/`: JSON test data
- `docs/08-test-plan.md`: test plan
- `docs/09-acceptance/`: acceptance scenarios (.feature)
- `docs/10-test-cases.csv`: test cases

## Coding conventions

- Import `test` and `expect` directly from `@playwright/test` in every spec
- Import JSON test data with `with { type: 'json' }`
- Use `test.describe` per feature area
- One logical assertion group per test
- Use `test.step` when a flow has more than 3 actions
- File names: kebab-case (`add-to-cart.spec.js`)
- Every test title carries its SRS ID, for example `FR-AUTH-01`, and a tag: `@smoke`, `@regression`, `@critical` or `@flaky-risk`

## Locator priority (STRICT)

1. `getByRole` with accessible name
2. `getByLabel` for form fields
3. `getByTestId` (attribute is `data-test-id`)
4. `getByText` only for genuinely static UI text
5. CSS / XPath: forbidden unless explicitly approved

## Page Object contract

- One class per page, extends `BasePage`
- Constructor takes `page` only
- All locators are declared in the constructor and not reassigned
- Action methods return a promise resolving to `undefined` or the next page object
- JavaScript syntax only; no TypeScript-only annotations
- No `expect()` calls inside page objects; assertions belong in tests
- No business logic in tests; put it in page objects or helpers

## Assertion rules

- Web-first assertions only (`expect(locator).toBeVisible()`)
- No `page.waitForTimeout`, ever
- No `waitForSelector`; use locator auto-waiting
- Custom timeouts only when justified in a code comment
- Never weaken an assertion to make a test pass. A failing test may be a real defect.

## Data, credentials and scope

- Never hardcode passwords or tokens. Read credentials only from `process.env` (`TEST_USER_EMAIL`, `TEST_USER_PASSWORD`).
- `.env` is never committed.
- Write data only with the team's own registered account. Never write to the shared demo accounts.
- Tests create and clean up their own data only where the spec documents a delete operation.
- Do not execute payment or order submission (FR-CHK-28 to FR-CHK-30) without instructor approval.
- The admin panel is out of scope (SRS section 1).
- Use `baseURL` from `playwright.config.js`; never hardcode the site URL in tests.

## Requirements traceability

- Requirement IDs follow the SRS prefixes: FR-AUTH, FR-CAT, FR-CHK, FR-ACC, FR-CON, API, NFR.
- Every test, test case and defect cites an SRS ID.
- Never invent endpoints, fields, messages or status codes. If it is not in `docs/evidence/`, write `[verify]` and ask.

## Forbidden

- Do not skip or comment out failing tests to make results green
- Do not use `page.evaluate` unless no MCP or Playwright locator alternative exists
- Do not commit `.env`, credentials, `storage-state.json`, or auth tokens
- Do not modify `playwright.config.js` without asking
- Do not add new npm dependencies without asking
- Do not use `page.pause()` in committed code

## When you (the agent) are unsure

- Ask a clarifying question before generating code
- Prefer a smaller, focused change over a big refactor
- If a required file does not exist, ask before creating it
- If a rule conflicts with the SRS or the brief, stop and report the conflict instead of choosing