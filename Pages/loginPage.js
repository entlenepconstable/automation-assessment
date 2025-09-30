import { expect } from '@playwright/test';
import { loginRepo } from '../ObjectRepo/loginRepo.js';


export class LoginPage {
  constructor(page) {
    this.page = page;
    
    this.usernameInput = page.locator(loginRepo. getUsernameInput);
    this.passwordInput = page.locator(loginRepo.getPasswordInput);
    this.loginButton = page.locator(loginRepo.getloginButton);
    this.dashboardHeader = page.locator(loginRepo.getDashboardHeader);

    this.errorMessage = page.locator('.oxd-alert.oxd-alert--error .oxd-alert-content-text');
    this.fieldErrorMessage = page.locator('.oxd-input-field-error-message');
  }

  async navigate() {
    console.log('Navigating to login page...');
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
    console.log('Navigation completed');
  }

  //Enter credentials
   async login(username, password) {
  console.log('Filling username:', username);
  await this.usernameInput.fill(username);
  
  console.log('Filling password');
  await this.passwordInput.fill(password);
  
  console.log('Clicking login button');
  await this.loginButton.click();
  
  await this.page.waitForLoadState('networkidle');
}


async loginWithoutUsername(password) {
  console.log('Skipping username field');
  
  console.log('Filling password');
  await this.passwordInput.fill(password);
  
  console.log('Clicking login button');
  await this.loginButton.click();
  
  await this.page.waitForLoadState('networkidle');
}

  //Check if Dash board is visible
  async assertDashboardVisible() {
    console.log('Checking for dashboard header');
    await expect(this.dashboardHeader).toBeVisible({ timeout: 10000 });
    console.log('Dashboard is visible!');
  }


  //Inalid credentials alert
  async assertErrorMessageVisible(expectedMessage = 'Invalid credentials') {
  console.log('Checking for error message');
  await expect(this.errorMessage).toBeVisible({ timeout: 5000 });
  await expect(this.errorMessage).toHaveText(expectedMessage);
  console.log('Error message is visible:', expectedMessage);
}

//Field required
async assertFieldErrorMessageContains(text = 'Required') {
  console.log(`Checking if field error message contains: "${text}"`);
  await expect(this.fieldErrorMessage).toBeVisible({ timeout: 5000 });
  await expect(this.fieldErrorMessage).toContainText(text);
  console.log(`Field error message contains: "${text}"`);
}


  //Check if login failed (error message is visible)
  async isLoginFailed() {
    try {
      await this.assertErrorMessageVisible();
      return true;
    } catch {
      return false;
    }
  }

  //Get error message text
  async getErrorMessageText() {
    return await this.errorMessage.textContent();
  }


}
