Feature: Cart and checkout

  @smoke @critical @automated @cart-checkout
  # SRS: FR-CHK-01
  Scenario: Checkout stepper order
    When I open "/checkout"
    Then the checkout stepper displays Cart, Sign in, Billing Address, and Payment in order
    And the four step names appear in the documented order

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-02
  Scenario: Cart item table
    Given an owned cart item
    When I open "/checkout"
    Then each row appears under Item, Quantity, Price, and Total
    And item name, quantity, price, and line total are visible for every row

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-03
  Scenario: Cart overall total
    Given an owned cart item
    When I open the Cart step
    Then a Total row with the overall cart total is visible

  @critical @regression @manual @cart-checkout
  # SRS: FR-CHK-04
  Scenario: Remove cart item
    Given an owned cart item
    When I select the remove control for an owned item
    Then the item is removed and the cart total is recalculated
    And the row disappears and the total is recalculated

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-05
  Scenario: Proceed to Sign in or Guest
    Given the Cart step with an owned cart item
    When I select Proceed to checkout
    Then Sign in and Continue as Guest choices are displayed

  @smoke @critical @automated @cart-checkout
  # SRS: FR-CHK-06
  Scenario: Sign in option
    Given checkout is on the Sign in step
    When I select the Sign in tab
    Then email, password, and Login controls are displayed

  @smoke @critical @automated @cart-checkout
  # SRS: FR-CHK-07
  Scenario: Guest required fields
    Given checkout is on the Sign in step
    When I select Continue as Guest
    Then email, first name, and last name fields are displayed as required

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-08
  Scenario: Guest identity confirmation
    Given an approved dedicated guest test identity
    When I submit the approved guest email, first name, and last name
    Then "Continuing as guest: <First> <Last> (<email>)" and Proceed to checkout are displayed
    And the confirmation contains the entered first name, last name, and email

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-09
  Scenario: Guest proceeds to Billing Address
    Given guest continuation succeeded with an approved dedicated identity
    When I select Proceed to checkout after guest confirmation
    Then Billing Address is displayed and is the active checkout step

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-10
  Scenario: Required billing address fields
    Given Billing Address is reached with an approved setup
    When I submit with each of country, postal code, house number, street, city, or state empty
    Then the form does not proceed to Payment
    And each of the six fields independently prevents progression when empty
    # [verify: the SRS marks the API required-field list as not including all six]

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-11
  Scenario: Billing progression disabled
    Given Billing Address is reached with an approved setup
    When I leave one or more required address fields empty
    Then Proceed to checkout remains disabled until required address fields are populated

  @regression @flaky-risk @manual @cart-checkout
  # SRS: FR-CHK-12
  Scenario: Postcode lookup request fields
    Given an approved isolated API test setup once instructor approval is confirmed
    When I call GET /postcode-lookup with country and postcode, optionally adding house_number
    Then country and postcode are sent and house_number may be included
    And query parameters match the supplied values

  @regression @flaky-risk @manual @cart-checkout
  # SRS: FR-CHK-13
  Scenario: Country length boundary
    Given an approved isolated API test setup once instructor approval is confirmed
    When I call GET /postcode-lookup with country longer than 40 characters
    Then the response status is 422

  @regression @flaky-risk @manual @cart-checkout
  # SRS: FR-CHK-14
  Scenario: Postcode length boundary
    Given an approved isolated API test setup once instructor approval is confirmed
    When I call GET /postcode-lookup with postcode longer than 10 characters
    Then the response status is 422

  @regression @flaky-risk @manual @cart-checkout
  # SRS: FR-CHK-15
  Scenario: Optional house number boundary
    Given an approved isolated API test setup once instructor approval is confirmed
    When I request postcode lookup with house_number omitted and with it at up to 10 characters
    Then both requests satisfy the documented contract
    And house number omission is accepted and its maximum is 10 characters

  @regression @flaky-risk @manual @cart-checkout
  # SRS: FR-CHK-16
  Scenario: Lookup population
    Given an approved isolated API test setup once instructor approval is confirmed
    When postcode lookup returns street, city, and state
    Then the corresponding billing fields are populated
    And Street, City, and State receive the returned values
    # [verify: UI population not tested]

  @smoke @critical @manual @cart-checkout
  # SRS: FR-CHK-17
  Scenario: Payment method allowlist
    Given an approved API test setup
    When I inspect payment_method values in API request data
    Then payment_method is one of bank-transfer, cash-on-delivery, credit-card, buy-now-pay-later, or gift-card
    And no payment request uses a value outside the allowlist

  @regression @manual @cart-checkout
  # SRS: FR-CHK-18
  Scenario: Bank Transfer fields
    Given instructor approval and the permitted scope to inspect the Payment step
    When I select Bank Transfer
    Then Bank Name, Account Name, and Account Number fields are displayed
    And the no-spaces-or-hyphens account-number helper is visible

  @regression @manual @cart-checkout
  # SRS: FR-CHK-19
  Scenario: Bank Transfer enablement
    Given instructor approval and the permitted scope to inspect the Payment step
    When I leave any Bank Transfer field empty
    Then Check payment is disabled
    When I fill all three fields with dedicated test values
    Then Check payment is enabled

  @regression @manual @cart-checkout
  # SRS: FR-CHK-20
  Scenario: Cash on Delivery
    Given instructor approval and the permitted scope to inspect the Payment step
    When I select Cash on Delivery
    Then no additional fields are displayed
    And Check payment is enabled

  @regression @manual @cart-checkout
  # SRS: FR-CHK-21
  Scenario: Credit Card fields
    Given instructor approval and the permitted scope to inspect the Payment step
    When I select Credit Card
    Then Credit Card Number, Expiration Date, CVV, and Card Holder Name are displayed

  @regression @manual @cart-checkout
  # SRS: FR-CHK-22
  Scenario: Credit Card format helpers
    Given Credit Card is selected with no card values entered
    When I inspect the number and CVV helpers
    Then the number helper specifies 16 digits grouped with hyphens
    And the CVV helper specifies 3 or 4 digits

  @regression @flaky-risk @manual @cart-checkout
  # SRS: FR-CHK-23
  Scenario: Credit Card payment checking
    Given instructor approval and the permitted scope to inspect the Payment step
    And Credit Card is selected with an approved test setup
    When any Credit Card field is empty or invalid
    Then Check payment is disabled
    When approved valid values are supplied for all four fields
    Then Check payment is enabled
    # [verify: expected enablement behavior not verified]

  @regression @manual @cart-checkout
  # SRS: FR-CHK-24
  Scenario: Buy Now Pay Later choices
    Given instructor approval and the permitted scope to inspect the Payment step
    When I select Buy Now Pay Later
    Then the 3, 6, 9, and 12 Monthly Installments choices are offered

  @regression @manual @cart-checkout
  # SRS: FR-CHK-25
  Scenario: Buy Now Pay Later enablement
    Given instructor approval and the permitted scope to inspect the Payment step
    And Buy Now Pay Later is selected
    When no installment is chosen
    Then Check payment is disabled
    When I select one offered choice
    Then Check payment is enabled

  @regression @manual @cart-checkout
  # SRS: FR-CHK-26
  Scenario: Gift Card fields and formats
    Given instructor approval and the permitted scope to inspect the Payment step
    When I select Gift Card
    Then Gift Card Number and Validation Code fields are displayed
    And the number format is 16 letters and/or digits and the code format is 4 characters

  @regression @manual @cart-checkout
  # SRS: FR-CHK-27
  Scenario: Gift Card enablement
    Given instructor approval and the permitted scope to inspect the Payment step
    And Gift Card is selected
    When I leave either field empty
    Then Check payment is disabled
    When I fill both fields with dedicated test values
    Then Check payment is enabled

  @critical @regression @manual @cart-checkout
  # SRS: FR-CHK-31
  Scenario: Cart quantity endpoint
    Given an owned cart and approved cart test setup
    When I call PUT /carts/{cartId}/product/quantity with cart ID, product_id, and integer quantity
    Then the response is 200 on success
    # [verify: quantity bounds not specified]
