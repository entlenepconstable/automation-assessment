import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/loginPage.js';

test.describe('Login Tests', () => {
  test('Positive Login - Valid Credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    console.log('Starting positive login test');
    console.log('ORANGE_USERNAME from env:', process.env.ORANGE_USERNAME);
    console.log('ORANGE_PASSWORD from env:', process.env.ORANGE_PASSWORD);
    console.log('ORANGE_BASE_URL from env:', process.env.ORANGE_BASE_URL);

    await loginPage.navigate();
    await loginPage.login(process.env.ORANGE_USERNAME, process.env.ORANGE_PASSWORD);
    await loginPage.assertDashboardVisible();
  });

  test('Negative Login - Missing Username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    console.log('Starting negative login test - no username');

    await loginPage.navigate();
    await loginPage.loginWithoutUsername(process.env.ORANGE_PASSWORD);

    // Check for validation error
    await loginPage.assertFieldErrorMessageContains('Required');
  });

  //negative case: wrong password
  test('Negative Login - Wrong Password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    console.log('Starting negative login test - wrong password');

    await loginPage.navigate();
    await loginPage.login(process.env.ORANGE_USERNAME, 'WrongPassword123');

    await loginPage.assertErrorMessageVisible('Invalid credentials');
  });

});
