# Project rules

App under test: Toolshop, UI at https://practicesoftwaretesting.com, API spec in docs/evidence/openapi.json.
Stack: Playwright with JavaScript, Node 20+, GitHub Actions.

Rules:
- Never invent endpoints, fields, messages or status codes. If it is not in docs/evidence/, write [verify] and ask me.
- Requirement IDs follow the SRS prefixes (FR-AUTH, FR-CAT, FR-CHK, FR-ACC, FR-CON, API, NFR). Every design element, test case and bug cites an SRS ID.
- Mark anything you are not sure about with [verify].
- Never hardcode passwords or tokens. Read them from process.env. .env is never committed.
- Never weaken an assertion to make a test pass. A failing test may be a real defect.
- Acceptance criteria must be pass/fail. Never use "fast", "easy", "user-friendly" or "properly".
- Plan first. Do not edit files until I approve the plan.