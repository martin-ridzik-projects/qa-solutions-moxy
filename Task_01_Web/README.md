# Frontend Test Automation - SauceDemo
Source: https://www.saucedemo.com/

Automated E2E tests for the SauceDemo e-commerce platform.
The suite validates core "Happy Path" functionality including login, product navigation, cart management, and order checkout.

# Test Scenarios

TC_01 Login
Primary gateway to the application. If login fails, users cannot access accounts or buy anything, causing immediate business loss.

TC_02 Product Detail
Product pages drive conversions. Customers must see accurate details and prices before purchasing.

TC_03 Buying Item 
The shopping cart is the core of e-commerce revenue. We must ensure items are successfully stored and calculated.

TC_04 Item Checkout 
The final money-making step. Form submission and order finalization must be flawless to close the transaction.

# Code
1. Test Logic: cypress/e2e/saucedemo.cy.js

# How to run:
1. Open New Terminal in VS Code.
2. Execute Commands:

Run tests (headless): `npx cypress run`
Run tests (interactive UI): `npx cypress open`

Screenshots from test results can find here:
Moxymind_Tasks > Task_01_Web > test-results

`npx cypress run`
test_passed1

`npx cypress open`
TC_01_PASSED
TC_02_PASSED
TC_03_PASSED
TC_04_PASSED