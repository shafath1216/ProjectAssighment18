Feature: Contact form

  @smoke @automated @contact
  # SRS: FR-CON-01, FR-CON-12
  Scenario: Contact form controls and separate required names
    When I open "/contact"
    Then the page displays "First name", "Last name", "Email address", "Subject", "Message", "Attachment", and a "Send" button
    And First name and Last name are separate required fields
    And the recorded control labels are "First name", "Last name", "Email address", "Subject", "Message *", "Attachment", and "Send"

  @regression @automated @contact
  # SRS: FR-CON-02
  Scenario: Subject options
    Given I am on "/contact"
    When I open the Subject selector
    Then the options are "Customer service", "Webmaster", "Return", "Payments", "Warranty", and "Status of my order"

  @smoke @critical @automated @contact
  # SRS: FR-CON-03, FR-CON-04, FR-CON-05, FR-CON-06, FR-CON-07
  Scenario: Empty form required-field validation
    Given all contact form fields are empty
    When I select "Send"
    Then "First name is required", "Last name is required", "Email is required", "Subject is required", and "Message is required" are displayed

  @regression @manual @contact
  # SRS: FR-CON-08
  Scenario: Guest submission requires an email address
    Given a guest session on "/contact"
    When I leave Email address empty, populate the other required fields with non-personal test values, and select "Send"
    Then submission is blocked
    And "Email is required" is displayed
    # Not executed during planning; the Send step with populated fields is deferred to B6.

  @regression @manual @contact
  # SRS: FR-CON-09
  Scenario: Send contact request
    Given a guest session and approved synthetic contact data
    When I select "Send"
    Then the application calls POST /messages using ContactRequest
    And a successful API response is 200 with success: true
    And the documented request and success response are verified only in an approved isolated test setup

  @regression @flaky-risk @manual @contact
  # SRS: FR-CON-10
  Scenario: API Subject maximum length rejection
    Given a guest session and approved isolated API test setup
    When I submit an API ContactRequest with a 121-character subject
    Then the request is rejected
    And the rejection is verified only after the API rejection contract is confirmed, without assuming a status or response body
    And the documented API maximum is 120 characters, comparing the 120-character boundary with the 121-character over-limit value
    # [verify: rejection status and response are undocumented]

  @regression @flaky-risk @manual @contact
  # SRS: FR-CON-11
  Scenario: API Message maximum length rejection
    Given a guest session and approved isolated API test setup
    When I submit an API ContactRequest with a 251-character message
    Then the request is rejected
    And the rejection is verified only after the API rejection contract is confirmed, without assuming a status or response body
    And the documented API maximum is 250 characters, comparing the 250-character boundary with the 251-character over-limit value
    # [verify: rejection status and response are undocumented]

  @regression @flaky-risk @manual @contact
  # SRS: FR-CON-13
  Scenario: API Email maximum length rejection
    Given a guest session and approved isolated API test setup
    When I submit a contact request with a 257-character Email address
    Then the request is rejected
    And the rejection is verified only after the API rejection contract is confirmed, without assuming a status or response body
    And the documented API maximum is 256 characters, comparing the 256-character boundary with the 257-character over-limit value
    # [verify: rejection status and response are undocumented]

  @regression @automated @contact
  # SRS: FR-CON-14
  Scenario: Attachment file-rule text
    Given I am on "/contact" with no file attached
    When I inspect the Attachment control
    Then it displays "Only files with the txt extension are allowed, and files must be 0kb."
    And the exact file-rule text is displayed beside the Attachment control
    And actual file enforcement is unconfirmed and no file is selected
