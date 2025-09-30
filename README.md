This repository contains automated end-to-end tests for the OrangeHRM application using Playwright.
The test suite covers critical modules og OrangeHRM, including:
-Login- verifies successful login and negative scenarios 
-PIM - Adds employess personal details and negative scenarios
-Job - E2E function eith all features
-Personal details verifies the personal information
***Command lines to run test***
Run all tests ~ npx playwright test
Run specific login ~ npx playwright test tests/login.spec.js
Run specific pim ~ npx playwright test tests/pim.spec.js
Run specific job ~npx playwright test tests/job.spec.js
Run UI ~ npx playwright test --ui
Generate report ~ npx playwright show-report


