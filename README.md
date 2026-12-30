# Playwright UI + API + BDD Automation Framework

Portfolio-quality TypeScript automation framework for Automation Exercise using Playwright Test, playwright-bdd, Page Object Model, APIRequestContext, fixtures, dotenv, HTML reporting, and GitHub Actions.

## Location

`C:\Users\rambh\OneDrive\Desktop\Playwright_testing\Full_Framework_Dec2026\UI_API_VSCode`

## Stack

- Playwright Test and TypeScript
- playwright-bdd/Gherkin
- Chromium, Firefox, and WebKit
- APIRequestContext for API tests
- dotenv environment configuration
- Playwright HTML reporter
- ESLint and Prettier
- GitHub Actions

## Setup on Windows

```powershell
Set-Location "C:\Users\rambh\OneDrive\Desktop\Playwright_testing\Full_Framework_Dec2026\UI_API_VSCode"
npm install
npx playwright install
Copy-Item .env.example .env
```

Supply credentials only through local `.env` or GitHub Secrets. Do not commit `.env` or `playwright/.auth/*.json`.

```dotenv
TEST_USER_EMAIL=
TEST_USER_PASSWORD=
TEST_USER_NAME=
```

## Commands

```powershell
npm run bdd:generate
npm run typecheck
npm run lint
npm test
npm run test:ui
npm run test:api
npm run test:smoke
npm run test:regression
npm run test:headed
npm run test:debug
npm run test:chromium
npm run report
```

## Architecture

- `features/ui` and `features/api`: Gherkin behavior specifications
- `.features-gen`: generated Playwright specifications (generated; do not edit)
- `src/pages`: reusable Page Objects
- `src/api`: reusable API clients
- `src/steps`: UI, API, common, and integration step definitions
- `src/fixtures`: shared Playwright fixtures
- `src/utils`: environment, data, and logging helpers
- `src/auth`: supplied-account authentication setup
- `test-data`: reusable JSON test data
- `reports/html`: HTML report
- `test-results`: traces, videos, screenshots, and raw artifacts

## Credentials and temporary accounts

Public UI/API scenarios run without credentials. Supplied account scenarios skip when `TEST_USER_EMAIL` or `TEST_USER_PASSWORD` is empty. Integration tests generate isolated `@example.com` accounts and delete them through the API when cleanup is reached. The existing-email scenario creates and deletes its own temporary account, so it does not depend on supplied credentials.

Never log passwords or commit authentication storage state.

## Reporting and debugging

- HTML report: `reports/html/index.html`
- Failure screenshots/videos/traces: `test-results/`
- Debug: `npm run test:debug`
- Inspector: `PWDEBUG=1 npm run test:chromium`

## GitHub Actions

Configure repository secrets `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`, and `TEST_USER_NAME`. The workflow installs dependencies and browsers, generates BDD specs, typechecks, lints, runs tests, and uploads reports and artifacts.

## Adding coverage

Add a Gherkin `.feature` file, implement reusable step definitions, and expose new Page Objects or API clients through `src/fixtures/customFixtures.ts`. Run `npm run bdd:generate` before Playwright tests. Avoid hardcoded credentials and arbitrary sleeps.
