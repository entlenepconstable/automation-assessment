const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/loginPage.js');
const { PimPage } = require('../Pages/pimPage.js');
const { JobPage } = require('../Pages/jobPage.js');
const { ExcelReader } = require('../utils/excelReader.js');

test.describe('Job details Basic Tests', () => {
  let loginPage;
  let pimPage;
  let jobPage;

  test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  pimPage = new PimPage(page);
  jobPage = new JobPage(page);

  console.log('Logging in with environment credentials...');
  console.log('ORANGE_USERNAME from env:', process.env.ORANGE_USERNAME);
  console.log('ORANGE_PASSWORD from env:', process.env.ORANGE_PASSWORD);

  await loginPage.navigate();
  await loginPage.login(process.env.ORANGE_USERNAME, process.env.ORANGE_PASSWORD);
  await loginPage.assertDashboardVisible();
});

  test('Add Personal details and Job details', async ({ page }) => {
    test.setTimeout(45000);

    console.log('=== Enter Personal Details ===');

    const employeeData = ExcelReader.getEmployeeData('1');

    // Create employee
    await pimPage.navigateToPIM();
    await pimPage.clickAddEmployee();
    const generatedData = await pimPage.fillBasicEmployeeInfo(employeeData);
    await pimPage.saveEmployee();
    await pimPage.verifySuccessMessage();

    // Fill personal/employment details
    await pimPage.fillEmploymentDetails(employeeData);
    await pimPage.savePersonalDetails();

    // Attach document
    const result = await pimPage.attachDocument();
    expect(result).toBe(true);
    await pimPage.verifySuccessToastMessage();

    console.log('=== Enter Job Details ===');

    // Navigate to Job tab and fill job details
    await jobPage.navigateToJobTab();
    await jobPage.fillJobDetails(employeeData);
    const jobSaved = await jobPage.saveJobDetails();
    expect(jobSaved).toBe(true);

    // Navigate to Employee List and verify
    await jobPage.navigateToEmployeeList();
    await jobPage.searchEmployeeFromExcel('1');

    // Verify employee appears in search results
    const verificationResult = await jobPage.verifyEmployeeInResults(employeeData);
    expect(verificationResult.nameMatches).toBe(true);
    expect(verificationResult.jobTitleMatches).toBe(true);

    console.log('=== TEST COMPLETED ===');
  });

  // //negative test
  // test('Negative test - Job details without job title', async ({ page }) => {
  //   test.setTimeout(45000);
  //   const employeeData = ExcelReader.getEmployeeData('negative');
  
  //   await pimPage.navigateToPIM();
  //   await pimPage.clickAddEmployee();
  //   const generatedData = await pimPage.fillBasicEmployeeInfo(employeeData);
  //   await pimPage.saveEmployee();
  //   await pimPage.verifySuccessMessage();
  
  //   await pimPage.fillEmploymentDetails(employeeData);
  //   await pimPage.savePersonalDetails();
  
  //   // Navigate to Job tab with missing job title
  //   await jobPage.navigateToJobTab();
  //   const incompleteJobData = { ...employeeData, jobTitle: '' };
  //   await jobPage.fillJobDetails(incompleteJobData);
  //   const jobSaved = await jobPage.saveJobDetails();
  
  //   const hasError = await jobPage.checkForValidationErrors();
  //   expect(hasError || !jobSaved).toBe(true);
  // });
});
