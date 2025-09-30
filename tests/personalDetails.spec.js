const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/loginPage.js');
const { PimPage } = require('../Pages/pimPage.js');
const { ExcelReader } = require('../utils/excelReader.js');


test.describe('Personal details Basic Tests', () => {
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
    console.log('Navigate to PIM');
    await pimPage.navigateToPIM();
    await pimPage.verifyPIMPageLoaded();
    console.log('=== NAVIGATION TEST COMPLETED ===');
  });

  test('Add basic employee and personal details', async ({ page }) => {
    console.log('===Enter Personal Details===');
    
    // Get test data from Excel
    const employeeData = ExcelReader.getEmployeeData('1');
    console.log('Employee data:', employeeData);

    await pimPage.navigateToPIM();
    await pimPage.clickAddEmployee();
    
    // Use auto-generated data for basic info
    const generatedData = await pimPage.fillBasicEmployeeInfo(employeeData);
    await pimPage.saveEmployee();
    
    const success = await pimPage.verifySuccessMessage();
    expect(success).toBe(true);
    
    console.log(`Employee "${generatedData.firstName} ${generatedData.lastName}" added successfully`);

    await pimPage.fillEmploymentDetails(employeeData);
    await pimPage.savePersonalDetails(); // Use the specific personal details save method

    const successToast = await pimPage.verifySuccessToastMessage();
    expect(successToast).toBe(true);

    console.log('=== PERSONAL DETAILS WITH DATE OF BIRTH TEST COMPLETED ===');
  });

  test('Add Personal details and attachment', async ({ page }) => {
  test.setTimeout(45000);
  
  console.log('===Enter Personal Details===');
  
  const employeeData = ExcelReader.getEmployeeData('1');
  
  // Quick sequential execution without extra waits
  await pimPage.navigateToPIM();
  await pimPage.clickAddEmployee();
  const generatedData = await pimPage.fillBasicEmployeeInfo(employeeData);
  await pimPage.saveEmployee();
  await pimPage.verifySuccessMessage();
  
  await pimPage.fillEmploymentDetails(employeeData);
  await pimPage.savePersonalDetails();
  
  const result = await pimPage.attachDocument();
  expect(result).toBe(true);
  
  await pimPage.verifySuccessToastMessage();
  
  console.log('=== TEST COMPLETED ===');
  
  // Force test completion
  return;
});

});