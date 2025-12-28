# Sweet Shop Playwright Tests

This repository contains Playwright end‑to‑end tests for the Sweet Shop demo web application located at https://sweetshop.netlify.app.  The tests are based on manually written test cases for the SE302 homework assignment.

## Project structure

```
playwright-tests/
├── package.json           # Node package definition with Playwright as a dev dependency
├── playwright.config.js   # Global Playwright configuration (base URL and browsers)
├── pages/                 # Page object classes for different pages
│   ├── home.page.js       # Home page actions
│   ├── login.page.js      # Login page actions
│   └── sweets.page.js     # Sweets page actions
├── tests/
│   └── sweetshop.spec.js  # Spec file implementing selected test cases
└── README.md              # This file
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

   The project uses [`@playwright/test`](https://www.npmjs.com/package/@playwright/test) as its only development dependency.

2. Execute the tests:

   ```bash
   npx playwright test
   ```

   Tests run on Chromium, Firefox and WebKit browsers by default.  Results and traces will be saved in the `test-results` directory.

## Implemented test cases

The following manually written test cases are automated in `tests/sweetshop.spec.js`:

- **TC01** – Navigate to sweets page using *Browse Sweets* button
- **TC03** – Add a single product to the basket
- **TC05** – Attempt to log in with empty fields (negative test)
- **TC07** – Validate email format in login form (boundary test)
- **TC08** – Password field is masked (security test)

Each test uses page objects to encapsulate page‑specific actions and locators.  Feel free to add more page classes and tests for additional scenarios (e.g., basket checkout forms, social links).  See the test cases document for more ideas.
