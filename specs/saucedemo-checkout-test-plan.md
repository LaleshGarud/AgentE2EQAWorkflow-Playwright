# SauceDemo Checkout Test Plan

## Application Overview

# SauceDemo Checkout Test Plan (SCRUM-101)

## Overview
This test plan covers the end-to-end checkout flow for the SauceDemo application (https://www.saucedemo.com) and maps directly to SCRUM-101 acceptance criteria: AC1 Cart Review; AC2 Checkout Info Entry; AC3 Order Overview; AC4 Order Completion; AC5 Error Handling.

Scope: login, add to cart, cart review, checkout information entry, order overview, finish order, negative validation, cancel/back flows, edit cart during checkout, and mobile/responsive checks.

Tested URL: https://www.saucedemo.com
Test credentials: username `standard_user`, password `secret_sauce`

## Test Environment
- Platforms: Windows 10/11, macOS (latest), Ubuntu (latest)
- Browsers: Chromium, Firefox, WebKit (via Playwright)
- Viewports: Desktop (1920x1080), Tablet (768x1024), Mobile (375x667)
- Network: Normal (3G/4G simulated for one responsiveness test)
- Data isolation: Use a fresh browser context per scenario
- Starting state: Logged out and no cart items unless scenario specifies otherwise

## Test Data
- Credentials: `standard_user` / `secret_sauce`
- Positive checkout info:
  - First Name: "Alice"
  - Last Name: "Smith"
  - Postal Code: "94107"
- Invalid postal codes: empty string, "abcde", "!@#"
- Edge/maximum length: first name 100 chars, last name 100 chars

## Selectors and UI Elements (for testers & automation)
- Login: `#user-name`, `#password`, `#login-button`
- Inventory items: `.inventory_item`, `.inventory_item_name`, `.inventory_item_price`
- Add to cart: `button[id^="add-to-cart"]`, `[data-test^="add-to-cart"]`
- Cart link: `.shopping_cart_link`
- Cart item row: `.cart_item`, `.cart_list .cart_item` (verify name/price)
- Checkout button (cart): `[data-test="checkout"]`, `#checkout`
- Checkout info inputs: `[data-test="firstName"]`, `[data-test="lastName"]`, `[data-test="postalCode"]` (also `#first-name`, `#last-name`, `#postal-code` fallback)
- Continue button: `[data-test="continue"]`, `#continue`
- Cancel button: `[data-test="cancel"]`, `.cart_cancel_link`, `.btn_secondary` (context dependent)
- Overview selectors: `.summary_subtotal_label`, `.summary_tax_label`, `.summary_total_label`, `.cart_item` (on overview)
- Finish button: `[data-test="finish"]`, `#finish`
- Order complete: `.complete-header`, `.complete-text`
- Error messages: `.error-message-container`, `h3[data-test="error"]` (or `.error`)

## Test Scenarios
All scenarios include: Title, Preconditions, Test Data, Step-by-step Actions, Expected Results, Priority/Severity, Recommended Playwright tags and suggested filename.

### Group: AC1 — Cart Review

1) Title: Cart Review — Add item and verify cart contents (Happy Path)
- Preconditions: Logged in as `standard_user`; inventory page open; cart empty
- Test Data: choose first inventory item
- Steps:
  1. Click `Add to cart` on item A
  2. Click cart icon (`.shopping_cart_link`)
- Expected Results:
  - Cart shows 1 item with correct name and price
  - Cart badge shows count = 1
  - `Checkout` button present and enabled
- Priority: High / Severity: Major
- Playwright tags/suite: @cart @smoke
- Suggested file: tests/saucedemo-checkout/cart-review-add.spec.ts

2) Title: Cart Review — Multiple items, quantities and remove
- Preconditions: Logged in
- Test Data: add 2 different items
- Steps:
  1. Add item A and item B
  2. Open cart
  3. Remove item A
- Expected Results:
  - Cart initially shows 2 items
  - After removal, only item B remains and count decrements
- Priority: Medium / Severity: Major
- Tags: @cart @regression
- File: tests/saucedemo-checkout/cart-review-multiple.spec.ts

3) Title: Cart Review — Empty cart behavior
- Preconditions: Logged in; cart empty
- Steps:
  1. Open cart
- Expected Results:
  - Cart shows empty state (no `.cart_item`)
  - Checkout button disabled or absent
- Priority: Low / Severity: Minor
- Tags: @cart
- File: tests/saucedemo-checkout/cart-empty.spec.ts

### Group: AC2 — Checkout Info Entry

4) Title: Checkout Info — Happy Path (valid inputs)
- Preconditions: Logged in; at least one item in cart; on cart page
- Test Data: FirstName: Alice, LastName: Smith, PostalCode: 94107
- Steps:
  1. Click `Checkout`
  2. Fill `firstName`, `lastName`, `postalCode`
  3. Click `Continue`
- Expected Results:
  - Navigates to Order Overview (summary page)
  - No error messages shown
- Priority: High / Severity: Critical
- Tags: @checkout @smoke
- File: tests/saucedemo-checkout/checkout-happy-path.spec.ts

5) Title: Checkout Info — Required field validation (empty fields)
- Preconditions: Item in cart
- Test Data: firstName: "", lastName: "", postalCode: ""
- Steps:
  1. Click `Checkout`
  2. Leave all fields empty and click `Continue`
- Expected Results:
  - Error message displayed: e.g., "Error: First Name is required"
  - Stays on checkout info page
- Priority: High / Severity: Major
- Tags: @checkout @negative
- File: tests/saucedemo-checkout/checkout-validation-empty.spec.ts

6) Title: Checkout Info — Invalid postal code formats
- Preconditions: Item in cart
- Test Data: postalCode: "abcde" and "!@#"
- Steps:
  1. Click `Checkout`
  2. Fill first/last name valid, postalCode invalid; click `Continue`
- Expected Results:
  - Depending on app: either accepted (no client-side validation) OR displays error; test should assert behavior and log.
- Priority: Medium / Severity: Major
- Tags: @checkout @negative
- File: tests/saucedemo-checkout/checkout-validation-postal.spec.ts

7) Title: Checkout Info — Long input boundary test
- Preconditions: Item in cart
- Test Data: firstName & lastName 100-character strings
- Steps:
  1. Fill checkout form with maximum length strings
  2. Click `Continue`
- Expected Results:
  - Form accepts inputs (no crash) and continues, or app truncates — test asserts observed behavior
- Priority: Low / Severity: Minor
- Tags: @checkout @edge
- File: tests/saucedemo-checkout/checkout-boundary.spec.ts

8) Title: Checkout Info — Cancel returns to cart
- Preconditions: On checkout info page
- Steps:
  1. Click `Cancel`
- Expected Results:
  - Returns to cart page with cart items intact
- Priority: Medium / Severity: Minor
- Tags: @checkout @navigation
- File: tests/saucedemo-checkout/checkout-cancel.spec.ts

### Group: AC3 — Order Overview

9) Title: Order Overview — Verify items, pricing, taxes, totals
- Preconditions: Completed checkout info (happy path)
- Steps:
  1. On Overview page, verify listed items match cart
  2. Verify subtotal, tax calculation, and total presence and format
- Expected Results:
  - Item names/prices match cart
  - Subtotal equals sum of item prices
  - Tax and total displayed and numeric
- Priority: High / Severity: Major
- Tags: @overview @smoke
- File: tests/saucedemo-checkout/overview-summary.spec.ts

10) Title: Order Overview — Edit items (Back to cart) flow
- Preconditions: On Overview page
- Steps:
  1. Click "Back"/"Cancel" (if available) or navigate back to cart
  2. Remove or add items, then restart checkout
- Expected Results:
  - Changes in cart reflected in overview after re-checkout
- Priority: Medium / Severity: Major
- Tags: @overview @regression
- File: tests/saucedemo-checkout/overview-edit-cart.spec.ts

### Group: AC4 — Order Completion

11) Title: Order Completion — Finish order (Happy Path)
- Preconditions: On Order Overview page
- Steps:
  1. Click `Finish`
- Expected Results:
  - Order complete page displayed with `.complete-header` and confirmation text
  - Cart badge resets to 0
- Priority: High / Severity: Critical
- Tags: @checkout @e2e
- File: tests/saucedemo-checkout/finish-order.spec.ts

12) Title: Order Completion — Back navigation from complete page
- Preconditions: On complete page
- Steps:
  1. Click "Back Home" (if provided)
- Expected Results:
  - Returns to inventory page and cart is empty
- Priority: Low / Severity: Minor
- Tags: @checkout @navigation
- File: tests/saucedemo-checkout/complete-back-home.spec.ts

### Group: AC5 — Error Handling

13) Title: Error Handling — Login failure shows correct message
- Preconditions: At login page
- Test Data: username: `locked_out_user` / bad password
- Steps:
  1. Attempt login with invalid creds
- Expected Results:
  - An error message shown in `.error-message-container`
- Priority: High / Severity: Major
- Tags: @error @login
- File: tests/saucedemo-checkout/login-error.spec.ts

14) Title: Error Handling — Checkout page server error handling (simulated)
- Preconditions: Network throttled or server returns 5xx (use mocked response)
- Steps:
  1. Simulate server error on checkout submission
  2. Submit checkout info / finish
- Expected Results:
  - App shows user-friendly error and does not leave user stranded
- Priority: Medium / Severity: Critical
- Tags: @error @resilience
- File: tests/saucedemo-checkout/checkout-server-error.spec.ts

### Group: Navigation & Edge Cases

15) Title: Navigation — Browser back/forward during checkout
- Preconditions: Mid-checkout (on info or overview)
- Steps:
  1. Use browser back and forward buttons
- Expected Results:
  - App state remains consistent; data not lost unexpectedly; user prompted to re-enter if expected
- Priority: Medium / Severity: Major
- Tags: @navigation @edge
- File: tests/saucedemo-checkout/navigation-back-forward.spec.ts

16) Title: Mobile Responsiveness — Checkout flow on mobile viewport
- Preconditions: Use mobile viewport (375x667)
- Steps:
  1. Run full happy path on mobile viewport
- Expected Results:
  - All elements visible and tappable; no broken layouts; checkout completes
- Priority: Medium / Severity: Major
- Tags: @mobile @responsiveness
- File: tests/saucedemo-checkout/checkout-mobile.spec.ts

## Traceability Matrix
- AC1 (Cart Review): scenarios 1,2,3
- AC2 (Checkout Info Entry): scenarios 4,5,6,7,8
- AC3 (Order Overview): scenarios 9,10
- AC4 (Order Completion): scenarios 11,12
- AC5 (Error Handling): scenarios 13,14
- Navigation/Edge Cases: scenarios 15,16 (supporting ACs as needed)

## Recommended Playwright Tags / Suites
- @smoke — critical happy paths (login + checkout happy path)
- @regression — multi-item/cart flows and edits
- @checkout — checkout specific tests
- @cart — cart-specific tests
- @mobile / @responsiveness — viewport tests
- @negative / @error — validation and error handling

## Automation File Naming Recommendations
- tests/saucedemo-checkout/checkout-happy-path.spec.ts  (@smoke @checkout)
- tests/saucedemo-checkout/cart-review-add.spec.ts (@cart)
- tests/saucedemo-checkout/checkout-validation-empty.spec.ts (@negative)
- tests/saucedemo-checkout/overview-summary.spec.ts (@overview)
- tests/saucedemo-checkout/finish-order.spec.ts (@e2e)
- tests/saucedemo-checkout/checkout-mobile.spec.ts (@mobile)

## Exploratory Testing Notes / Selectors to Verify
- Verify cart item selector: `.cart_item`, `.inventory_item_name`
- Verify checkout input IDs/data-test: `[data-test="firstName"]`, `[data-test="lastName"]`, `[data-test="postalCode"]`
- Verify continue/finish actions: `[data-test="continue"]`, `[data-test="finish"]`
- Verify order complete: `.complete-header`, `.complete-text`
- Verify error area: `.error-message-container` (and exact text)
- Verify price calculations: `.summary_subtotal_label`, `.summary_tax_label`, `.summary_total_label`

## Estimated Effort and Risk Notes
- Estimated automation effort: 16–24 hours to implement the above test scripts (depends on test infra and mock capabilities).
- Manual exploratory effort: 4–8 hours for full exploratory runs across browsers and mobile viewports.
- High-risk areas: pricing/tax calculation assertions (ensure stable test data); server-side error handling and flaky network cases; selector fragility if UI changes.
- Recommendations: use test accounts and reset cart between tests; use stable `data-test` attributes where available; mock network errors for resilience tests.

## Screenshots / Evidence placeholders
- specs/screenshots/cart-review-add.png
- specs/screenshots/checkout-info-empty-error.png
- specs/screenshots/overview-summary.png
- specs/screenshots/order-complete.png

---

## Quick-run checklist for automation authors
- Use fixtures to login and add items programmatically to reduce UI flakiness
- Run critical `@smoke` suite on each PR
- Use Playwright test retries for known intermittent tests and mark flaky appropriately




## Test Scenarios

### 1. SauceDemo Checkout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Checkout happy path

**File:** `tests/saucedemo-checkout/checkout-happy-path.spec.ts`

**Steps:**
  1. Login with standard_user / secret_sauce, add one item to cart, open cart, click Checkout, fill valid checkout info, Continue, Finish
    - expect: Inventory page loads
    - expect: Cart shows 1 item
    - expect: Checkout Info page accepts input and navigates to Overview
    - expect: Finish navigates to Order Complete page with confirmation text

#### 1.2. Checkout validation - empty fields

**File:** `tests/saucedemo-checkout/checkout-validation-empty.spec.ts`

**Steps:**
  1. Login, add item, open Checkout, leave fields empty, click Continue
    - expect: Error message shown for missing first name (and/or other required fields)
    - expect: Remains on Checkout Info page

#### 1.3. Mobile responsiveness checkout flow

**File:** `tests/saucedemo-checkout/checkout-mobile.spec.ts`

**Steps:**
  1. Set viewport to mobile, run full happy path
    - expect: Elements are visible and tappable
    - expect: Checkout completes successfully
