Feature: Product catalog

  @smoke @critical @automated @product-catalog
  # SRS: FR-CAT-01, FR-CAT-28, FR-CAT-29
  Scenario: Home catalog and card data
    When I open "/"
    Then product cards are displayed
    And each card shows name, price, and CO₂ rating
    And "Long Nose Pliers" displays "Out of stock"

  @smoke @regression @automated @product-catalog
  # SRS: FR-CAT-02
  Scenario: Main category navigation
    Given the Categories menu is available
    When I select "Hand Tools"
    Then "/category/hand-tools" is displayed
    When I select "Power Tools" from Categories
    Then "/category/power-tools" is displayed
    When I select "Other" from Categories
    Then "/category/other" is displayed
    And each selected category opens its corresponding "/category/{slug}" page
    # [verify: Hand Tools was confirmed; Power Tools and Other navigation were not confirmed in this browser run]

  @regression @automated @product-catalog
  # SRS: FR-CAT-03
  Scenario: Special Tools navigation
    When I open "/category/special-tools" from Categories
    Then the Special Tools catalog page is displayed
    And the heading is "Category: Special Tools"
    And "There are no products found." is displayed

  @smoke @regression @automated @product-catalog
  # SRS: FR-CAT-04
  Scenario: Rentals listing
    When I open "/rentals"
    Then the excavator, bulldozer, and crane rental listing is displayed
    And headings for "Excavator", "Bulldozer", and "Crane" are displayed

  @regression @automated @product-catalog
  # SRS: FR-CAT-05, FR-CAT-06
  Scenario: Name sort orders
    When I select "name,asc" or "Name (A - Z)"
    Then products are returned in ascending name order
    When I select "name,desc" or "Name (Z - A)"
    Then products are returned in descending name order
    # [verify: name sort observations are not recorded in docs/evidence/a7-results.md]

  @regression @automated @product-catalog
  # SRS: FR-CAT-07, FR-CAT-08
  Scenario: Price sort orders
    When I select "price,desc" or "Price (High - Low)"
    Then products are returned in descending price order
    And every displayed price is in non-increasing order
    When I select "price,asc" or "Price (Low - High)"
    Then products are returned in ascending price order
    And every displayed price is in non-decreasing order

  @regression @flaky-risk @automated @product-catalog
  # SRS: FR-CAT-09, FR-CAT-10
  Scenario: CO₂ sort orders
    When "CO₂ Rating (A - E)" is available and I select it
    Then products are ordered from rating A through E
    When "CO₂ Rating (E - A)" is available and I select it
    Then products are ordered from rating E through A
    And the browser offers the CO₂ sort options
    # [verify: CO₂ sorting availability and behavior were not confirmed]

  @regression @automated @product-catalog
  # SRS: FR-CAT-11
  Scenario: Default sort reset
    When I select a sort option and then select the blank sort option
    Then the catalog shows its default order
    And selecting blank restores the same default product order

  @regression @automated @product-catalog
  # SRS: FR-CAT-12
  Scenario: Price range boundaries
    When I observe the price range control
    Then its limits accept 0 and 200 inclusive
    When I set a boundary-only limit to 0 or 200 through the control input or supported keyboard interaction without dragging slider handles
    Then the boundary is accepted
    And the selected range accepts inclusive limits of 0 and 200

  @critical @smoke @automated @product-catalog
  # SRS: FR-CAT-13, FR-CAT-14
  Scenario: Default price range
    When I open "/" without changing the price range
    Then the selected range is 1 to 100
    And every displayed product price is from 1 through 100 inclusive
    # docs/evidence/a7-results.md records the visible selected range as "1 - 100"; only the visible page's prices were checked.
    # [verify: boundary-price data and full default-range filtering are not confirmed]

  @smoke @critical @automated @product-catalog
  # SRS: FR-CAT-15
  Scenario: Search matching products
    When I submit a product name containing the search term
    Then matching products are displayed
    And at least one returned product name contains the submitted search term

  @regression @automated @product-catalog
  # SRS: FR-CAT-16
  Scenario: Clear search
    Given the search state for "nonexistentxyz999"
    When I submit "nonexistentxyz999"
    Then the no-results state is displayed
    When I select "X"
    Then the query is cleared and catalog search state is removed
    And "X" cleared the no-results state and restored the catalog

  @smoke @critical @automated @product-catalog
  # SRS: FR-CAT-17
  Scenario: No-results search state
    When I submit "nonexistentxyz999" using Search
    Then "Searched for: nonexistentxyz999" is displayed
    And "0 products found for 'nonexistentxyz999'" is displayed
    And "There are no products found." is displayed

  @regression @automated @product-catalog
  # SRS: FR-CAT-18, FR-CAT-19, FR-CAT-20
  Scenario: Category checkbox filters
    When I select a listed Hand Tools category such as "Hammer"
    Then only Hand Tools category products are displayed
    When I select a listed Power Tools category such as "Drill"
    Then only Power Tools category products are displayed
    When I select a listed Other category such as "Tool Belts"
    Then only Other category products are displayed
    And every displayed card belongs to the selected category filter

  @regression @automated @product-catalog
  # SRS: FR-CAT-22, FR-CAT-23
  Scenario: Brand filters
    When I select "ForgeFlex Tools"
    Then only ForgeFlex Tools products are displayed
    When I clear it and select "MightyCraft Hardware"
    Then only MightyCraft Hardware products are displayed
    And every visible card is associated with the selected brand

  @regression @automated @product-catalog
  # SRS: FR-CAT-24
  Scenario: Eco-friendly filter
    When I select "Show only eco-friendly products"
    Then only eco-friendly products are displayed
    And each visible card is eco-friendly
    # [verify: eco-friendly filter behavior was not confirmed]

  @regression @automated @product-catalog
  # SRS: FR-CAT-26
  Scenario: Numbered and next pagination
    When I select "Page-1" through "Page-5" and "Next"
    Then each corresponding catalog page is displayed
    And the selected page number controls the displayed catalog content

  @regression @automated @product-catalog
  # SRS: FR-CAT-27
  Scenario: Pagination boundaries
    Given I am on the first page
    When I select "Previous"
    Then no previous page is displayed
    Given I am on the last page
    When I select "Next"
    Then no next page is displayed
    And Previous and Next controls do not move beyond the available first and last pages
