# Toolshop — Software Requirements Specification v1.0

## Change history
| Version | Date | Change | Source |
|---------|------|--------|--------|
| 1.0 | 2026-12-15 | Initial SRS for six functional areas, API contracts, and provisional NFR targets. | `docs/evidence/feature-inventory.md`; `docs/evidence/openapi.json`; `docs/evidence/` screenshots |

## 1. Introduction (purpose, scope in/out, glossary, references)

### Purpose
This SRS defines testable functional and non-functional requirements for the Toolshop web application and supports QA test design and execution.

### Scope
In scope: guest registration, login and password recovery; product catalog and product details; cart and checkout; registered-customer My Account pages; and the Contact Us form.

Out of scope: admin panel.

### Glossary
- Guest: a visitor who is not signed in.
- Registered customer: a customer account signed in to the application.
- API: the application programming interface documented in the supplied OpenAPI file.
- NFR: non-functional requirement.

### References
- `docs/evidence/feature-inventory.md`
- `docs/evidence/openapi.json`
- Screenshots in `docs/evidence/`

## 2. Overall description (user classes, environment, constraints, assumptions)

### User classes
- Guest: can browse the public catalog, register, sign in, and use the Contact Us form.
- Registered customer: can use checkout and the customer account pages.
- Admin functionality is outside this SRS scope.

### Environment
- Browser-based application: `https://practicesoftwaretesting.com`
- Documented API: `https://api.practicesoftwaretesting.com`
- Testing evidence consists of the supplied screenshots, feature inventory, and OpenAPI specification.

### Constraints and assumptions
- The demo environment uses shared data; order-placement tests require instructor approval and a dedicated test account.
- Test account credentials are managed outside this SRS.
- Where the UI evidence and API specification differ, each is recorded separately and unresolved behavior is marked `[verify]`.

## 3. Functional requirements (one table per area)

### 3.1 Login and registration
| ID | Requirement | Priority | Acceptance criteria | Source |
|----|-------------|----------|---------------------|--------|
| FR-AUTH-01 | A registered customer can log in with a valid email and password. | P1 | Given a registered customer's email and password on `/auth/login`, When the customer selects Login, Then `Sign in` is replaced by the authenticated user dropdown and `POST /users/login` returns `200` with `access_token`, `token_type` = `Bearer` and `expires_in`. | Screen; API |
| FR-AUTH-02 | Login shows `Email is required` when the email is empty. | P1 | Given an empty email and a non-empty password on `/auth/login`, When the guest selects Login, Then the form shows `Email is required`. | Screen |
| FR-AUTH-03 | Login shows `Password is required` when the password is empty. | P1 | Given a non-empty email and an empty password on `/auth/login`, When the guest selects Login, Then the form shows `Password is required`. | Screen |
| FR-AUTH-04 | Login rejects invalid credentials. | P1 | Given a wrong password or an unregistered email, When the guest selects Login, Then the form shows `Invalid email or password` and no token is issued. | Screen; API `401` |
| FR-AUTH-05 | Login rejects a disabled account. | P2 | Given a disabled account, When `POST /users/login` is called, Then the API returns `403` and no token is issued. | API |
| FR-AUTH-06 | Login rejects an account locked after too many failed attempts. | P2 | Given an account locked after repeated failures, When `POST /users/login` is called, Then the API returns `423` and no token is issued. | API |
| FR-AUTH-07 | Login rejects a malformed email address. | P2 | Given an email not in valid email format, When the guest selects Login, Then login is rejected and no token is issued. | Assumption [verify: malformed email rejection not tested] |
| FR-AUTH-08 | The Login page links to customer registration. | P2 | Given the guest is on `/auth/login`, When the guest selects `Register your account`, Then the app navigates to `/auth/register`. | Screen |
| FR-AUTH-09 | The Login page links to password recovery. | P2 | Given the guest is on `/auth/login`, When the guest selects `Forgot your Password?`, Then the app navigates to `/auth/forgot-password`. | Screen |
| FR-AUTH-10 | Password recovery accepts a registered email. | P1 | Given a registered email, When `POST /users/forgot-password` is called, Then the API returns `200`. | API |
| FR-AUTH-11 | Password recovery shows `Email is required` when the email is empty. | P1 | Given an empty email on `/auth/forgot-password`, When the guest selects `Set New Password`, Then the form shows `Email is required`. | Screen |
| FR-AUTH-12 | Password recovery sets the account password to `welcome02`. | P1 | Given a registered email, When `POST /users/forgot-password` completes successfully, Then the account password is set to `welcome02`. | API |
| FR-AUTH-13 | Registration accepts a first name of 1 to 40 characters. | P1 | Given a first name of 1 character or 40 characters, When `POST /users/register` is called with otherwise valid data, Then the request is not rejected for first name. Given 0 or 41 characters, Then the request is rejected with `422`. | API |
| FR-AUTH-14 | Registration accepts a last name of 1 to 20 characters. | P1 | Given a last name of 1 character or 20 characters, When `POST /users/register` is called with otherwise valid data, Then the request is not rejected for last name. Given 0 or 21 characters, Then the request is rejected with `422`. | API |
| FR-AUTH-15 | Registration requires a date of birth that makes the customer 18 to 75 years old. | P1 | Given a `dob` that makes the customer exactly 18 or exactly 75 years old, When `POST /users/register` is called, Then the request is accepted for the age rule. Given a `dob` less than 18 or more than 75 years ago, Then the request is rejected with `422`. | API |
| FR-AUTH-16 | Registration shows `Please enter a valid date in YYYY-MM-DD format.` for a malformed date of birth. | P1 | Given a date of birth not in `YYYY-MM-DD` format, When the guest selects Register, Then the form shows that message. | Screen |
| FR-AUTH-17 | Registration rejects a street longer than 70 characters. | P1 | Given a street of 71 characters, When `POST /users/register` is called, Then the request is rejected with `422`. Given an empty street, Then the request is rejected. | API `maxLength: 70`; Screen |
| FR-AUTH-18 | Registration rejects a house number longer than 10 characters. | P1 | Given a house number of 11 characters, When `POST /users/register` is called, Then the request is rejected with `422`. Given an empty house number, Then the request is rejected. | API `maxLength: 10`; Screen |
| FR-AUTH-19 | Registration rejects a postal code longer than 10 characters. | P1 | Given a postal code of 11 characters, When `POST /users/register` is called, Then the request is rejected with `422`. Given an empty postal code, Then the request is rejected. | API `maxLength: 10`; Screen |
| FR-AUTH-20 | Registration rejects a city longer than 40 characters. | P1 | Given a city of 41 characters, When `POST /users/register` is called, Then the request is rejected with `422`. Given an empty city, Then the request is rejected. | API `maxLength: 40`; Screen |
| FR-AUTH-21 | Registration rejects a state longer than 40 characters. | P1 | Given a state of 41 characters, When `POST /users/register` is called, Then the request is rejected with `422`. Given an empty state, Then the request is rejected. | API `maxLength: 40`; Screen |
| FR-AUTH-22 | Registration rejects a country longer than 40 characters. | P1 | Given a country of 41 characters, When `POST /users/register` is called, Then the request is rejected with `422`. Given an empty country, Then the request is rejected. | API `maxLength: 40`; Screen |
| FR-AUTH-23 | Registration rejects a phone number longer than 24 characters. | P1 | Given a phone number of 25 characters, When `POST /users/register` is called, Then the request is rejected with `422`. Given an empty phone number, Then the request is rejected. | API `maxLength: 24`; Screen |
| FR-AUTH-24 | Registration accepts a well-formed email of at most 256 characters and rejects any other email. | P1 | Given a well-formed email of 256 characters or fewer, When `POST /users/register` is called with otherwise valid data, Then the email is accepted. Given an empty, malformed or 257-character email, Then the request is rejected with `422`. | API `format: email`, `maxLength: 256` |
| FR-AUTH-25 | Registration rejects an email that is already registered. | P1 | Given an email already used by an account, When `POST /users/register` is called, Then the API returns `409` and no duplicate account is created. | API |
| FR-AUTH-26 | Registration requires a password of at least 8 characters. | P1 | Given a password of 7 characters, When `POST /users/register` is called, Then the request is rejected. Given a password of 8 characters that meets the character rules, Then the length check passes. | API `minLength: 8`; Screen |
| FR-AUTH-27 | Registration requires a password with an uppercase letter, a lowercase letter, a number and a symbol. | P1 | Given an 8-character password missing any one of these four character types, When `POST /users/register` is called, Then the request is rejected. Given a password containing all four, Then the character rule passes. | API (description); Screen |
| FR-AUTH-28 | The registration form and the API must enforce the same minimum password length. | P1 | Given a 6-character password, When it is submitted on `/auth/register`, Then the form rejects it with a message that states the same minimum length the API enforces, and the API also rejects it. | Screen; API [verify: UI/API minimum-length conflict unresolved] |
| FR-AUTH-29 | A guest can register with all required fields valid. | P1 | Given valid `first_name`, `last_name`, `dob`, `email` and `password`, When `POST /users/register` is called, Then the API returns `201` and creates a customer account. | API (required fields) |

### 3.2 Product catalog
| ID | Requirement | Priority | Acceptance criteria | Source |
|----|-------------|----------|---------------------|--------|
| FR-CAT-01 | The home page displays the product catalog. | P1 | Given the guest opens `/`, When the catalog loads, Then product cards are displayed. | Screen |
| FR-CAT-02 | The Categories menu links to the Hand Tools, Power Tools and Other catalog pages. | P1 | Given the guest is on the site, When the guest selects Hand Tools, Power Tools or Other from Categories, Then the corresponding `/category/{slug}` page is displayed. | Screen |
| FR-CAT-03 | The Categories menu links to the Special Tools catalog page. | P2 | Given the guest is on the site, When the guest selects Special Tools from Categories, Then the `/category/special-tools` page is displayed. | Screen |
| FR-CAT-04 | The Rentals navigation displays rental products. | P2 | Given the guest selects Rentals, When `/rentals` loads, Then the excavator, bulldozer and crane rental listing is displayed. | API `is_rental`; Screen |
| FR-CAT-05 | The catalog sorts products by Name A-Z. | P2 | Given the catalog is open, When `name,asc` is selected, Then products are returned in ascending name order. | API; Screen |
| FR-CAT-06 | The catalog sorts products by Name Z-A. | P2 | Given the catalog is open, When `name,desc` is selected, Then products are returned in descending name order. | API; Screen |
| FR-CAT-07 | The catalog sorts products by Price High-Low. | P2 | Given the catalog is open, When `price,desc` is selected, Then products are returned in descending price order. | API; Screen |
| FR-CAT-08 | The catalog sorts products by Price Low-High. | P2 | Given the catalog is open, When `price,asc` is selected, Then products are returned in ascending price order. | API; Screen |
| FR-CAT-09 | The catalog sorts products by CO₂ rating A-E. | P2 | Given CO₂ sorting is available, When CO₂ Rating A-E is selected, Then products are ordered from rating A through rating E. | Screen [verify: CO₂ sorting not confirmed] |
| FR-CAT-10 | The catalog sorts products by CO₂ rating E-A. | P2 | Given CO₂ sorting is available, When CO₂ Rating E-A is selected, Then products are ordered from rating E through rating A. | Screen [verify: CO₂ sorting not confirmed] |
| FR-CAT-11 | The catalog shows the default order when the blank sort option is selected. | P3 | Given a sort option is selected, When the blank sort option is selected, Then the catalog shows products in its default order. | Screen |
| FR-CAT-12 | The price range control accepts limits from 0 to 200 inclusive. | P2 | Given the price range control is open, When either limit is set to 0 or 200, Then the value is accepted as an inclusive boundary. | Screen |
| FR-CAT-13 | The catalog applies the default price range of 1 to 100. | P1 | Given the catalog loads, When no price range change is made, Then the selected range is 1 to 100 and only matching products are returned. | Screen [verify: boundary-price data not confirmed] |
| FR-CAT-14 | The default price range includes only products priced from 1 through 100 inclusive. | P1 | Given the range 1 to 100 is applied, When the catalog is displayed, Then every displayed product has a price from 1 through 100 inclusive. | Screen [verify: boundary-price data not confirmed] |
| FR-CAT-15 | Search returns products whose name matches the query. | P1 | Given a product name contains the search term, When the guest submits Search, Then the matching products are displayed. | API (search on `name`); Screen  |
| FR-CAT-16 | Search can be cleared with the X control. | P2 | Given a search query is displayed, When the guest selects X, Then the search query is cleared and the catalog search state is removed. | Screen |
| FR-CAT-17 | Search with no matching products shows the exact no-results state. | P1 | Given the query `nonexistentxyz999`, When Search is submitted, Then `Searched for: nonexistentxyz999`, `0 products found for 'nonexistentxyz999'` and `There are no products found.` are displayed. | Screen |
| FR-CAT-18 | The catalog filters Hand Tools categories. | P2 | Given Hand Tools filters are available, When a listed Hand Tools category is selected, Then only products in the selected category are displayed. | Screen |
| FR-CAT-19 | The catalog filters Power Tools categories. | P2 | Given Power Tools filters are available, When a listed Power Tools category is selected, Then only products in the selected category are displayed. | Screen |
| FR-CAT-20 | The catalog filters Other category selections. | P2 | Given Other filters are available, When a listed Other category is selected, Then only products in the selected category are displayed. | Screen |
| FR-CAT-22 | The catalog filters by ForgeFlex Tools. | P2 | Given the brand filter is available, When ForgeFlex Tools is selected, Then only ForgeFlex Tools products are displayed. | Screen; API `by_brand` |
| FR-CAT-23 | The catalog filters by MightyCraft Hardware. | P2 | Given the brand filter is available, When MightyCraft Hardware is selected, Then only MightyCraft Hardware products are displayed. | Screen; API `by_brand` |
| FR-CAT-24 | The catalog filters eco-friendly products. | P2 | Given the sustainability filter is available, When `Show only eco-friendly products` is selected, Then only eco-friendly products are displayed. | Screen [verify: eco-friendly filter behavior not confirmed] |
| FR-CAT-25 | The admin CO₂ sustainability setting controls catalog CO₂ features. | P1 | Given an administrator opens Settings, When `Display CO₂ sustainability features` is off, Then the CO₂ rating, eco-friendly filter and CO₂ sorting are hidden. | Screen [verify: admin setting effect not confirmed] |
| FR-CAT-26 | The catalog provides Previous, Next and numbered page navigation. | P2 | Given multiple catalog pages exist, When Page-1 through Page-5 or Next is selected, Then the corresponding catalog page is displayed. | Screen; API `page` |
| FR-CAT-27 | Catalog pagination navigates between available pages. | P2 | Given the first page is displayed, When Previous is selected, Then no previous page is displayed; given the last page is displayed, When Next is selected, Then no next page is displayed. | Screen |
| FR-CAT-28 | Product cards display name, price and CO₂ rating. | P1 | Given a product is in the catalog, When its card is displayed, Then the card shows the product name, price and CO₂ rating. | Screen |
| FR-CAT-29 | Unavailable products display `Out of stock`. | P1 | Given a product has `in_stock` false, When its card or detail page is displayed, Then `Out of stock` is displayed. | Screen; API `in_stock` |

### 3.3 Product details
| ID | Requirement | Priority | Acceptance criteria | Source |
|----|-------------|----------|---------------------|--------|
| FR-CAT-30 | A product card opens the product detail page. | P1 | Given a catalog product card, When it is selected, Then `/product/{productId}` displays that product's details. | Screen; API `GET /products/{productId}` |
| FR-CAT-31 | The detail page displays the product's main information. | P1 | Given a product detail page is open, When the product loads, Then image, title, category pill, brand pill, price, CO₂ rating and description are displayed. | Screen; API |
| FR-CAT-32 | The detail page displays specifications. | P2 | Given a product detail page is open, When specifications are available, Then the specification key/value table is displayed. | Screen; API `GET /products/{productId}/specs` |
| FR-CAT-33 | Product detail quantity starts at 1. | P1 | Given an in-stock product detail page is open, When the page loads, Then the quantity input shows `1`. | Screen |
| FR-CAT-34 | Quantity cannot decrease below 1. | P1 | Given quantity is 1, When Decrease quantity is selected, Then quantity remains 1. | Screen |
| FR-CAT-35 | Product detail quantity can be increased with the plus control. | P1 | Given an in-stock product has quantity 1, When Increase quantity is selected, Then quantity changes to 2. | Screen |
| FR-CAT-36 | Out-of-stock products display the unavailable label and disable quantity controls. | P1 | Given a product has `in_stock` false, When its detail page is open, Then `Out of stock` is displayed and quantity decrease, quantity input and quantity increase are disabled. | Screen |
| FR-CAT-37 | Out-of-stock products keep favourites and comparison controls available. | P2 | Given a product has `in_stock` false, When its detail page is open, Then `Add to favourites` and `Compare` remain available. | Screen  |
| FR-CAT-38 | The detail page displays related products with More information links. | P2 | Given a product has related products, When the detail page is open, Then related products are displayed and each one has a `More information` link. | API `GET /products/{productId}/related`; Screen |
| FR-CAT-39 | Adding a product to the cart uses the selected quantity. | P1 | Given an in-stock product and cart, When Add to cart is selected with quantity N, Then `POST /carts/{id}` is called with `product_id` and `quantity: N`. | API: `POST /carts/{id}` |
| FR-CAT-40 | The cart item-count badge updates after successful addition. | P1 | Given the cart has N items, When Add to cart successfully adds quantity Q, Then the header cart badge displays the updated item count. | Screen [verify: badge count rule not confirmed] |
| FR-CAT-41 | An out-of-stock product cannot be added to the cart from its detail page. | P1 | Given an out-of-stock product, When its detail page is open, Then the Add to cart button is disabled and selecting it does not add the product to the cart. | Screen |
| FR-CAT-42 | A successful cart addition displays a visible confirmation. | P1 | Given an in-stock product is added successfully, When the cart update completes, Then a confirmation toast is displayed. | Screen |

### 3.4 Cart and checkout
| ID | Requirement | Priority | Acceptance criteria | Source |
|----|-------------|----------|---------------------|--------|
| FR-CHK-01 | Checkout displays the four steps in order. | P1 | Given checkout is open, When the stepper is displayed, Then it shows `1. Cart`, `2. Sign in`, `3. Billing Address`, and `4. Payment` in that order. | Screen |
| FR-CHK-02 | The cart table displays each item's name, quantity, price, and line total. | P1 | Given the cart contains an item, When the Cart step is displayed, Then its row appears under `Item`, `Quantity`, `Price`, and `Total`. Cart quantity updates are covered by FR-CHK-31; product-detail quantity controls are covered by FR-CAT-33–35. | Screen |
| FR-CHK-03 | The cart displays an overall total. | P1 | Given the Cart step is displayed, Then a `Total` row with the cart total is visible. | Screen |
| FR-CHK-04 | Removing a cart item removes it from the cart and updates the total. | P1 | Given the cart contains an item, When its remove control is selected, Then the item is removed and the displayed cart total is recalculated. | API `DELETE /carts/{cartId}/product/{productId}`; Screen |
| FR-CHK-05 | The Cart step provides a path to the Sign in or Guest step. | P1 | Given the Cart step is displayed, When `Proceed to checkout` is selected, Then the Sign in and Continue as Guest choices are displayed. | Screen |
| FR-CHK-06 | Checkout provides a Sign in option. | P1 | Given checkout is on the Sign in step, When the Sign in tab is selected, Then the email, password, and Login controls are displayed; login behavior is specified by FR-AUTH-01–07. | Screen |
| FR-CHK-07 | Guest checkout requests an email, first name, and last name. | P1 | Given checkout is on the Sign in step, When `Continue as Guest` is selected, Then the email, first name, and last name fields are displayed as required. | Screen |
| FR-CHK-08 | Guest continuation confirms the entered guest identity. | P1 | Given the guest submits the email, first name, and last name, When continuation succeeds, Then the page displays `Continuing as guest: <First> <Last> (<email>)` and a `Proceed to checkout` button. | Screen |
| FR-CHK-09 | A guest can proceed to the Billing Address step. | P1 | Given guest continuation succeeded, When `Proceed to checkout` is selected, Then the Billing Address step is displayed. | Screen |
| FR-CHK-10 | Billing address country, postal code, house number, street, city, and state are required. | P1 | Given any of these six fields is empty, When billing details are submitted, Then the form does not proceed to Payment. | Screen; API `InvoiceRequest` required-field list does not include all six |
| FR-CHK-11 | Billing progression is disabled when a required address field is empty. | P1 | Given one or more required billing address fields is empty, Then `Proceed to checkout` is disabled. | Screen |
| FR-CHK-12 | Postcode lookup requests address details using country, postcode, and optional house number. | P2 | Given country and postcode values, When `GET /postcode-lookup` is called, Then those query fields are sent and `house_number` may be included. | API `GET /postcode-lookup` |
| FR-CHK-13 | Postcode lookup limits country to 40 characters. | P2 | Given a country value longer than 40 characters, When `GET /postcode-lookup` is called, Then the request is rejected with `422`. | API `GET /postcode-lookup` |
| FR-CHK-14 | Postcode lookup limits postcode to 10 characters. | P2 | Given a postcode longer than 10 characters, When `GET /postcode-lookup` is called, Then the request is rejected with `422`. | API `GET /postcode-lookup` |
| FR-CHK-15 | Postcode lookup accepts an optional house number up to 10 characters. | P2 | Given `house_number` is omitted or contains at most 10 characters, When postcode lookup is requested, Then it satisfies the documented optionality and `maxLength: 10` constraint. | API `GET /postcode-lookup` |
| FR-CHK-16 | Successful postcode lookup populates street, city, and state in the billing form. | P2 | Given postcode lookup returns `street`, `city`, and `state`, When the response is received, Then those values populate the corresponding billing fields. | API; Screen [verify: UI population not tested] |
| FR-CHK-17 | Payment requests use only the payment method values defined by the API. | P1 | Given a payment request, Then `payment_method` is one of `bank-transfer`, `cash-on-delivery`, `credit-card`, `buy-now-pay-later`, or `gift-card`. | API `PaymentRequest` |
| FR-CHK-18 | Bank Transfer displays the fields defined by `BankTransferDetails`. | P2 | Given Bank Transfer is selected, Then the form displays Bank Name, Account Name, and Account Number, mapped to `bank_name`, `account_name`, and `account_number`; the account-number helper states no spaces or hyphens. | API `BankTransferDetails`; Screen |
| FR-CHK-19 | Bank Transfer payment checking is disabled until all its fields are filled. | P2 | Given Bank Transfer is selected and any of its three fields is empty, Then `Check payment` is disabled; when all three fields are filled, it is enabled. | Screen |
| FR-CHK-20 | Cash on Delivery requires no additional payment fields. | P2 | Given Cash on Delivery is selected, Then no additional payment fields are displayed and `Check payment` is enabled. | API `CashOnDeliveryDetails`; Screen |
| FR-CHK-21 | Credit Card displays the fields defined by `CreditCardDetails`. | P2 | Given Credit Card is selected, Then the form displays Credit Card Number, Expiration Date, CVV, and Card Holder Name, mapped to the four `CreditCardDetails` properties. | API `CreditCardDetails`; Screen |
| FR-CHK-22 | Credit Card Number and CVV follow the formats shown in the UI. | P2 | Given Credit Card is selected, Then the number helper specifies 16 digits grouped with hyphens and the CVV helper specifies 3 or 4 digits. No card or CVV values are included in this requirement. | Screen |
| FR-CHK-23 | Credit Card payment checking requires all fields to be valid. | P2 | Given Credit Card is selected and any Credit Card field is empty or invalid, Then `Check payment` is disabled; it is enabled only when all four fields are valid. | Screen [verify: expected enablement behavior not verified] |
| FR-CHK-24 | Buy Now Pay Later offers the observed installment choices. | P2 | Given Buy Now Pay Later is selected, Then the installment selector offers `3 Monthly Installments`, `6 Monthly Installments`, `9 Monthly Installments`, and `12 Monthly Installments`, represented by `monthly_installments`. | API `BuyNowPayLaterDetails`; Screen |
| FR-CHK-25 | Buy Now Pay Later payment checking requires an installment choice. | P2 | Given Buy Now Pay Later is selected and no installment is chosen, Then `Check payment` is disabled; after one offered choice is selected, it is enabled. | Screen |
| FR-CHK-26 | Gift Card displays the fields defined by `GiftCardDetails` and the observed formats. | P2 | Given Gift Card is selected, Then the form displays Gift Card Number (`gift_card_number`, 16 letters and/or digits) and Validation Code (`validation_code`, 4 characters). No card values are included in this requirement. | API `GiftCardDetails`; Screen |
| FR-CHK-27 | Gift Card payment checking requires both fields to be filled. | P2 | Given Gift Card is selected and either field is empty, Then `Check payment` is disabled; when both are filled, it is enabled. | Screen |
| FR-CHK-28 | Payment checking returns `200` with a `message` for a valid payment method and details. | P1 | Given a valid payment method and its details, When `POST /payment/check` is called, Then the API returns `200` with a `message` field. | API `PaymentResponse`; Screen [verify: payment check not submitted] |
| FR-CHK-29 | Guest order submission returns an invoice and a checkout confirmation. | P1 | Given guest checkout is complete with test values, When the guest submits the order, Then the API returns `200` with an `InvoiceResponse` and the confirmation is displayed. | API `POST /invoices/guest`; Screen [verify: order submission not run] |
| FR-CHK-30 | Guest invoice requests include every field required by the API schema. | P1 | Given a guest invoice request, Then it includes `billing_street`, `billing_city`, `billing_state`, `billing_country`, `billing_postal_code`, `payment_method`, `payment_details`, and `cart_id`. | API `POST /invoices/guest` [verify: app request not captured] |
| FR-CHK-31 | Cart item quantity can be updated through the cart quantity endpoint. | P1 | Given a cart ID and a request with `product_id` and integer `quantity`, When `PUT /carts/{cartId}/product/quantity` is called, Then the API returns `200` on success. | API `PUT /carts/{cartId}/product/quantity` [verify: quantity bounds not specified] |

### 3.5 My account
| ID | Requirement | Priority | Acceptance criteria | Source |
|----|-------------|----------|---------------------|--------|
| FR-ACC-01 | The account overview displays navigation for the customer account areas. | P1 | Given a registered test customer is signed in and opens `/account`, Then the page displays `My account`, `Here you can manage your profile, favorites and orders.`, and links named `Favorites`, `Profile`, `Invoices`, and `Messages`. | Screen |
| FR-ACC-02 | The Favorites page displays the customer's saved products. | P1 | Given the registered test customer has favorites, When `/account/favorites` loads, Then each displayed favorite includes a product image, title, truncated description, and remove (`×`) control. | API `GET /favorites`; Screen |
| FR-ACC-03 | A logged-in customer can add a product to favorites. | P2 | Given the registered test customer selects `Add to favourites` for a product, When the favorite is submitted, Then `POST /favorites` sends `product_id` and returns `200`. | API `POST /favorites`; Screen [verify: write path not yet run on test account] |
| FR-ACC-04 | A customer can remove a product from Favorites. | P1 | Given a favorite is displayed, When its remove (`×`) control is selected, Then `DELETE /favorites/{favoriteId}` returns `204` and the product is absent from the Favorites list. | API `DELETE /favorites/{favoriteId}`; Screen [verify: write path not yet run on test account] |
| FR-ACC-05 | The Profile page displays the customer's profile fields. | P1 | Given the registered test customer opens `/account/profile`, Then the page displays `First name`, `Last name`, `Email address`, `Phone`, `Street`, `Postal code`, `City`, `State`, `Country`, and `Update Profile`. | API `GET /users/me`; Screen |
| FR-ACC-06 | Profile updates submit the profile fields through the documented user update API. | P1 | Given the registered test customer changes a displayed profile field, When `Update Profile` is selected, Then the profile fields are submitted to `PUT /users/{userId}` or `PATCH /users/{userId}` with `UserRequest` and the API returns `200`. | API `PUT/PATCH /users/{userId}`, `UserRequest`; Screen [verify: write path not yet run on test account] |
| FR-ACC-07 | The password form displays the fields and controls for changing a password. | P1 | Given the registered test customer opens `/account/profile`, Then the password form displays `Current Password`, `New Password`, and `Confirm New Password`, with visibility toggles on the new and confirmation fields, and a `Change Password` button. | Screen |
| FR-ACC-08 | The New Password field displays the documented password rules and strength states. | P1 | Given the registered test customer enters a new password, Then the checklist specifies at least 8 characters, an uppercase letter, a lowercase letter, a number, and a special symbol, and the strength indicator displays `Weak`, `Moderate`, `Strong`, `Very Strong`, or `Excellent`. | Screen |
| FR-ACC-09 | Changing a password submits the documented change-password fields. | P1 | Given the registered test customer submits the password form, When `POST /users/change-password` is called, Then the request body contains `current_password`, `new_password`, and `new_password_confirmation`, and a successful response is `200`. | API `POST /users/change-password`; Screen [verify: write path not yet run on test account] |
| FR-ACC-10 | The Invoices page displays the customer's invoice list and pagination. | P1 | Given the registered test customer opens `/account/invoices`, Then the list displays `Invoice Number`, `Billing Address`, `Invoice Date`, `Total`, and a `Details` link, with pagination controls labelled `Page-1` through `Page-11`. | Screen |
| FR-ACC-11 | Invoice details display the invoice's recorded information. | P1 | Given the registered test customer selects `Details` for an invoice, When `/account/invoices/{id}` opens, Then it displays `General Information` with `Invoice Number`, `Invoice Date`, and `Total`; `Billing Address` with `Street`, `Postal code`, `City`, `State`, and `Country`; `Payment Information` with `Payment Method` and method-specific fields when present; and a `Products` table with `Quantity`, `Product`, `Price`, and `Total`, populated from API `invoicelines` entries (`quantity`, nested `product.name`, `unit_price`). | API `GET /invoices/{invoiceId}`; Screen |
| FR-ACC-12 | Invoice details provide the Download PDF action. | P2 | Given invoice details are open, When `Download PDF` is selected, Then the application uses `GET /invoices/{invoice_number}/download-pdf-status` and `GET /invoices/{invoice_number}/download-pdf`. | API `GET /invoices/{invoice_number}/download-pdf-status`, `GET /invoices/{invoice_number}/download-pdf`; Screen |
| FR-ACC-13 | The customer Messages page displays its observed empty state. | P2 | Given `GET /messages` returns no customer messages, When `/account/messages` loads, Then it displays `There are no messages yet. Navigate to the contact form and fill out the form.` | API `GET /messages`; Screen |
| FR-ACC-14 | Selecting a customer message displays its subject, message text, and status. | P2 | Given the registered test customer has a message, When the customer selects it, Then the message detail displays its `subject`, `message`, and `status`. | API `GET /messages/{messageId}`; Screen [verify: UI message-detail behavior not tested] |
| FR-ACC-15 | My Account routes require a signed-in customer. | P1 | Given a guest requests `/account`, `/account/favorites`, `/account/profile`, `/account/invoices`, or `/account/messages`, Then the browser is redirected to `/auth/login`. | Screen [verify] |

### 3.6 Contact form
| ID | Requirement | Priority | Acceptance criteria | Source |
|----|-------------|----------|---------------------|--------|
| FR-CON-01 | The Contact Us page displays the contact form controls. | P1 | Given a guest opens `/contact`, Then the page displays `First name`, `Last name`, `Email address`, `Subject`, `Message`, `Attachment`, and a `Send` button. | Screen |
| FR-CON-02 | The Subject selector offers the observed options. | P1 | Given the Subject selector is opened, Then its options are `Customer service`, `Webmaster`, `Return`, `Payments`, `Warranty`, and `Status of my order`. | Screen |
| FR-CON-03 | An empty First name field displays its required message. | P1 | Given First name is empty, When `Send` is selected, Then `First name is required` is displayed. | Screen |
| FR-CON-04 | An empty Last name field displays its required message. | P1 | Given Last name is empty, When `Send` is selected, Then `Last name is required` is displayed. | Screen |
| FR-CON-05 | An empty Email address field displays its required message. | P1 | Given Email address is empty, When `Send` is selected, Then `Email is required` is displayed. | Screen |
| FR-CON-06 | An empty Subject field displays its required message. | P1 | Given Subject is empty, When `Send` is selected, Then `Subject is required` is displayed. | Screen |
| FR-CON-07 | An empty Message field displays its required message. | P1 | Given Message is empty, When `Send` is selected, Then `Message is required` is displayed. | Screen |
| FR-CON-08 | An unauthenticated contact submission requires an email address. | P1 | Given an unauthenticated user completes the other required fields but leaves Email address empty, When `Send` is selected, Then submission is blocked and `Email is required` is displayed. | API `ContactRequest` email description; Screen |
| FR-CON-09 | The Send action submits the contact request. | P1 | Given valid contact form data, When `Send` is selected, Then the application calls `POST /messages` using `ContactRequest`; a successful API response is `200` with `success: true`. | API `POST /messages`, `ContactRequest`; Screen |
| FR-CON-10 | The API limits the free-text Subject field to 120 characters. | P1 | Given a subject of 121 characters, When a request is submitted to `POST /messages`, Then the request is rejected. | API `ContactRequest.subject` `maxLength: 120` [verify: API rejection not tested; UI Subject is a dropdown] |
| FR-CON-11 | The API rejects a Message over the 250-character limit. | P1 | Given a message of 251 characters, When a request is submitted to `POST /messages`, Then the request is rejected. | API `ContactRequest.message` `maxLength: 250` [verify: API rejection not tested] |
| FR-CON-12 | The contact form requires separate First name and Last name fields. | P1 | Given the contact form is displayed, Then First name and Last name are displayed as required fields. | Screen |
| FR-CON-13 | The contact form rejects an Email address over the API limit. | P1 | Given an Email address of 257 characters, When the form is submitted, Then the request is rejected. | API `ContactRequest.email` `maxLength: 256`; Screen [verify: rejection behavior not documented] |
| FR-CON-14 | The Attachment control displays the observed file rule. | P2 | Given the Contact Us page is open, Then the Attachment control displays `Only files with the txt extension are allowed, and files must be 0kb.` | Screen |


## 4. API requirements
| ID | Requirement | Endpoint | Acceptance criteria | Source |
|----|-------------|----------|---------------------|--------|
| API-01 | The login API authenticates a user and returns an access token. | `POST /users/login` | Given valid login credentials, Then the response is `200` and contains `access_token`, `token_type`, and `expires_in`. | API |
| API-02 | The registration API creates a customer account. | `POST /users/register` | Given a valid `UserRequest`, Then the response is `201` with a `UserResponse`; duplicate registration returns `409` and invalid data returns `422`. | API |
| API-03 | The current-user API returns the signed-in user's profile. | `GET /users/me` | Given a valid authenticated request, Then the response is `200` with a `UserResponse`; a request without authentication is rejected with `401`. | API |
| API-04 | The product-list API supports documented catalog query parameters. | `GET /products` | Given optional `by_brand`, `by_category`, `is_rental`, `between`, `sort`, or `page` query values, Then the response is `200` with paginated product data. | API |
| API-05 | The product-detail API returns one product. | `GET /products/{productId}` | Given an existing product ID, Then the response is `200` with a `ProductResponse`; an unknown product ID returns `404`. | API |
| API-06 | The postcode lookup API validates its query parameter limits. | `GET /postcode-lookup` | Given `country` of at most 40 characters, `postcode` of at most 10 characters, and optional `house_number` of at most 10 characters, Then a valid lookup returns `200`; values exceeding documented limits return `422`. | API |
| API-07 | The favorites API returns the authenticated customer's favorites. | `GET /favorites` | Given an authenticated customer request, Then the response is `200` with that customer's favorites; a request without authentication is rejected with `401`. | API |
| API-08 | The favorites API adds the requested product. | `POST /favorites` | Given an authenticated customer and a request containing `product_id`, Then the response is `200` with a `FavoriteResponse`. | API |
| API-09 | The favorites API removes the requested favorite. | `DELETE /favorites/{favoriteId}` | Given an authenticated customer and an existing favorite ID, Then the response is `204`; an unknown favorite ID returns `404`. | API |
| API-10 | The password-change API accepts the documented password fields. | `POST /users/change-password` | Given `current_password`, `new_password`, and `new_password_confirmation`, Then a successful change returns `200`. | API |
| API-11 | The invoice-list API returns the authenticated customer's invoices. | `GET /invoices` | Given an authenticated customer request, Then the response is `200` with paginated invoices associated with that customer. | API |
| API-12 | The invoice-detail API returns the requested invoice. | `GET /invoices/{invoiceId}` | Given an invoice ID available to the customer, Then the response is `200` with an `InvoiceResponse`; an unknown invoice ID returns `404`. | API |
| API-13 | The payment-check API returns its documented response. | `POST /payment/check` | Given a valid payment method and matching payment details, Then the response is `200` with a `message` field. | API |
| API-14 | The guest-invoice API requires all documented invoice fields. | `POST /invoices/guest` | Given a request, Then it contains `billing_street`, `billing_city`, `billing_state`, `billing_country`, `billing_postal_code`, `payment_method`, `payment_details`, and `cart_id`; a valid request returns `200` with an `InvoiceResponse`. | API |
| API-15 | The contact API accepts a valid contact request. | `POST /messages` | Given a valid `ContactRequest`, Then the response is `200` with `success: true`; `subject` and `message` are required, and documented maximum lengths are 120, 250, 120, and 256 characters for `subject`, `message`, `name`, and `email` respectively. | API |
| API-16 | The contact API limits `ContactRequest.name` to 120 characters. | `POST /messages` | Given `name` contains 121 characters, Then the payload exceeds the documented `maxLength: 120`; the API rejection and response have not been tested. | API [verify: rejection not tested] |

## 5. Non-functional requirements

Status: All measures below are proposed targets pending instructor approval; none have been measured or agreed. NFR-03, NFR-09, NFR-10, and NFR-11 require monitoring or test infrastructure that is not available in this assignment.

| ID | Category | Requirement | Measure and method | Source / traceability |
|----|----------|-------------|--------------------|-----------------------|
| NFR-01 | Performance | Public page content is rendered within the proposed target time. | Playwright: time navigation to a defined main-content locator, repeat 30 runs per route, and calculate P95. Target: at most 3 seconds; the route and locator set must be defined. | Assumption; not in `feature-inventory.md` |
| NFR-02 | API performance | API responses meet the proposed latency target under normal test load. | `curl` timing for 100 requests per endpoint; calculate P95. Run state-changing endpoints only in an isolated test environment. Target: at most 2 seconds. | Assumption; not in `feature-inventory.md` |
| NFR-03 | Availability | The application is available during the proposed service window. | A `curl` health check would need to be monitored and aggregated over a calendar month. That monitoring period and infrastructure are unavailable in this assignment. Target: at least 99.5% per month. | Assumption; not in `feature-inventory.md` |
| NFR-04 | Compatibility | The web application supports the browser engines required by B6. | Run the same Playwright smoke tests in Chromium, Firefox, and WebKit; record pass/fail by engine (3 engines). | Assignment brief B6 |
| NFR-05 | Responsive layout | Core pages have no horizontal overflow at the proposed viewport widths. | Playwright: check `document.documentElement.scrollWidth <= document.documentElement.clientWidth` in Chromium, Firefox, and WebKit at widths of 320, 375, 768, 1024, 1440, and 1920 CSS pixels (18 combinations). Target: 0 failures. | Assignment brief B6; viewport targets remain proposed |
| NFR-06 | Accessibility | Core pages meet the proposed automated accessibility threshold. | Run axe-core on the defined core pages across the 6 functional areas; record critical and serious violations. Target: 0 violations. | Assumption; not in `feature-inventory.md` |
| NFR-07 | Keyboard access | Keyboard users can reach and operate interactive controls on core pages. | Playwright: traverse and operate the defined control inventory with keyboard input; record the proportion that pass. Target: 100%. | Assumption; not in `feature-inventory.md` |
| NFR-08 | Form feedback | Form validation feedback is presented within the proposed target interval. | Playwright: time from the defined submit or field-validation trigger until its validation message is visible. Target: at most 1 second. | Assumption; not in `feature-inventory.md` |
| NFR-09 | Reliability | Valid API operations complete without server errors in an isolated test environment. | In an isolated environment, use `curl`/API requests for 1,000 valid requests and calculate the successful-response percentage. This cannot be run safely against the shared demo. Target: at least 99.5%. | Assumption; not in `feature-inventory.md` |
| NFR-10 | Capacity | The application supports the proposed concurrent customer load. | Requires a load generator to create 100 concurrent sessions and measure API P95 at most 2 seconds; the allowed tools and project environment do not provide this setup. | Assumption; not in `feature-inventory.md` |
| NFR-11 | Recoverability | Service recovery meets the proposed recovery objectives. | Requires a controlled outage and backup/restore infrastructure to measure RTO at most 4 hours and RPO at most 24 hours; neither is available in this assignment. | Assumption; not in `feature-inventory.md` |
| NFR-12 | Transport security | Application and API traffic negotiates the proposed TLS version. | Use `curl -v --tlsv1.2 --tls-max 1.2` against both origins to confirm TLS 1.2; try `--tlsv1.1 --tls-max 1.1` to check TLS 1.1 rejection if the client supports that version. This checks origins, not every route. Target: TLS 1.2 or higher. | Assumption; not in `feature-inventory.md` |

## 6. Open questions
- Are the observed empty-search messages in FR-CAT-17 the expected behavior when the catalog returns no products?
- Do selected category and brand filters combine with AND or OR logic? (FR-CAT-21)
- Is the documented password recovery behavior that sets the password to `welcome02` the intended customer-facing policy? (FR-AUTH-12)
- Which minimum password length is authoritative: the UI's 6-character rule or the API's 8-character rule? (FR-AUTH-26, FR-AUTH-28)
- Is `Sign in with Google` in scope, and what behavior and acceptance criteria apply?
- Does the admin `Display CO₂ sustainability features` setting control the storefront rating, sorting, and filter as described? The admin panel itself remains out of scope. (FR-CAT-09, FR-CAT-10, FR-CAT-24, FR-CAT-25)
- Are test products available at the 1 and 100 price boundaries, and just outside those boundaries, to verify the default range? (FR-CAT-13, FR-CAT-14)
- Does the cart badge count total units or distinct cart lines? (FR-CAT-40)
- What minimum and maximum quantity does the cart quantity endpoint accept? (FR-CHK-31)
- How are the separate UI `First name` and `Last name` values mapped to the API's single `ContactRequest.name` field?
- What response status and body does `POST /messages` return when a `ContactRequest` field exceeds its documented maximum length? (FR-CON-10, FR-CON-11, FR-CON-13, API-16)
- The account write paths (favorite add/remove, profile update, and password change) have not been run on a registered test customer. When can they be verified? (FR-ACC-03, FR-ACC-04, FR-ACC-06, FR-ACC-09)
- The account-route redirect, payment check, and guest invoice submission have not been verified. Can these be exercised with a registered test customer and dedicated test values after instructor approval? (FR-ACC-15, FR-CHK-28, FR-CHK-29, FR-CHK-30)
- Does the attachment endpoint enforce the UI's `.txt` and 0 KB rule? (FR-CON-14)
- Which in-scope routes and main-content locators are included in NFR-01?
- Which in-scope interactive controls make up the NFR-07 keyboard test inventory?
- Is the review chat an instructor-approved tool for this assignment? Do not count review-derived rows as approved-tool evidence until confirmed.
- Can the instructor provide or approve infrastructure for measuring the proposed month-long availability, 1,000-request reliability, 100-session capacity, and recovery targets? These remain proposed only; this assignment has no uptime monitor, isolated load-test setup, load generator, or backup/recovery environment. (NFR-03, NFR-09, NFR-10, NFR-11)