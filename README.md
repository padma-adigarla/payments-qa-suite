# Payments QA Suite

Automated tests for an online checkout and payment flow, built as a hands-on
QA automation portfolio project.

## What is covered today

**Web (Playwright + TypeScript)** against the public practice shop
[saucedemo.com](https://www.saucedemo.com):

- Login: standard user reaches the Products page
- Negative login cases: wrong password, locked-out user, empty username,
  empty password (each checks the error message shown)

## Roadmap

- [ ] Add to cart and checkout tests (totals, tax, validation)
- [ ] Page Object Model and reusable fixtures
- [ ] Java API layer (REST-Assured + TestNG): pay, refund, duplicate request
- [ ] Payment scenarios against a gateway test mode (declined card, 3-D Secure)
- [ ] CI with GitHub Actions and an Allure report
- [ ] Android tests with Appium (optional)

## Tech

- Playwright, TypeScript, dotenv
- Planned: Java, Gradle, TestNG, REST-Assured, Allure, GitHub Actions

## How to run

Requires Node.js 18+.

```bash
cd web
npm install
npx playwright install chromium
cp .env.example .env     # then fill in the values below
npx playwright test
npx playwright show-report
```

Values for `.env` (these are the public demo logins shown on saucedemo.com):

```
BASE_URL=https://www.saucedemo.com
SAUCE_USER=standard_user
SAUCE_PASSWORD=secret_sauce
LOCKED_USER=locked_out_user
```

## Project structure

```
payments-qa-suite/
├── web/        Playwright + TypeScript tests
│   ├── tests/  test files (*.spec.ts)
│   └── playwright.config.ts
├── api/        Java API tests (planned)
└── mobile/     Android tests (planned)
```

## Design decisions

- **No secrets in code.** URLs and credentials come from `.env`, which is
  git-ignored. `.env.example` documents the settings.
- **Stable locators.** Elements are found with `data-test` attributes via
  `getByTestId`, not CSS classes or XPath.
- **Independent tests.** Each test gets a fresh browser page, and shared setup
  lives in `beforeEach`.
- **Debuggable failures.** Screenshots and traces are kept on failure.
