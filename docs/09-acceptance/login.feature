Feature: Login and registration

  @smoke @critical @manual @login-registration
  # SRS: FR-AUTH-01
  Scenario: Registered customer login
    Given the team's dedicated test account
    When I open "/auth/login" and enter "TEST_USER_EMAIL" and "TEST_USER_PASSWORD"
    Then the form accepts the credentials
    When I select "Login"
    Then "Sign in" is replaced by the authenticated user dropdown
    And POST /users/login returns 200 with access_token, token_type "Bearer", and expires_in
    And authentication succeeds and no success UI or API behavior is altered

  @smoke @regression @automated @login-registration
  # SRS: FR-AUTH-02, FR-AUTH-03
  Scenario: Empty login fields
    Given a guest session on "/auth/login"
    When I select "Login" with both fields empty
    Then "Email is required" and "Password is required" are visible

  @regression @manual @login-registration
  # SRS: FR-AUTH-07
  Scenario: Malformed login email
    Given a guest session on "/auth/login"
    When I enter a clearly malformed, non-personal email and select "Login"
    Then login is rejected and no token is issued
    # [verify: malformed-email message not confirmed]

  @critical @regression @automated @login-registration
  # SRS: FR-AUTH-04
  Scenario: Wrong or unregistered login credentials
    Given a guest session on "/auth/login"
    When I enter clearly invalid, non-personal credentials and select "Login"
    Then the form shows "Invalid email or password"
    And no token is issued

  @critical @regression @automated @login-registration
  # SRS: FR-AUTH-04
  Scenario: Invalid credentials preserve guest state
    Given a guest session on "/auth/login"
    When I enter invalid@example.invalid and invalid-non-personal-value and select "Login"
    Then the form shows "Invalid email or password"
    And the user remains a guest
    And no token is issued

  @smoke @critical @automated @login-registration
  # SRS: FR-AUTH-01
  Scenario: Valid login transition from guest state
    Given a guest session on "/auth/login"
    When I enter "TEST_USER_EMAIL" and "TEST_USER_PASSWORD" and select "Login"
    Then "Sign in" is replaced by the authenticated user dropdown

  @regression @manual @login-registration
  # SRS: FR-AUTH-05
  Scenario: Disabled account login
    Given an isolated disabled-account test setup and no shared demo account
    When I call POST /users/login for a disabled account
    Then the API returns 403
    And no token is issued

  @regression @manual @login-registration
  # SRS: FR-AUTH-06
  Scenario: Locked account login
    Given an isolated locked-account test setup and no shared demo account
    When I call POST /users/login for an account locked after too many failed attempts
    Then the API returns 423
    And no token is issued

  @smoke @regression @automated @login-registration
  # SRS: FR-AUTH-08, FR-AUTH-09
  Scenario: Login registration and recovery links
    Given I am on "/auth/login"
    When I select "Register your account"
    Then the app navigates to "/auth/register"
    When I return to "/auth/login" and select "Forgot your Password?"
    Then the app navigates to "/auth/forgot-password"

  @smoke @regression @automated @login-registration
  # SRS: FR-AUTH-11
  Scenario: Password recovery empty email
    Given I am on "/auth/forgot-password"
    When I select "Set New Password" with Email empty
    Then the form shows "Email is required"

  @critical @regression @manual @login-registration
  # SRS: FR-AUTH-10, FR-AUTH-12
  Scenario: Password recovery with registered email
    Given the team's dedicated test account is the only account used and the test setup is confirmed [verify]
    When I call POST /users/forgot-password with "TEST_USER_EMAIL"
    Then the API returns 200
    When recovery succeeds
    Then the response documents that the password is reset to the documented value [verify: FR-AUTH-12 states welcome02]
    And recovery succeeds only for the owned account and the fixed reset behavior matches FR-AUTH-12
    And no shared demo account or account outside the team's dedicated test setup is used

  @critical @regression @manual @login-registration
  # SRS: FR-AUTH-13, FR-AUTH-14
  Scenario: Registration name boundaries
    Given isolated registration test data
    When I submit POST /users/register with otherwise valid data and a first name of 1 or 40 characters
    Then the request is not rejected for first name
    When I submit otherwise valid data with a first name of 0 or 41 characters
    Then the response is 422
    When I submit otherwise valid data with a last name of 1 or 20 characters
    Then the last name is accepted
    When I submit otherwise valid data with a last name of 0 or 21 characters
    Then the response is 422
    And no write occurs outside isolated test setup

  @critical @regression @manual @login-registration
  # SRS: FR-AUTH-15, FR-AUTH-16
  Scenario: Registration date of birth and malformed format
    Given guest/fresh state for UI validation and isolated API test data for age boundaries
    When I submit a DOB not in "YYYY-MM-DD" format
    Then "Please enter a valid date in YYYY-MM-DD format." is displayed
    When I submit POST /users/register with a DOB exactly 18 or exactly 75 years ago
    Then it is accepted for the age rule
    When I submit POST /users/register with a DOB less than 18 or more than 75 years ago
    Then the response is 422

  @smoke @regression @automated @login-registration
  # SRS: FR-AUTH-13, FR-AUTH-14, FR-AUTH-16, FR-AUTH-17, FR-AUTH-18, FR-AUTH-19, FR-AUTH-20, FR-AUTH-21, FR-AUTH-22, FR-AUTH-23, FR-AUTH-24, FR-AUTH-26, FR-AUTH-27
  Scenario: Empty registration required fields
    Given I am on "/auth/register"
    When I select "Register" with all fields empty
    Then required-field messages appear for first name, last name, DOB, country, postcode, house number, street, city, state, phone, email, and password
    And the messages include "First name is required", "Last name is required", "Please enter a valid date in YYYY-MM-DD format.", "Country is required", "Postcode is required", "House number is required", "Street is required", "City is required", "State is required", "Phone is required.", "Email is required", and "Password is required"
    # Messages are expected values from docs/evidence/feature-inventory.md, not observed in this run.

  @critical @regression @manual @login-registration
  # SRS: FR-AUTH-17, FR-AUTH-18, FR-AUTH-19, FR-AUTH-20, FR-AUTH-21, FR-AUTH-22, FR-AUTH-23
  Scenario: Registration address and phone boundaries
    Given isolated registration test data
    When I submit POST /users/register with empty or over-limit address and phone values as separate API cases
    Then empty street, house number, postal code, city, state, country, and phone values are rejected
    And 71-character street, 11-character house number, 11-character postal code, 41-character city/state/country, and 25-character phone return 422
    And no write occurs outside isolated test setup

  @critical @regression @manual @login-registration
  # SRS: FR-AUTH-24, FR-AUTH-25
  Scenario: Registration email boundaries and duplicate email
    Given isolated registration test data
    When I submit POST /users/register with otherwise valid data and a well-formed email of 256 characters or fewer
    Then the email is accepted
    When I submit with an empty, malformed, or 257-character email
    Then the response is 422
    When I submit with an email already used by an account
    Then the API returns 409 and no duplicate account is created

  @critical @flaky-risk @manual @login-registration
  # SRS: FR-AUTH-26, FR-AUTH-27, FR-AUTH-28
  Scenario: Registration password rules and UI/API length conflict
    Given isolated UI/API validation with no successful account creation
    When I submit POST /users/register with a 7-character password or an 8-character password missing an uppercase letter, lowercase letter, number, or symbol
    Then the request is rejected
    When I submit with an 8-character password containing all four character types
    Then the length and character checks pass
    When I compare the "/auth/register" form and POST /users/register using a 6-character password
    Then both enforce the same minimum length
    # [verify: the UI/API minimum-length conflict is unresolved (R-03)]

  @critical @smoke @manual @login-registration
  # SRS: FR-AUTH-29
  Scenario: Successful customer registration
    Given isolated team-owned registration data
    When I call POST /users/register with valid first_name, last_name, dob, email, and password
    Then the API returns 201
    And one customer account is created only in the isolated team-owned setup
