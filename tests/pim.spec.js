const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/loginPage.js');
const { PimPage } = require('../Pages/pimPage.js');
const { ExcelReader } = require('../utils/excelReader.js');

test.describe('PIM Basic Tests', () => {
  let loginPage;
  let pimPage;

 test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  pimPage = new PimPage(page);

  console.log('Logging in with environment credentials...');
  console.log('ORANGE_USERNAME from env:', process.env.ORANGE_USERNAME);
  console.log('ORANGE_PASSWORD from env:', process.env.ORANGE_PASSWORD);

  await loginPage.navigate();
  await loginPage.login(process.env.ORANGE_USERNAME, process.env.ORANGE_PASSWORD);
  await loginPage.assertDashboardVisible();
});

  test('Navigate to PIM page', async ({ page }) => {
    console.log('== Navigate to PIM ==');
    await pimPage.navigateToPIM();
    await pimPage.verifyPIMPageLoaded();
    console.log('NAVIGATION TEST COMPLETED');
  });

  test('Add basic employee with auto-generated data', async ({ page }) => {
    console.log('Add Basic Employee infomation');
    
    // Get test data from Excel (with fallback)
    const employeeData = ExcelReader.getEmployeeData('1');
    console.log('Employee data:', employeeData);

    await pimPage.navigateToPIM();
    await pimPage.clickAddEmployee();
    
    // Use auto-generated data
    const generatedData = await pimPage.fillBasicEmployeeInfo(employeeData);
    await pimPage.saveEmployee();
    
    const success = await pimPage.verifySuccessMessage();
    expect(success).toBe(true);
    
    console.log(`Employee "${generatedData.firstName} ${generatedData.lastName}" added successfully`);
    console.log('ADD EMPLOYEE COMPLETED');
  });

 test('Negative test - missing required fields', async ({ page }) => {
  console.log('NEGATIVE TEST: Missing Required Fields');

  const pimPage = new PimPage(page);

  await pimPage.navigateToPIM();
  await pimPage.clickAddEmployee();

  // Skip first name to trigger validation
  await pimPage.fillBasicEmployeeInfoNegative({
    lastName: 'TestLastName'
  });

  await pimPage.saveEmployee();

  // Check validation error
  const errorDisplayed = await pimPage.verifyValidationError();
  expect(errorDisplayed).toBe(true);

  console.log('NEGATIVE TEST COMPLETED');
});
});