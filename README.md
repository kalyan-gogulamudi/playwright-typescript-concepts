# Playwright TypeScript Concepts

A Playwright and TypeScript learning project demonstrating browser automation, locators, assertions, data-driven testing, reports, and common Playwright testing patterns.

## Owner

Gogulamudi Kalyan Kumar

## Prerequisites

- Node.js LTS
- npm
- Git

## Setup

```powershell
git clone https://github.com/kalyan-gogulamudi/playwright-typescript-concepts.git
cd playwright-typescript-concepts
npm install
npx playwright install
```

For Chromium plus the required system dependencies on Linux:

```bash
npx playwright install --with-deps chromium
```

## Run Tests

Run all Playwright tests:

```powershell
npx playwright test
```

Alternatively, use the npm test script:

```powershell
npm test
```

Run a specific test file:

```powershell
npx playwright test tests/csslocators.spec.ts
```

Run all tests with the Chromium project:

```powershell
npx playwright test --project=chromium
```

Run tests in headed mode:

```powershell
npx playwright test --headed
```

Run tests with the Playwright debugger:

```powershell
npx playwright test --debug
```

Run tests by tag:

```powershell
npx playwright test --grep "@sanity"
npx playwright test --grep "@sanity|@regression"
```

Run the CSS locator example script:

```powershell
npm run test:css
```

## Reports

The Playwright HTML report is configured to use `html-report/` and open after the test run.

```powershell
npx playwright show-report html-report
```

Screenshots, videos, and traces are retained on failure. Playwright output is stored in `test-results/`.

## Project Structure

```text
.github/workflows/       GitHub Actions workflow
tests/                   Playwright test specifications
testdata/                CSV, JSON, and XLSX test data
playwright.config.ts     Playwright projects and reporter configuration
my-custom-reporter.ts    Custom test reporter
package.json             npm scripts and dependencies
```

## Covered Topics

- CSS and XPath locators
- Assertions and auto-waiting
- Dropdowns and date pickers
- Tables, pagination, and dynamic elements
- Frames and browser dialogs
- Tabs and popups
- Authentication popups
- Screenshots and tracing
- Parallel testing and retries
- Test hooks and grouping
- Test tagging
- JSON, CSV, and XLSX data
- Hard and soft assertions
- HTML and custom reporters

## Configuration

The test configuration is in `playwright.config.ts`.

- Test directory: `./tests`
- Default browser project: Chromium
- Workers: `1`
- Screenshots: retained on failure
- Videos: retained on failure
- Traces: retained on failure
- HTML report folder: `html-report`
- Custom reporter: `my-custom-reporter.ts`

## GitHub Actions

The workflow in `.github/workflows/playwright.yml` installs dependencies and Chromium, runs the test suite on pushes and pull requests to `main` or `master`, and uploads the Playwright report artifact.
