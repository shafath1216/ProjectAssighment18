Feature: My account

  @smoke @critical @manual @my-account
  # SRS: FR-ACC-01
  Scenario: Account overview navigation
    Given the team's dedicated test account is signed in
    When I open "/account"
    Then the page displays "My account" and "Here you can manage your profile, favorites and orders."
    And links named "Favorites", "Profile", "Invoices", and "Messages" are displayed

  @regression @critical @manual @my-account
  # SRS: FR-ACC-02
  Scenario: Favorites list contents
    Given the team's test account has saved favorites
    When I open "/account/favorites"
    Then each displayed favorite includes a product image, title, truncated description, and remove ("×") control

  @regression @manual @my-account
  # SRS: FR-ACC-03
  Scenario: Add a favorite
    Given the team's test account
    When I select "Add to favourites" for a product
    Then POST /favorites sends product_id and returns 200

  @critical @regression @manual @my-account
  # SRS: FR-ACC-04
  Scenario: Remove a favorite
    Given the team's test account has a displayed favorite
    When I select the remove ("×") control for the favorite
    Then DELETE /favorites/{favoriteId} returns 204
    And the product is absent from the Favorites list

  @smoke @critical @manual @my-account
  # SRS: FR-ACC-05
  Scenario: Profile fields
    Given the team's dedicated test account is signed in
    When I open "/account/profile"
    Then the page displays "First name", "Last name", "Email address", "Phone", "Street", "Postal code", "City", "State", "Country", and "Update Profile"

  @critical @regression @manual @my-account
  # SRS: FR-ACC-06
  Scenario: Update profile
    Given the team's dedicated test account is signed in
    When I change a displayed profile field and select "Update Profile"
    Then the fields are submitted to PUT /users/{userId} or PATCH /users/{userId} with UserRequest
    And the API returns 200

  @smoke @critical @manual @my-account
  # SRS: FR-ACC-07
  Scenario: Password form controls
    Given the team's dedicated test account is signed in and "/account/profile" is open
    When I inspect the password form
    Then "Current Password", "New Password", "Confirm New Password", and "Change Password" are displayed
    And visibility toggles for the new and confirmation fields are displayed

  @critical @regression @manual @my-account
  # SRS: FR-ACC-08
  Scenario: Password rules and strength states
    Given the team's dedicated test account is signed in and the password form is open
    When I enter candidate values in "New Password"
    Then the checklist specifies at least 8 characters, an uppercase letter, a lowercase letter, a number, and a special symbol
    When I observe strength feedback across candidate values
    Then the indicator displays "Weak", "Moderate", "Strong", "Very Strong", or "Excellent"
    And the documented rule checklist and one of the documented strength states are visible for each valid candidate level

  @critical @regression @manual @my-account
  # SRS: FR-ACC-09
  Scenario: Change password
    Given the team's dedicated test account
    When I submit the password form with dedicated test values
    Then POST /users/change-password receives current_password, new_password, and new_password_confirmation
    And the API returns 200

  @smoke @critical @manual @my-account
  # SRS: FR-ACC-10
  Scenario: Invoice list and pagination
    Given the team's test account has invoice data
    When I open "/account/invoices"
    Then the list displays "Invoice Number", "Billing Address", "Invoice Date", "Total", and a "Details" link
    And pagination controls are labelled "Page-1" through "Page-11"

  @critical @regression @manual @my-account
  # SRS: FR-ACC-11
  Scenario: Invoice details
    Given the team's test account has a displayed invoice
    When I select "Details" for an invoice
    Then "/account/invoices/{id}" displays "General Information", "Billing Address", "Payment Information", and a "Products" table
    And General Information shows "Invoice Number", "Invoice Date", and "Total"
    And Billing Address shows "Street", "Postal code", "City", "State", and "Country"
    And the Products table shows "Quantity", "Product", "Price", and "Total" populated from invoicelines
    And the documented invoice sections and table fields are rendered with invoice API values
    And method-specific payment fields are displayed when present and omitted when absent

  @regression @manual @my-account
  # SRS: FR-ACC-12
  Scenario: Download invoice PDF
    Given the team's test account has open invoice details
    When I inspect the invoice details action without selecting it
    Then "Download PDF" is provided
    And the application uses GET /invoices/{invoice_number}/download-pdf-status and GET /invoices/{invoice_number}/download-pdf
    And the Download PDF action is not selected

  @regression @manual @my-account
  # SRS: FR-ACC-13
  Scenario: Messages empty state
    Given the team's test account has no messages and GET /messages returns no customer messages
    When I open "/account/messages"
    Then the page displays "There are no messages yet. Navigate to the contact form and fill out the form."

  @regression @manual @my-account
  # SRS: FR-ACC-14
  Scenario: Message detail
    Given the team's test account has a customer message
    When I select a customer message
    Then the message detail displays its subject, message, and status

  @smoke @critical @automated @my-account
  # SRS: FR-ACC-15
  Scenario: Guest account routes redirect to login
    Given a guest session
    When I navigate to "/account"
    Then the browser redirects to "/auth/login"
    And the exact text "Login", "Sign in", "Email address *", and "Password *" is seen
    When I navigate to "/account/favorites"
    Then the browser redirects to "/auth/login"
    When I navigate to "/account/profile"
    Then the browser redirects to "/auth/login"
    When I navigate to "/account/invoices"
    Then the browser redirects to "/auth/login"
    When I navigate to "/account/messages"
    Then the browser redirects to "/auth/login"
    And all five routes end on "https://practicesoftwaretesting.com/auth/login"
