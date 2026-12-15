# Toolshop — Exploratory Testing Feature Inventory

- **Application URL:** `https://practicesoftwaretesting.com/`
- **API Base URL:** `https://api.practicesoftwaretesting.com`
- **Page Title / Footer Observed:** `Practice Software Testing - Toolshop - v5.0` | `v2.5 | Built 2026-12-14 | Angular 20.0.5`
- **API Spec:** `docs/evidence/openapi.json` (OpenAPI 3.2.0, `Toolshop API v5.0.0`)
Live OpenAPI JSON is served at `https://api.practicesoftwaretesting.com/docs?api-docs.json`.
- **User Roles Observed:**
  - **Guest** (unauthenticated visitor)
  - **Customer** (verified with demo account `customer@practicesoftwaretesting.com` — Jane Doe)
  - **Admin** (verified with demo account `admin@practicesoftwaretesting.com` — John Doe)

---

## 1. Global Navigation, Localization & Floating Widgets

### Area: Top Bar, Navigation Menu & Footer
- **Header Links / Controls (Guest):**
  - Documentation banner link (`https://testsmith-io.github.io/practice-software-testing/#/`)
  - Practice banner buttons: `Testing Guide` (opens split-screen testing guide modal), `🐛 Bug Hunting`
  - Brand logo link (`Home`, `/`)
  - Main menu: `Home` (`/`), `Categories` dropdown (`Hand Tools` `/category/hand-tools`, `Power Tools` `/category/power-tools`, `Other` `/category/other`, `Special Tools` `/category/special-tools`, `Rentals` `/rentals`), `Contact` (`/contact`), `Sign in` (`/auth/login`)
  - Cart icon link (`cart`, `/checkout`) with item count badge (appears once >= 1 item is in cart)
  - `Select language` dropdown (`EN` default; options: `DE`, `EL`, `EN`, `ES`, `FR`, `NL`, `TR`)
- **Header Controls (Authenticated):**
  - `Sign in` is replaced by user dropdown button (`Jane Doe` for customer; `John Doe` for admin)
- **Footer Links & Widgets:**
  - `Privacy Policy` (`/privacy`)
  - Floating `Open chat` button (opens `Chat Assistant` widget with `"Hi! How can I help you today?"` and quick actions: `Find a product`, `Order a product`, `Checkout`, `Create support ticket`)
  - Floating `Show live shop activity` / `Hide live shop activity` button (consumes `GET /sales-stream` Server-Sent Events feed with `Clear` button)
- **Roles:** Guest, Customer, Admin
- **Screenshots:** `evidence/01-home-catalog.png`, `evidence/02-categories-dropdown.png`

---

## 2. Registration, Login & Password Recovery

### Page: Login (`/auth/login`)
- **Fields:**
  - `Email address *` (placeholder: `Your email`, required)
  - `Password *` (placeholder: `Your password`, masked with show/hide toggle button, required)
- **Actions:**
  - `Sign in with Google` (`OAuth` alternative login button) `[verify]`
  - `Login` submit button
  - Link: `Register your account` (`/auth/register`)
  - Link: `Forgot your Password?` (`/auth/forgot-password`)
- **Messages seen:**
  - Empty submit: `Email is required`, `Password is required`
  - Invalid credentials (`wrong@example.com` / `WrongPass1!`): `Invalid email or password`
  - API also documents `403 Account disabled` and `423 Account locked, too many failed attempts` `[verify]`
- **Roles:** Guest
- **Screenshots:** `evidence/04-login-page.png`, `evidence/08-login-error.png`

### Page: Customer Registration (`/auth/register`)
- **Fields (and API `UserRequest` constraints):**
  - `First name` (placeholder `First name *`, required; API `maxLength: 40`)
  - `Last name` (placeholder `Your last name *`, required; API `maxLength: 20`)
  - `Date of Birth *` (placeholder `YYYY-MM-DD`, required; API: valid date 18–75 years ago)
  - `Country` (combobox with full country list, required; API `maxLength: 40`)
  - Helper text: `Choose your country and enter the postal code and house number. Street, city and state will be filled in automatically.` (triggers `GET /postcode-lookup`)
  - `Postal code` (placeholder `Your Postcode *`, required; API `maxLength: 10`)
  - `House number` (placeholder `e.g. 42 *`, required; API `maxLength: 10`)
  - `Street` (placeholder `Your Street *`, required; API `maxLength: 70`)
  - `City` (placeholder `Your City *`, required; API `maxLength: 40`)
  - `State` (placeholder `Your State *`, required; API `maxLength: 40`)
  - `Phone` (placeholder `Your phone *`, required in UI; API `maxLength: 24`)
  - `Email address` (placeholder `Your email *`, required, email format; API `maxLength: 256`)
  - `Password` (placeholder `Your password`, masked with visibility toggle, required; password checklist: at least 8 characters, uppercase & lowercase, at least one number, at least one special symbol; 5-step strength bar: `Weak`, `Moderate`, `Strong`, `Very Strong`, `Excellent`)
- **Actions:** `Register` button
- **Messages seen (empty submit):**
  - `First name is required`
  - `Last name is required`
  - `Please enter a valid date in YYYY-MM-DD format.` and `Date of Birth is required`
  - `Country is required`
  - `Postcode is required`
  - `House number is required`
  - `Street is required`
  - `City is required`
  - `State is required`
  - `Phone is required.`
  - `Email is required`
  - `Password is required`, `Password must be minimal 6 characters long.`, `Password can not include invalid characters.`
- **Observed Discrepancy (`[verify]` / Possible Defect):** Helper text and API `UserRequest` specify `minLength: 8` characters, whereas the validation alert displays `Password must be minimal 6 characters long.`
- **Roles:** Guest
- **Screenshots:** `evidence/05-register-page.png`, `evidence/09-register-errors.png`

### Page: Forgot Password (`/auth/forgot-password`)
- **Fields:** `Email address *` (placeholder `Your email`, required)
- **Actions:** `Set New Password` button
- **Messages seen (empty submit):** `Email is required`
- **API Note (`[verify]`):** `POST /users/forgot-password` description states it resets password to `welcome02`.
- **Roles:** Guest
- **Screenshots:** `evidence/06-forgot-password.png`, `evidence/11-forgot-password-errors.png`

---

## 3. Product Catalog, Filtering, Comparison & Rentals

### Page: Home / Product Catalog (`/`) and Category Views (`/category/{slug}`)
- **Controls & Filters:**
  - `Sort` combobox: blank (default), `Name (A - Z)`, `Name (Z - A)`, `Price (High - Low)`, `Price (Low - High)`, `CO₂ Rating (A - E)`, `CO₂ Rating (E - A)`
  - `Price Range` dual-handle slider (`ngx-slider`): range `0` to `200`, initial selected range `1` to `100`
  - `Search`: `Search` textbox, `X` clear button, `Search` submit button
  - `By category:` nested checkboxes:
    - `Hand Tools`: `Hammer`, `Hand Saw`, `Wrench`, `Screwdriver`, `Pliers`, `Chisels`, `Measures`
    - `Power Tools`: `Grinder`, `Sander`, `Saw`, `Drill`
    - `Other`: `Tool Belts`, `Storage Solutions`, `Workbench`, `Safety Gear`, `Fasteners`
  - `By brand:` checkboxes: `ForgeFlex Tools`, `MightyCraft Hardware`
  - `Sustainability:` checkbox `Show only eco-friendly products`
- **Product Card Display:**
  - Product image, `Compare` button, Product name (`heading`), `CO₂:` rating bar (`A B C D E`), price (e.g., `$14.15`), `Out of stock` badge when `in_stock` is false (e.g., `Long Nose Pliers`)
  - Pagination bar: `Previous («)`, `Page-1`..`Page-5`, `Next (»)`
- **Messages seen:**
  - No matching search (`nonexistentxyz999`): `Searched for: nonexistentxyz999`, `0 products found for 'nonexistentxyz999'`, `There are no products found.`
- **Roles:** Guest, Customer, Admin
- **Screenshots:** `evidence/01-home-catalog.png`, `evidence/03-search-no-results.png`

### Page: Product Comparison (`/comparison`)
- **Trigger:** Clicking `Compare` on product cards or product detail pages shows a bottom comparison bar: `2 product(s) selected`, `Clear All` button, `Compare Now` link (`/comparison`).
- **Controls & Display:**
  - `Show differences only` checkbox, `Clear All` button
  - Comparison table comparing selected products across: `Remove <name> from comparison (×)` button, image & title links, `Price`, `Brand`, `Category`, `Availability` (`In Stock` / etc.), `CO₂ Rating`, `Eco-Friendly`, `Specifications` (`Handle Material`, `Length`, `Material`, `Warranty`, `Weight`), `Description`
- **Roles:** Guest, Customer, Admin
- **Screenshot:** `evidence/34-comparison.png`

### Page: Rentals (`/rentals`)
- **Display:** Informational listing of hourly rental equipment (`Excavator`, `Bulldozer`, `Crane`) with image, title, and description (no add-to-cart or booking controls observed).
- **Roles:** Guest, Customer, Admin
- **Screenshot:** `evidence/14-rentals.png`

---

## 4. Product Details

### Page: Product Detail (`/product/{productId}`)
- **Display:**
  - Product image with Unsplash attribution caption
  - Title, category pill, brand pill, unit price, `CO₂:` rating (`A–E`), full description
  - Quantity controls: `Decrease quantity` (`-`), `Quantity` numeric input (default `1`), `Increase quantity` (`+`)
  - `Specifications` key/value table (e.g. `Handle Material`, `Length`, `Material`, `Warranty`, `Weight`)
  - `Related products` section (4 related product cards with `More information` link)
- **Actions:**
  - `Add to cart` (adds selected quantity to cart; updates header `cart` badge count)
  - `Add to favourites` (requires Customer login to persist via `POST /favorites`) `[verify]`
  - `Compare`
- **Out-of-stock Behaviour (observed on `Long Nose Pliers`):**
  - `Decrease quantity`, `Quantity` input, `Increase quantity`, and `Add to cart` are all `disabled`; `Out of stock` text is displayed; `Add to favourites` and `Compare` remain enabled.
- **Roles:** Guest, Customer, Admin
- **Screenshots:** `evidence/12-product-detail.png`, `evidence/13-product-out-of-stock.png`, `evidence/15-added-to-cart-toast.png`

---

## 5. Cart & 4-Step Checkout

### Step 1: Cart (`/checkout`)
- **Stepper:** `1. Cart` → `2. Sign in` → `3. Billing Address` → `4. Payment`
- **Fields / Display:** Line-item table (`Item`, `Quantity` spinbutton, `Price`, `Total`, remove icon), cart `Total` row
- **Actions:** `Continue Shopping`, `Proceed to checkout`
- **Screenshot:** `evidence/16-cart-step1.png`

### Step 2: Sign in or Continue as Guest (`/checkout`)
- **Tabs:**
  - `Sign in` tab: `Email address *`, `Password *`, `Login` button, `Register your account` link, `Forgot your Password?` link
  - `Continue as Guest` tab (`Checkout without creating an account`): `Email address *`, `First name *`, `Last name *`, `Continue as Guest` button
- **After Guest submit:** Shows `"Continuing as guest: <First> <Last> (<email>)"` and `Proceed to checkout` button.
- **Screenshots:** `evidence/17-checkout-step2-signin-or-guest.png`, `evidence/18-checkout-step2-guest.png`

### Step 3: Billing Address (`/checkout`)
- **Fields:**
  - `Country` combobox (required)
  - Helper text: `Enter country, postal code and house number. We will fill in the rest automatically.` (`GET /postcode-lookup`)
  - `Postal code` (placeholder `Your Postcode *`)
  - `House number` (placeholder `e.g. 42 *`)
  - `Street` (placeholder `Your Street *`)
  - `City` (placeholder `Your City *`)
  - `State` (placeholder `State *`)
- **Actions:** `Proceed to checkout` (disabled until required billing address fields are populated/valid)
- **Screenshot:** `evidence/19-checkout-step3-billing.png`

### Step 4: Payment (`/checkout`)
- **Fields by `Payment Method` selection (`Choose your payment method` disabled by default):**
  1. **Bank Transfer:** `Bank Name`, `Account Name`, `Account Number` (helper: no spaces or hyphens); `Check payment` button disabled until filled
  2. **Cash on Delivery:** no additional fields; `Check payment` button immediately enabled
  3. **Credit Card:** `Credit Card Number` (helper: 16-digit format `0000-0000-0000-0000` with hyphens), `Expiration Date`, `CVV` (3- or 4-digit), `Card Holder Name`
     - **Observed Discrepancy (`[verify]` / Possible Defect):** `Check payment` button became enabled as soon as `Credit Card` was selected, even with all card fields empty.
  4. **Buy Now Pay Later:** `Monthly Installments` combobox (`Choose your monthly installments` disabled, `3 Monthly Installments`, `6 Monthly Installments`, `9 Monthly Installments`, `12 Monthly Installments`); `Check payment` disabled until selected
  5. **Gift Card:** `Gift Card Number` (16 letters and/or digits), `Validation Code` (4-character code); `Check payment` disabled until filled
- **Order Submission (`[verify]`):** Final confirmation message/invoice number after clicking `Check payment` / `Confirm` (`POST /payment/check`, `POST /invoices` or `POST /invoices/guest`) was not executed to avoid polluting shared demo orders.
- **Screenshot:** `evidence/20-checkout-step4-payment.png`

---

## 6. My Account (Customer)

### Page: Account Overview (`/account`)
- **Display:** Heading `My account` (`Here you can manage your profile, favorites and orders.`) with navigation cards: `Favorites` (`/account/favorites`), `Profile` (`/account/profile`), `Invoices` (`/account/invoices`), `Messages` (`/account/messages`)
- **Roles:** Customer
- **Screenshot:** `evidence/21-customer-account.png`

### Page: Favorites (`/account/favorites`)
- **Display:** List of favorited products with image, product title, truncated description, and remove (`×` / delete) button.
- **Roles:** Customer
- **Screenshot:** `evidence/22-customer-favorites.png`

### Page: Profile, Password & 2FA (`/account/profile`)
- **Profile Fields:** `First name`, `Last name`, `Email address`, `Phone`, `Street`, `Postal code`, `City`, `State`, `Country` + `Update Profile` button
- **Change Password Fields:** `Current Password`, `New Password` (with visibility toggle + same 8-char complexity checklist + 5-level strength bar), `Confirm New Password` (with visibility toggle) + `Change Password` button
- **Two-Factor Authentication (`Set up Two-Factor Authentication`):**
  - On demo account `customer@practicesoftwaretesting.com`, displays alert: `Error: Access denied: If you want to configure TOTP, please create your own account.`
  - Custom registered users can set up and verify TOTP via `/totp/setup` and `/totp/verify` `[verify]`.
- **Roles:** Customer
- **Screenshot:** `evidence/23-customer-profile.png`

### Pages: Invoices List (`/account/invoices`) & Invoice Details (`/account/invoices/{id}`)
- **List Columns:** `Invoice Number`, `Billing Address`, `Invoice Date`, `Total`, `Details` link + pagination (`Page-1`..`Page-11`)
- **Details View:**
  - `Download PDF` button (triggers `/invoices/{invoice_number}/download-pdf-status` & `/download-pdf`)
  - `General Information`: `Invoice Number`, `Invoice Date`, `Total`
  - `Billing Address`: `Street`, `Postal code`, `City`, `State`, `Country`
  - `Payment Information`: `Payment Method` (e.g., `Buy Now Pay Later`), method-specific fields (e.g., `Monthly Installments`)
  - `Products` table: `Quantity`, `Product`, `Price`, `Total`
- **Roles:** Customer
- **Screenshots:** `evidence/24-customer-invoices.png`, `evidence/33-invoice-detail.png`

### Page: Customer Messages (`/account/messages`)
- **Display:** Empty state observed on demo customer: `There are no messages yet. Navigate to the contact form and fill out the form.` (When messages exist, lists user's contact messages and detail/reply thread `[verify]`.)
- **Roles:** Customer
- **Screenshot:** `evidence/25-customer-messages.png`

---

## 7. Contact Form

### Page: Contact Us (`/contact`)
- **Fields:**
  - `First name` (placeholder `Your first name *`, required)
  - `Last name` (placeholder `Your last name *`, required)
  - `Email address` (placeholder `Your email *`, required) — note: when authenticated, API `ContactRequestAuthenticated` associates message with `user_id` `[verify]`
  - `Subject` combobox (required; options: `Customer service`, `Webmaster`, `Return`, `Payments`, `Warranty`, `Status of my order`)
  - `Message *` textarea (required; API `maxLength: 250`)
  - `Attachment` file upload button with rule text: `Only files with the txt extension are allowed, and files must be 0kb.` (`POST /messages/{messageId}/attach-file`)
- **Actions:** `Send` button
- **Messages seen (empty submit):** `First name is required`, `Last name is required`, `Email is required`, `Subject is required`, `Message is required`
- **Roles:** Guest, Customer
- **Screenshots:** `evidence/07-contact-page.png`, `evidence/10-contact-errors.png`

---

## 8. Admin Panel

### Admin Navigation (`John Doe` menu)
- Links: `Dashboard` (`/admin/dashboard`), `Brands` (`/admin/brands`), `Categories` (`/admin/categories`), `Products` (`/admin/products`), `Orders` (`/admin/orders`), `Users` (`/admin/users`), `Messages` (`/admin/messages`), `Settings` (`/admin/settings`), `Reports` submenu button, `Sign out`
- **Screenshot:** `evidence/27-admin-menu.png`

### Page: Admin Dashboard (`/admin/dashboard`)
- **Display:** `Sales over the years` section/chart + `Latest orders` table (`Invoice Number`, `Billing Address`, `Invoice Date`, `Status`, `Total`, `Edit` link to `/admin/orders/edit/{id}`)
- **Screenshot:** `evidence/26-admin-dashboard.png`

### Page: Admin Products (`/admin/products`)
- **Controls:** `Add Product` link (`/admin/products/add`), `Search products` input, `Search` button, `Reset` button
- **Table:** `Id`, `Name`, `Stock`, `Price`, `Edit` (`/admin/products/edit/{id}`), `Delete` button + pagination
- **Screenshot:** `evidence/28-admin-products.png`

### Page: Admin Orders (`/admin/orders`)
- **Controls:** `Search orders` input, `Search` button, `Reset` button
- **Table:** `Invoice Number`, `Billing Address`, `Invoice Date`, `Status` (`AWAITING_FULFILLMENT`, `ON_HOLD`, `AWAITING_SHIPMENT`, `SHIPPED`, `COMPLETED`), `Total`, `Edit` link (`/admin/orders/edit/{id}`)
- **Screenshot:** `evidence/29-admin-orders.png`

### Page: Admin Users (`/admin/users`)
- **Controls:** `Add User` link (`/admin/users/add`), `Search users` input, `Search` button, `Reset` button
- **Table:** `Id`, `Name`, `Email`, `Edit` (`/admin/users/edit/{id}`), `Delete` button + pagination
- **Screenshot:** `evidence/30-admin-users.png`

### Page: Admin Messages (`/admin/messages`)
- **Table:** `Name`, `Subject`, `Status` (`NEW`, `ON_HOLD`, `IN_PROGRESS`, `RESOLVED`), `Date`, `Details` link (`/admin/messages/{id}`)
- **Screenshot:** `evidence/31-admin-messages.png`

### Page: Admin Settings (`/admin/settings`)
- **Fields / Toggles:**
  - `Payment endpoint` textbox (override payment validation endpoint)
  - `Retrieve geolocation` checkbox (enables browser geolocation prompt for location discounts in New York, Mumbai, Tokyo, Amsterdam, London)
  - `Display CO₂ sustainability features` checkbox (checked by default; controls A–E rating, eco filter, CO₂ sort)
  - `Display eco-friendly badge` checkbox (checked by default; controls green ECO badge on A/B products)
- **Actions:** `Save`, `Clear storage` (clears settings, geolocation, and cart, preserving auth token), `Back` (`/admin/dashboard`)

### Other Admin Pages (from menu & OpenAPI — `[verify]` in UI)
- `/admin/brands` (Brand CRUD: `GET/POST/PUT/PATCH/DELETE /brands`, search)
- `/admin/categories` (Category CRUD: `GET/POST/PUT/PATCH/DELETE /categories`, tree, search)
- `/admin/orders/edit/{id}` & `/admin/messages/{id}` (order status/status_message updates, contact reply & status updates)
- `Reports` submenu (backed by `/reports/total-sales-per-country`, `/reports/top10-purchased-products`, `/reports/top10-best-selling-categories`, `/reports/total-sales-of-years`, `/reports/average-sales-per-month`, `/reports/average-sales-per-week`, `/reports/customers-by-country`)
