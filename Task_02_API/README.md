# API Automation - ReqRes
Source: https://reqres.in/

Automated API tests for the ReqRes service.
The suite validates data integrity, response schemas, and performance criteria for key API endpoints.

API Environment
Where: https://reqres.in/
Verification: Ensure you have internet access to reach the base URL.
Command: n/a (Managed via test framework)

# Code
1. Test Logic: 
GET: cypress/e2e/api_test.cy.js
POST: cypress/e2e/api_test_post.cy.js
2. External Data: cypress/fixtures/user.json

# How to run:
1. Open New Terminal: In Visual Studio Code, go to Terminal > New Terminal.
2. Execute Commands:

Run all tests: `npx cypress run`
Run specific scenario (GET): `npx cypress run --spec cypress/e2e/api_test.cy.js`
Run specific scenario (POST): `npx cypress run --spec cypress/e2e/api_test_post.cy.js`

Screenshots from test results can find here:
Moxymind_Tasks > Task_02_API > test-results2

`npx cypress run`
test_passed2

`npx cypress run --spec cypress/e2e/api_test.cy.js`
GET_method

`npx cypress run --spec cypress/e2e/api_test_post.cy.js`
POST_method