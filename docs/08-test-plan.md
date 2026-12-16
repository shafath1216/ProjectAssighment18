## Login and registration

### Scenario login-registration.1: Registered customer login
- **SRS IDs:** FR-AUTH-01
- **Priority:** P1
- **Tags:** @smoke | @critical
- **Risk:** R-01
- **Preconditions:** the team's test account
- **Steps:**
  1. Open `/auth/login` and enter the team's registered email and password → the form accepts the credentials.
  2. Select `Login` → expected: `Sign in` is replaced by the authenticated user dropdown and `POST /users/login` returns `200` with `access_token`, `token_type` = `Bearer` and `expires_in`.
- **Assertions:** Authentication succeeds and no success UI or API behavior is altered.
- **Edge cases:** Valid registered customer credentials only.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires a valid team account and successful login.

### Scenario login-registration.2: Empty login fields
- **SRS IDs:** FR-AUTH-02, FR-AUTH-03
- **Priority:** P1
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/login` and leave both fields empty → select `Login` → the form shows `Email is required` and `Password is required`.
- **Assertions:** Both exact required-field messages are visible after one empty submission.
- **Edge cases:** Empty email and empty password in the same submission.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.3: Malformed login email
- **SRS IDs:** FR-AUTH-07
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Enter a clearly malformed, non-personal email on `/auth/login` and select `Login` → expected: login is rejected and no token is issued; [verify: malformed-email message not confirmed].
- **Assertions:** Login is rejected and no token is issued.
- **Edge cases:** Email not in valid email format.
- **Status:** [verify: malformed-email message not confirmed]
- **Automation:** @manual
- **Manual reason:** Expected malformed-email message not yet confirmed in the browser.

### Scenario login-registration.3a: Wrong or unregistered login credentials
- **SRS IDs:** FR-AUTH-04
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Enter clearly invalid, non-personal credentials and select `Login` → expected: the form shows `Invalid email or password` and no token is issued.
- **Assertions:** Invalid credentials are rejected and no token is issued.
- **Edge cases:** Wrong password or unregistered email.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.3b: Disabled account login
- **SRS IDs:** FR-AUTH-05
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** isolated disabled-account test setup; no shared demo account
- **Steps:**
  1. Call `POST /users/login` for a disabled account → expected: API returns `403` and no token is issued.
- **Assertions:** The login API rejects the disabled account without issuing a token.
- **Edge cases:** Disabled account.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires access to a protected disabled-account setup.

### Scenario login-registration.3c: Locked account login
- **SRS IDs:** FR-AUTH-06
- **Priority:** P2
- **Tags:** @regression
- **Risk:** none
- **Preconditions:** isolated locked-account test setup; no shared demo account
- **Steps:**
  1. Call `POST /users/login` for an account locked after too many failed attempts → expected: API returns `423` and no token is issued.
- **Assertions:** The login API rejects the locked account without issuing a token.
- **Edge cases:** Account locked after repeated failures.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Requires access to a protected locked-account setup.

### Scenario login-registration.4: Login registration and recovery links
- **SRS IDs:** FR-AUTH-08, FR-AUTH-09
- **Priority:** P2
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/login` and select `Register your account` → expected: the app navigates to `/auth/register`.
  2. Return to `/auth/login` and select `Forgot your Password?` → expected: the app navigates to `/auth/forgot-password`.
- **Assertions:** Selecting `Register your account` navigates to `/auth/register`; selecting `Forgot your Password?` navigates to `/auth/forgot-password`.
- **Edge cases:** Direct navigation state and browser history are not required.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.5: Password recovery empty email
- **SRS IDs:** FR-AUTH-11
- **Priority:** P1
- **Tags:** @smoke | @regression
- **Risk:** none
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/forgot-password` and leave Email empty → select `Set New Password` → the form shows `Email is required`.
- **Assertions:** The exact required-field message is visible after an empty submission.
- **Edge cases:** Empty email only.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.6: Password recovery with registered email
- **SRS IDs:** FR-AUTH-10, FR-AUTH-12
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-02
- **Preconditions:** the team's test account
- **Steps:**
  1. Call `POST /users/forgot-password` with the team's registered email → expected: API `200`.
  2. Confirm the team's dedicated account password becomes `welcome02` only after successful recovery → expected: the account password is set to `welcome02`.
  3. Do not perform this recovery against a shared demo account or any account outside the team's dedicated test setup.
- **Assertions:** Recovery succeeds only for the owned account and the fixed reset behavior matches FR-AUTH-12.
- **Edge cases:** Registered email success and no use of shared accounts.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Successful recovery changes the team's test account password.

### Scenario login-registration.7: Registration name boundaries
- **SRS IDs:** FR-AUTH-13, FR-AUTH-14
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** isolated registration test data
- **Steps:**
  1. Submit `POST /users/register` with otherwise valid data and a first name of 1 or 40 characters → expected: the request is not rejected for first name.
  2. Submit `POST /users/register` with otherwise valid data and a first name of 0 or 41 characters → expected: `422`.
  3. Submit `POST /users/register` with otherwise valid data and a last name of 1 or 20 characters → expected: accepted for last name.
  4. Submit `POST /users/register` with otherwise valid data and a last name of 0 or 21 characters → expected: `422`.
- **Assertions:** Name boundaries match the documented lengths and no write occurs outside isolated test setup.
- **Edge cases:** First name 1/40/0/41 characters; last name 1/20/0/21 characters.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Boundary cases include valid registration requests that can create accounts.

### Scenario login-registration.8: Registration date of birth and malformed format
- **SRS IDs:** FR-AUTH-15, FR-AUTH-16
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** guest/fresh state for UI validation; isolated API test data for age boundaries
- **Steps:**
  1. Submit a DOB not in `YYYY-MM-DD` format → expected: `Please enter a valid date in YYYY-MM-DD format.`.
  2. Submit `POST /users/register` with DOB exactly 18 or exactly 75 years ago → expected: accepted for the age rule.
  3. Submit `POST /users/register` with DOB less than 18 or more than 75 years ago → expected: `422`.
- **Assertions:** The form shows the specified message for malformed dates; the API accepts the documented age boundaries and rejects out-of-range ages.
- **Edge cases:** Exactly 18 years, exactly 75 years, below 18, above 75, malformed format.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Accepted age-boundary API cases can create accounts.

### Scenario login-registration.9: Empty registration required fields
- **SRS IDs:** FR-AUTH-13, FR-AUTH-14, FR-AUTH-16, FR-AUTH-17, FR-AUTH-18, FR-AUTH-19, FR-AUTH-20, FR-AUTH-21, FR-AUTH-22, FR-AUTH-23, FR-AUTH-24, FR-AUTH-26, FR-AUTH-27
- **Priority:** P1
- **Tags:** @smoke | @regression
- **Risk:** R-03
- **Preconditions:** guest/fresh state
- **Steps:**
  1. Open `/auth/register` and select `Register` with all fields empty → expected: required-field messages appear for first name, last name, DOB, country, postcode, house number, street, city, state, phone, email, and password.
- **Assertions:** Expected empty-submit messages include `First name is required`, `Last name is required`, `Please enter a valid date in YYYY-MM-DD format.`, `Country is required`, `Postcode is required`, `House number is required`, `Street is required`, `City is required`, `State is required`, `Phone is required.`, `Email is required`, and `Password is required`.
  - Messages listed are expected values from docs/evidence/feature-inventory.md, not observed in this run.
- **Edge cases:** Empty values for every required field.
- **Status:** planned
- **Automation:** @automated

### Scenario login-registration.10: Registration address and phone boundaries
- **SRS IDs:** FR-AUTH-17, FR-AUTH-18, FR-AUTH-19, FR-AUTH-20, FR-AUTH-21, FR-AUTH-22, FR-AUTH-23
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** isolated registration test data
- **Steps:**
  1. Submit `POST /users/register` with empty or over-limit address/phone values as separate API cases → expected: empty street, house number, postal code, city, state, country, and phone values are rejected; 71-character street, 11-character house number, 11-character postal code, 41-character city/state/country, and 25-character phone return `422`.
- **Assertions:** Each over-limit and empty value is rejected according to the documented `422` boundary rules.
- **Edge cases:** Street 70/71; house number 10/11; postal code 10/11; city/state/country 40/41; phone 24/25.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Registration boundary requests are not sent by the planner; they are deferred to the B6 API tests against the team's isolated setup.

### Scenario login-registration.11: Registration email boundaries and duplicate email
- **SRS IDs:** FR-AUTH-24, FR-AUTH-25
- **Priority:** P1
- **Tags:** @critical | @regression
- **Risk:** R-01
- **Preconditions:** isolated registration test data
- **Steps:**
  1. Submit `POST /users/register` with otherwise valid data and a well-formed email of 256 characters or fewer → expected: email accepted.
  2. Submit `POST /users/register` with an empty, malformed, or 257-character email → expected: `422`.
  3. Submit `POST /users/register` with an email already used by an account → expected: API `409` and no duplicate account.
- **Assertions:** Email format and length are enforced and duplicate registration is prevented.
- **Edge cases:** Empty; malformed; 256-character; 257-character; already registered.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Registration boundary requests are not sent by the planner; they are deferred to the B6 API tests against the team's isolated setup.

### Scenario login-registration.12: Registration password rules and UI/API length conflict
- **SRS IDs:** FR-AUTH-26, FR-AUTH-27, FR-AUTH-28
- **Priority:** P1
- **Tags:** @critical | @flaky-risk
- **Risk:** R-03
- **Preconditions:** isolated UI/API validation; no successful account creation
- **Steps:**
  1. Submit `POST /users/register` with a 7-character password or an 8-character password missing an uppercase letter, lowercase letter, number, or symbol → expected: the request is rejected.
  2. Submit `POST /users/register` with an 8-character password containing all four character types → expected: the length and character checks pass.
  3. Compare the `/auth/register` form and `POST /users/register` using a 6-character password → expected: both enforce the same minimum length; [verify: the UI/API minimum-length conflict is unresolved].
- **Assertions:** The form and API enforce the same minimum password length and the password must contain uppercase, lowercase, a number, and a symbol.
- **Edge cases:** 6/7/8 characters; missing uppercase, lowercase, number, or symbol.
- **Status:** [verify: the UI/API minimum-length conflict is unresolved (R-03)]
- **Automation:** @manual
- **Manual reason:** Full registration-form submission with a 6-character password is needed to confirm the UI/API conflict; no valid account is created.

### Scenario login-registration.13: Successful customer registration
- **SRS IDs:** FR-AUTH-29
- **Priority:** P1
- **Tags:** @critical | @smoke
- **Risk:** R-01
- **Preconditions:** isolated team-owned registration data
- **Steps:**
  1. Call `POST /users/register` with valid `first_name`, `last_name`, `dob`, `email`, and `password` → expected: API `201` and one customer account is created.
- **Assertions:** The successful write occurs only in the isolated team-owned setup and returns `201`.
- **Edge cases:** Minimum required fields and valid field formats.
- **Status:** planned
- **Automation:** @manual
- **Manual reason:** Successful registration creates an account.

**Not covered (and why):**
- Login success, invalid credential API outcomes, disabled/locked accounts, and successful registration API writes require valid or stateful test setup and are not executed.
- Password-recovery API success/reset behavior is state-changing and restricted to the team's dedicated account, so it is planned but not executed.
- Registration over-limit, duplicate-email, DOB-age, name, address, phone, and password API boundaries require isolated API submissions or account writes and are planned rather than executed.