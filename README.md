# Playwright QA Automation Portfolio

End-to-end UI and REST API test automation built with **Playwright** and **TypeScript**, running in **GitHub Actions** CI.

## What's Covered

### UI Automation ([Sauce Demo](https://www.saucedemo.com/))
- **Page Object Model (POM):** Reusable page classes (`LoginPage`, `InventoryPage`, `CheckoutPage`) separating locators and actions from test logic.
- **Custom Fixtures and Auth State:** Playwright fixtures and authenticated sessionstate (`storageState`) to keep tests isolated and fast.

### REST API Automation ([Restful-Booker](https://restful-booker.herokuapp.com/apidoc/index.html) & [JSONPlaceholder](https://jsonplaceholder.typicode.com))
- **Full CRUD Lifecycle:** Typed tests covering `POST`, `GET`, `PUT`, `PATCH`, and `DELETE` across Restful-Booker and JSONPlaceholder endpoints.
- **Auth and Query Filtering:** Token-based cookie authentication and query parameter filtering.
- **Negative Testing and Cleanup:** Assertions for unauthenticated deletes (`403`) and missing IDs (`404`), plus `try...finally` teardown to clean up test records.

### Network Interception and Resilience
- **API Mocking:** Uses `page.route()` to fake `500` errors and empty responses on `reqres.in` to verify clean handling with no page errors.
- **UI Asset Resilience:** Uses `route.abort()` to block images on Sauce Demo to verify login procedure still works via `LoginPage`.

## Repo Structure

```text
.
├── .github/workflows/   # GitHub Actions CI workflow
├── fixtures/            # Custom Playwright fixtures
├── pages/               # Page Object Model classes
├── tests/
│   ├── api/             # Restful-Booker, JSONPlaceholder & reqres.in
│   └── ui/              # SauceDemo UI tests
├── types/               # TypeScript interfaces for API payloads & responses
└── playwright.config.ts # Playwright configuration and projects
```

## Install dependencies and browsers + run the tests
```bash
npm install && npx playwright install && npx playwright test
```
## Future Exploration
- **UI + API Integration:** Set up test data through the API before UI tests run, and use `page.waitForResponse()` or `page.route()` to check network payloads and simulate slow responses.
- **Data-Driven Tests:** Run the same test cases across multiple inputs using loops or external JSON/CSV files.
- **Visual & Accessibility Testing:** Try out `toHaveScreenshot()` for visual checks and `@axe-core/playwright` for accessibility.
- **CI & Debugging:** Dig further into Playwright Trace Viewer, retries, sharding/parallel runs, and `.env` configs for CI.
