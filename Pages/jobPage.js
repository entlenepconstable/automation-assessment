const { expect } = require('@playwright/test');
const { jobRepo } = require('../ObjectRepo/jobRepo.js');
const { DataGenerator } = require('../utils/dataGenerator.js');
const { ExcelReader } = require('../utils/excelReader');


class JobPage {
  constructor(page) {
    this.page = page;

    // Initialize locators
    this.jobTab = page.locator(jobRepo.jobTab).first();
    this.joinedDate = page.locator(jobRepo.joinedDate);
    this.jobTitle = page.locator(jobRepo.jobTitle);
    this.jobTitleOptions = page.locator(jobRepo.jobTitleOptions);
    this.jobCategory = page.locator(jobRepo.jobCategory);
    this.jobCategoryOptions = page.locator(jobRepo.jobCategoryOptions);
    this.subUnit = page.locator(jobRepo.subUnit);
    this.subUnitOptions = page.locator(jobRepo.subUnitOptions);
    this.location = page.locator(jobRepo.location);
    this.locationOptions = page.locator(jobRepo.locationOptions);
    this.employmentStatus = page.locator(jobRepo.employmentStatus);
    this.employmentStatusOptions = page.locator(jobRepo.employmentStatusOptions);

    this.saveButton = page.locator(jobRepo.saveButton);
    this.successMessage = page.locator(jobRepo.successToast);

    this.employeeList = page.locator(jobRepo.employeeList);

    this.employeeNameSearch = page.locator('.oxd-input-group:has-text("Employee Name") input[placeholder="Type for hints..."]');
    this.employeeIdSearch = page.locator('.oxd-input-group:has-text("Employee Id") input');
    this.searchButton = page.locator('button:has-text("Search")');

    this.searchResults = page.locator(jobRepo.searchResults);
    this.employeeNameInTable = page.locator(jobRepo.employeeNameInTable);
    this.jobTitleInTable = page.locator(jobRepo.jobTitleInTable);
    this.locationInTable = page.locator(jobRepo.locationInTable);

    
  }

  
  async navigateToJobTab() {
    console.log('Navigating to Job tab...');
    await this.jobTab.click();

    // Ensure Joined Date field becomes visible
    await expect(this.joinedDate).toBeVisible({ timeout: 15000 });
    console.log('Job tab opened successfully');
  }

  // // dropdown selection
  // async selectFromDropdown(dropdownLocator, optionText) {
  //   await dropdownLocator.waitFor({ state: 'visible', timeout: 10000 });
  //   await dropdownLocator.click();

  //   const option = this.page.locator(`div[role="option"]:has-text("${optionText}")`).first();
  //   await option.waitFor({ state: 'visible', timeout: 10000 });
  //   await option.click();

  //   console.log(`Selected from dropdown: ${optionText}`);
  // }
  // dropdown selection
async selectFromDropdown(dropdownLocator, optionText) {
  await dropdownLocator.waitFor({ state: 'visible', timeout: 10000 });
  await dropdownLocator.click();

  // Give the dropdown menu a short moment to render
  await this.page.waitForTimeout(300);

  const option = this.page.locator(`div[role="option"]:has-text("${optionText}")`).first();
  await option.waitFor({ state: 'visible', timeout: 10000 });
  await option.click();

  console.log(`Selected from dropdown: ${optionText}`);
}



  async fillJobDetails(employeeData) {
   console.log('Filling job details...');

    const jobData = DataGenerator.generateJobDetailsData(employeeData);
    console.log('Generated job data:', jobData);

    // Joined Date
    if (jobData.joinedDate) {
      await this.joinedDate.waitFor({ state: 'visible', timeout: 10000 });
      await this.joinedDate.fill(jobData.joinedDate);
      console.log(`Filled joined date: ${jobData.joinedDate}`);
    }
   

    // Job Title
    if (jobData.jobTitle) {
      await this.selectFromDropdown(this.jobTitle, jobData.jobTitle);
    }


    // Job Category
    // if (jobData.jobCategory) {
    //   await this.selectFromDropdown(this.jobCategory, jobData.jobCategory);
    // }

    // Sub Unit
    if (jobData.subUnit) {
      await this.selectFromDropdown(this.subUnit, jobData.subUnit);
    }

    // Location
    if (jobData.location) {
      await this.selectFromDropdown(this.location, jobData.location);
    }

    // Employment Status
    if (jobData.employmentStatus) {
      await this.selectFromDropdown(this.employmentStatus, jobData.employmentStatus);
    }

    return jobData;
  }

  async saveJobDetails() {
    console.log('Saving job details...');
    await this.saveButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.saveButton.click();

    await expect(this.successMessage).toBeVisible({ timeout: 10000 });
    console.log('Job details saved successfully');
    return true;
  }

  async navigateToEmployeeList() {
    console.log('Navigating to Employee List...');
    await this.employeeList.waitFor({ state: 'visible', timeout: 10000 });
    await this.employeeList.click();
    console.log('Employee List page loaded');
  }

 async searchEmployeeFromExcel(testCaseName) {
    const employeeData = ExcelReader.getEmployeeData(testCaseName);
    const employeeId = employeeData.EmployeeID?.toString() || '';
    const firstName = employeeData.FirstName || '';

    console.log(`Searching for employee from Excel: ${firstName || employeeId}`);

    if (firstName) {
      await this.employeeNameSearch.fill(firstName);
    }

    if (employeeId) {
      await this.employeeIdSearch.fill('');
      await this.employeeIdSearch.fill(employeeId);
    }

    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }


  async verifyEmployeeInResults(expectedData) {
    console.log('Verifying employee in search results...');

    await expect(this.searchResults.first()).toBeVisible({ timeout: 15000 });

    const name = await this.employeeNameInTable.textContent();
    const title = await this.jobTitleInTable.textContent();
    const location = await this.locationInTable.textContent();

    console.log(`Result - Name: ${name}, Title: ${title}, Location: ${location}`);

    return {
      nameMatches: name.includes(expectedData.FirstName),
      jobTitleMatches: title.includes(expectedData.jobTitle),
      locationMatches: location.includes(expectedData.location),
    };
  }
}

module.exports = { JobPage };

