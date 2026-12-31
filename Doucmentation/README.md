# Playwright TypeScript Test Framework

This project uses Playwright Test with TypeScript for UI and API tests.

## Setup

```powershell
npm install
npx playwright install chromium
```

Set `app.url` in `config/config.json` and configure the values in `testdata/`
before running tests that depend on the application or external APIs.
For authenticated GitHub API tests, set the `GITHUB_TOKEN` environment variable;
do not store the token in the config or test data files.

## Commands

```powershell
npm test
npm run test:ui
npm run test:headed
npm run typecheck
```

The current dependency set covers the non-empty TypeScript files. Add separate
libraries when the AI, database, load, Excel, or PDF modules are implemented.

## OOP and video preparation

- [Detailed OOP guide](./OOP_CONCEPTS_DETAILED.md)
- [Short OOP/video guide](./OOP_VIDEO_QUICK_GUIDE.md)

## Test helper specs

- [Detailed spec guide](./TEST_HELPER_SPECS_DETAILED.md)
- [Short video guide](./TEST_HELPER_SPECS_VIDEO_GUIDE.md)
