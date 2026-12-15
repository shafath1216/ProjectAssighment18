# Toolshop — Data Model

## 1. Level-0 data flow diagram

```mermaid
flowchart LR
    Guest[Guest] -->|catalog and cart requests; ContactRequest; InvoiceRequest| P0((0 Toolshop))
    P0 -->|ProductResponse; CategoryResponse; CartResponse; ContactResponse; InvoiceResponse| Guest
    Customer[Registered customer] -->|UserRequest; FavoriteRequest; InvoiceRequest| P0
    P0 -->|UserResponse; ProductResponse; CartResponse; FavoriteResponse; InvoiceResponse| Customer
    P0 -->|PaymentRequest| Payment["Payment service [verify: external integration]"]
    Payment -->|200 response: inline object| P0
    P0 -->|country, postcode, optional house_number| Postcode["Postcode lookup service [verify: deployed external dependency]"]
    Postcode -->|200 response: inline object| P0
```

`PaymentRequest`, `InvoiceRequest`, `ContactRequest`, `FavoriteRequest`, `UserRequest`, and the listed response names are OpenAPI component schemas. The `POST /payment/check` and `GET /postcode-lookup` success response objects are inline, not named component schemas. The OpenAPI describes postcode lookup as configurable, with a local faker default or an external HTTP driver; whether the deployed system uses an external service is [verify]. The payment service boundary is also [verify].

## 2. Level-1 data flow diagram

```mermaid
flowchart LR
    Guest[Guest] --> P2((2 Catalog))
    Customer[Registered customer] --> P1((1 Authentication))
    Customer --> P2
    Customer --> P3((3 Cart))
    Customer --> P4((4 Checkout and invoicing))
    Customer --> P5((5 Account))
    Guest --> P6((6 Contact))
    Customer --> P6

    P1 -->|UserResponse| D1[(D1 UserResponse)]
    D1 -->|UserResponse| P1
    P2 -->|ProductResponse; BrandResponse; CategoryResponse| D2[(D2 ProductResponse, BrandResponse, CategoryResponse)]
    D2 --> P2
    P3 -->|CartResponse; CartItemResponse| D3[(D3 CartResponse, CartItemResponse)]
    D3 --> P3
    P4 -->|InvoiceResponse; InvoiceLineResponse| D4[(D4 InvoiceResponse, InvoiceLineResponse)]
    D4 --> P4
    P5 -->|FavoriteResponse| D5[(D5 FavoriteResponse)]
    D5 --> P5
    P6 -->|ContactResponse; ContactResponseAuthenticated; ContactResponseFull| D6[(D6 Contact schemas)]
    D6 --> P6

    P1 -->|UserResponse| Customer
    P2 -->|ProductResponse; CategoryResponse| Customer
    P3 -->|CartResponse| Customer
    P4 -->|InvoiceResponse| Customer
    P5 -->|FavoriteResponse| Customer
    P6 -->|ContactResponse| Guest
    P6 -->|ContactResponseAuthenticated| Customer
    P3 -->|CartResponse| P4
    P4 -->|PaymentRequest| Payment["Payment service [verify]"]
    Payment -->|200 response: inline object| P4
    P4 -->|country, postcode, optional house_number| Postcode["Postcode lookup service [verify]"]
    Postcode -->|200 response: inline object| P4
```

The six processes are Authentication, Catalog, Cart, Checkout and invoicing, Account, and Contact. The six logical data-store groups use only schemas named in `openapi.json`. D6 groups the three Contact response schemas shown in the diagram; whether it maps to a persistent store is [verify]. Flows and external integrations not represented by named schemas are marked or described as inline.

## 3. ER model

All six selected schema names and listed fields exist in `components.schemas`. The specification exposes `id` fields but does not declare database primary-key or foreign-key constraints. Therefore, `id` is shown as an inferred primary key and each `_id` association and cardinality is [verify].

| Entity schema | Primary key (inferred) | Relation fields in schema |
|---|---|---|
| `UserResponse` | `id` [verify] | Referenced by `InvoiceResponse.user_id`, `FavoriteResponse.user_id`, and `ContactResponseAuthenticated.user_id` [verify] |
| `ProductResponse` | `id` [verify] | Referenced by `InvoiceLineResponse.product_id` and `FavoriteResponse.product_id` [verify] |
| `InvoiceResponse` | `id` [verify] | Contains `invoicelines`, an array of `InvoiceLineResponse`; referenced by `InvoiceLineResponse.invoice_id` [verify] |
| `InvoiceLineResponse` | `id` [verify] | `invoice_id`, `product_id` [verify] |
| `FavoriteResponse` | `id` [verify] | `user_id`, `product_id` [verify] |
| `ContactResponseAuthenticated` | `id` [verify] | `user_id` [verify] |

| Relation | Field evidence | Cardinality |
|---|---|---|
| `UserResponse` — `InvoiceResponse` | `InvoiceResponse.user_id` → `UserResponse.id` | User 1:N invoices [verify] |
| `InvoiceResponse` — `InvoiceLineResponse` | `InvoiceLineResponse.invoice_id` → `InvoiceResponse.id`; `InvoiceResponse.invoicelines` references `InvoiceLineResponse` | Invoice 1:N invoice lines [verify] |
| `ProductResponse` — `InvoiceLineResponse` | `InvoiceLineResponse.product_id` → `ProductResponse.id` | Product 1:N invoice lines [verify] |
| `UserResponse` — `FavoriteResponse` | `FavoriteResponse.user_id` → `UserResponse.id` | User 1:N favorites [verify] |
| `ProductResponse` — `FavoriteResponse` | `FavoriteResponse.product_id` → `ProductResponse.id` | Product 1:N favorites [verify] |
| `UserResponse` — `ContactResponseAuthenticated` | `ContactResponseAuthenticated.user_id` → `UserResponse.id` | User 1:N contact records [verify] |
| `UserResponse` — `ProductResponse` through `FavoriteResponse` | `FavoriteResponse.user_id` and `FavoriteResponse.product_id` | N:M through favorites [verify] |

## 4. Test ideas

| # | Test idea | SRS ID |
|---:|---|---|
| 1 | Submit valid registered-customer credentials; check for the documented token response and authenticated UI state. | FR-AUTH-01 |
| 2 | Submit an incorrect password or unregistered email; check the specified rejection and that no token is issued. | FR-AUTH-04 |
| 3 | Register with valid required customer fields; check for `201` and account creation. | FR-AUTH-29 |
| 4 | Open a product card and check that its product detail page is displayed. | FR-CAT-30 |
| 5 | Search the catalog and check the matching product results. | FR-CAT-15 |
| 6 | Add an in-stock product with a selected quantity; check that the cart request uses that quantity. | FR-CAT-39 |
| 7 | Display a cart with an item and check the item, quantity, price, and line total columns. | FR-CHK-02 |
| 8 | Remove a cart item and check it is absent and the displayed total is recalculated. | FR-CHK-04 |
| 9 | Update a cart item's quantity through the quantity endpoint; check the documented success response. | FR-CHK-31 |
| 10 | Call postcode lookup with country and postcode, with and without optional `house_number`; check the query parameters. | FR-CHK-12 |
| 11 | Submit valid payment method details to the payment-check operation; check for `200` and a `message`. Execution remains [verify]. | FR-CHK-28 |
| 12 | Submit a guest order using approved test values; check for an `InvoiceResponse` and checkout confirmation. Execution remains [verify]. | FR-CHK-29 |
| 13 | Add a product to favorites and remove it; check the documented response and that it is absent from the favorites list. Execution remains [verify]. | FR-ACC-03, FR-ACC-04 |
| 14 | Submit valid contact form data; check that `POST /messages` uses `ContactRequest` and returns the documented success response. | FR-CON-09 |

Counts: **6 entities**, **6 Level-1 processes**, **6 logical data-store groups**, and **14 test ideas**.