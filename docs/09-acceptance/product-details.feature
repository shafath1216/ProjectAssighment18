Feature: Product details

  @smoke @critical @automated @product-details
  # SRS: FR-CAT-30
  Scenario: Product card navigation
    When I select "Combination Pliers" from the catalog
    Then "/product/{productId}" displays that product's details
    And the browser navigates to the Combination Pliers detail page (product ID to be confirmed in the browser) and shows "Combination Pliers"

  @smoke @critical @automated @product-details
  # SRS: FR-CAT-31
  Scenario: Main product information
    When I open a product detail page
    Then the image, title, category pill, brand pill, price, CO₂ rating, and description are displayed
    And Combination Pliers shows its image, title, "Pliers", "ForgeFlex Tools", "$14.15", CO₂ rating, and full description

  @regression @automated @product-details
  # SRS: FR-CAT-32
  Scenario: Specifications table
    When I open an in-stock product detail page with specifications
    Then the specification key/value table is displayed
    And the Combination Pliers page shows "Specifications" with key/value rows for Handle Material, Length, Material, Warranty, and Weight

  @smoke @critical @automated @product-details
  # SRS: FR-CAT-33, FR-CAT-34
  Scenario: Quantity initial and decrease boundary
    Given an in-stock product detail page
    When I open the detail page
    Then Quantity shows "1"
    When I select Decrease quantity at quantity 1
    Then quantity remains 1
    And the spinbutton value is exactly "1" before and after the decrease action

  @smoke @critical @automated @product-details
  # SRS: FR-CAT-35
  Scenario: Quantity increase
    Given an in-stock product detail page with Quantity 1
    When I select Increase quantity
    Then Quantity changes to 2
    And the spinbutton value changes from "1" to "2"

  @smoke @critical @automated @product-details
  # SRS: FR-CAT-36, FR-CAT-41
  Scenario: Out-of-stock unavailable controls
    When I open "Long Nose Pliers"
    Then "Out of stock" is displayed
    And Decrease quantity, Quantity, and Increase quantity are disabled
    And Add to cart is disabled

  @regression @automated @product-details
  # SRS: FR-CAT-37
  Scenario: Out-of-stock social controls
    When I open "Long Nose Pliers"
    Then "Out of stock" is displayed
    And "Add to favourites" and "Compare" remain available
    And both controls are enabled despite quantity and cart controls being disabled

  @regression @automated @product-details
  # SRS: FR-CAT-38
  Scenario: Related products
    When I open a product detail page
    Then related products are displayed
    And the Combination Pliers page displays four related products, each with "More information"

  @critical @smoke @manual @product-details
  # SRS: FR-CAT-39
  Scenario: Selected quantity added to cart
    Given the team's test account or owned cart setup
    When I open an in-stock product detail and set quantity N
    Then the quantity input contains N
    When I select "Add to cart"
    Then POST /carts/{id} receives product_id and quantity N
    And the cart API call uses the selected product ID and exact quantity N

  @critical @smoke @manual @product-details
  # SRS: FR-CAT-40
  Scenario: Cart item-count badge
    Given an owned cart setup with N items
    When I note the header cart badge count N
    And add quantity Q successfully from an in-stock product detail
    Then the header cart badge displays the updated item count
    And the badge update rule is confirmed by comparing the prior count N with the post-add count
    # [verify: badge count rule and whether it counts units or distinct lines are not confirmed]

  @critical @smoke @manual @product-details
  # SRS: FR-CAT-42
  Scenario: Cart addition confirmation toast
    Given an owned cart setup on an in-stock product
    When I select "Add to cart" with a valid positive quantity
    Then a visible confirmation toast is displayed after the cart update completes
    And the toast becomes visible after successful cart addition
