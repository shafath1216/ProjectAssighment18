# 0002 Test data and auth strategy

**Status:** Accepted

## Context

Toolshop is a public demo with shared data. The brief forbids changing or deleting other users' data. Automation needs a team-created registered account for login and UI tests, and passwords must never be committed. No account or test-data state is assumed to exist before the team creates it.

## Options considered

### Shared demo accounts for all tests
**Pros:** Avoids account-provisioning work and offers a quick way to start UI checks.
**Cons:** Tests can interfere with other users' data, violates the brief's data constraint, and cannot guarantee isolation.

### One registered test account created by the team, with API setup and teardown
**Pros:** Gives login and UI tests a team-owned identity; the same account can be loaded once by auth setup; test data can be created through documented API operations.
**Cons:** Shared-demo state can persist between tests; reliable isolation and cleanup are still required, and cleanup is limited to documented operations.

### A fresh registered user per test run through `POST /users/register`
**Pros:** Provides a distinct account identity for each run and reduces collisions with state left by earlier runs.
**Cons:** Repeats account provisioning and may leave user records behind. `DELETE /users/{userId}` is documented, but using it to remove the team's test account requires confirmation of its authorization and behavior [verify].

## Decision

Use one registered account created by the team for login and UI tests. Read `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` from `.env` and load them once in an auth setup step. Create test data through documented API endpoints and remove it afterward only where documented DELETE operations allow. Never write to shared demo accounts. Do not execute payment or order submission for FR-CHK-28 to FR-CHK-30 until the instructor approves.

## Secrets

- Never commit `.env`.
- `.env.example` lists `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` as names only, with no values.
- CI reads the credentials from GitHub Secrets and supplies them as environment variables.

## Consequences

- A data-isolation test is required to verify test actions use only the team's own account and data.
- Routine cleanup is limited to documented `DELETE /favorites/{favoriteId}` and `DELETE /carts/{cartId}/product/{productId}` operations. The spec also documents `DELETE /users/{userId}`, but using it for account cleanup remains [verify].
- Cleanup behavior not confirmed in the target environment is [verify]. Any data that cannot be removed is recorded as a known leftover.

## Links

- SRS: [01-srs.md](../01-srs.md) — FR-ACC-03, FR-ACC-04, FR-ACC-06, FR-ACC-09, and FR-CHK-28 to FR-CHK-30.
- Architecture: [02-architecture.md](../02-architecture.md#4-test-seams), section 4 (Test seams).
