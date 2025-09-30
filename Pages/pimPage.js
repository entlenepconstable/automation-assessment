const { expect } = require('@playwright/test');
const { pimRepo } = require('../ObjectRepo/pimRepo.js');
const { DataGenerator } = require('../utils/dataGenerator.js');
const { ExcelReader } = require('../utils/excelReader');
const path = require('path');

class PimPage {
  constructor(page) {
    this.page = page;
    
    // Initialize locators
    this.pimMenu = page.locator(pimRepo.pimMenu).first();
    this.pimHeader = page.locator(pimRepo.pimHeader).first();
    this.addEmployeeButton = page.locator(pimRepo.addEmployeeButton).first();
    this.firstNameInput = page.locator(pimRepo.firstNameInput);
    this.middleNameInput = page.locator(pimRepo.middleNameInput);
    this.employeeIdInput = page.locator(pimRepo.employeeIdInput)
    this.lastNameInput = page.locator(pimRepo.lastNameInput);
    this.saveButton = page.locator(pimRepo.saveButton).first();
    this.successMessage = page.locator(pimRepo.successMessage);
    this.validationError = page.locator(pimRepo.validationError);
    this.saveAttachmentButton = page.locator(pimRepo.saveAttachmentButton);
    
    this.nationalityDropdown = page.locator(pimRepo.nationalityDropdown).first();
    this.maritalStatusDropdown = page.locator(pimRepo.nationalityDropdown).nth(1); 
    
    this.dateOfBirthInput = page.locator(pimRepo.dateOfBirthInput);
    this.licenseExpiryDateInput = page.locator(pimRepo.licenseExpiryDateInput);
    
    this.genderRadioMale = page.locator(pimRepo.genderRadioMale);
    this.genderRadioFemale = page.locator(pimRepo.genderRadioFemale);
    this.successToast = page.locator(pimRepo.successToast);
    this.personalDetailsHeader = page.locator(pimRepo.personalDetailsHeader);
    this.personalDetailsForm = page.locator(pimRepo.personalDetailsForm);
    this.personalDetailsSaveButton = page.locator(pimRepo.personalDetailsSaveButton);
  }

  async navigateToPIM() {
    try {
      console.log('Clicking on PIM menu...');
      await this.pimMenu.click();
      await this.page.waitForLoadState('networkidle');
      await expect(this.pimHeader).toBeVisible({ timeout: 10000 });
      console.log('Successfully navigated to PIM page');
    } catch (error) {
      console.error('Failed to navigate to PIM:', error.message);
      throw error;
    }
  }

  async verifyPIMPageLoaded() {
    try {
      console.log('Verifying PIM page is loaded...');
      await expect(this.pimHeader).toBeVisible({ timeout: 10000 });
      await expect(this.addEmployeeButton).toBeVisible();
      console.log('PIM page verified successfully');
      return true;
    } catch (error) {
      console.error('PIM page verification failed:', error.message);
      return false;
    }
  }

  async clickAddEmployee() {
    try {
      console.log('Clicking Add Employee button...');
      await this.addEmployeeButton.click();
      await this.page.waitForLoadState('networkidle');
      await expect(this.firstNameInput).toBeVisible({ timeout: 10000 });
      console.log('Add Employee form opened successfully');
    } catch (error) {
      console.error('Failed to open Add Employee form:', error.message);
      throw error;
    }
  }

  async fillBasicEmployeeInfo(employeeData) {
  try {
    console.log('Filling basic employee information...');

    //Generate data using DataGenerator
    const generatedData = DataGenerator.generateEmployeeData(employeeData);

    console.log(`Generated employee: ${generatedData.firstName} ${generatedData.middleName} ${generatedData.lastName}`);

    //Fill the form
    await this.firstNameInput.fill(generatedData.firstName);

    if (generatedData.middleName) {
      await this.middleNameInput.fill(generatedData.middleName);
    }

    await this.lastNameInput.fill(generatedData.lastName);

    if (generatedData.employeeId) {
      await this.employeeIdInput.fill('');
      await this.employeeIdInput.fill(generatedData.employeeId.toString());
    }

    console.log('Basic employee information filled');

    //Save generated data back to Excel
    if (employeeData.TestCaseName) {
      ExcelReader.setEmployeeData(employeeData.TestCaseName, {
        ...employeeData,
        EmployeeID: generatedData.employeeId,
        FirstName: generatedData.firstName,
        MiddleName: generatedData.middleName,
        LastName: generatedData.lastName
      });
      console.log(`Saved generated data to Excel for test case: ${employeeData.TestCaseName}`);
    } else {
      console.warn('No TestCaseName found in employeeData — skipping Excel update');
    }

    //Return generated data if needed elsewhere
    return generatedData;

  } catch (error) {
    console.error('Failed to fill employee info:', error.message);
    throw error;
  }
}

async verifyValidationError(expectedText = 'Required') {
  console.log('Verifying validation error message');
  await expect(this.validationError).toBeVisible({ timeout: 5000 });
  await expect(this.validationError).toContainText(expectedText);
  console.log(`Validation error displayed: "${expectedText}"`);
  return true;
}

async fillBasicEmployeeInfoNegative(employeeData) {
  try {
    console.log('Filling employee info (negative - missing required fields)...');

    // Intentionally skip first name to trigger validation error
    if (employeeData.lastName) {
      await this.lastNameInput.fill(employeeData.lastName);
    } else {
      await this.lastNameInput.fill('NegativeTestLast');
    }

    if (employeeData.employeeId) {
      await this.employeeIdInput.fill('');
      await this.employeeIdInput.fill(employeeData.employeeId.toString());
    }

    console.log('Finished filling with missing required field (first name)');
  } catch (error) {
    console.error('Error during negative employee info fill:', error.message);
    throw error;
  }
}



  async saveEmployee() {
    try {
      console.log('Saving employee...');
      await this.saveButton.click();
      console.log('Employee save attempted');
    } catch (error) {
      console.error('Failed to save employee:', error.message);
      throw error;
    }
  }

  async verifySuccessMessage() {
    try {
      console.log('Verifying success message...');
      await expect(this.successMessage).toBeVisible({ timeout: 10000 });
      const message = await this.successMessage.textContent();
      console.log('Success message:', message);
      return true;
    } catch (error) {
      console.log('No success message found');
      return false;
    }
  }

  async waitForPersonalDetailsPage() {
    try {
      console.log('Waiting for Personal Details page to load...');
      
      // Wait for either the personal details header or form to be visible
      await Promise.race([
        expect(this.personalDetailsHeader).toBeVisible({ timeout: 15000 }),
        expect(this.personalDetailsForm).toBeVisible({ timeout: 15000 }),
        this.page.waitForURL(/.*viewPersonalDetails/, { timeout: 15000 })
      ]);
      
      console.log('Personal Details page loaded successfully');
      return true;
    } catch (error) {
      console.error('Personal Details page did not load properly:', error.message);
      return false;
    }
  }

  //Method to handle dropdown selection
async selectFromDropdown(dropdownLocator, optionText) {
  try {
    console.log(`Selecting "${optionText}" from dropdown...`);
    
    await dropdownLocator.click({ timeout: 10000 });
    console.log('Dropdown opened');
    
    // Dynamically wait for the option to appear
    const optionLocator = this.page.locator(`div[role="option"]:has-text("${optionText}")`).first();
    await optionLocator.waitFor({ state: 'visible', timeout: 10000 });
    
    const selectedOptionText = await optionLocator.textContent();
    await optionLocator.click({ timeout: 10000 });
    console.log(`Selected option: ${selectedOptionText}`);
    
    // Verify dropdown reflects the selection
    const currentDropdownText = await dropdownLocator.textContent();
    if (!currentDropdownText.includes(selectedOptionText)) {
      console.log('Warning: Dropdown text does not reflect the selected option');
    }

    return true;
    
  } catch (error) {
    console.error(`Failed to select "${optionText}" from dropdown:`, error.message);
    throw error;
  }
}


    async fillEmploymentDetails(employeeData) {
    try {
      console.log('Filling employment details...');
      
      // Wait for personal details form to be fully loaded and interactive
      await this.page.waitForSelector(pimRepo.personalDetailsForm, { state: 'visible', timeout: 5000 });
      console.log('Personal details form is visible and ready');
      
      // Generate personal details data
      const personalData = DataGenerator.generatePersonalDetailsData(employeeData);
      console.log('Personal details to fill:', personalData);

      const allDropdowns = await this.page.locator('.oxd-select-text').all();
      console.log(`Found ${allDropdowns.length} dropdowns on the page`);
      
      for (let i = 0; i < allDropdowns.length; i++) {
        const dropdownText = await allDropdowns[i].textContent();
        console.log(`Dropdown ${i}: ${dropdownText}`);
      }

      // Use specific dropdowns
      const nationalityDropdown = this.page.locator('.oxd-select-text').first();
      const maritalStatusDropdown = this.page.locator('.oxd-select-text').nth(1);

      // Select Nationality
      console.log('Selecting nationality...');
      await this.selectFromDropdown(nationalityDropdown, personalData.nationality);
      
     // Select Marital Status
      console.log('Selecting marital status...');
      await this.selectFromDropdown(maritalStatusDropdown, personalData.maritalStatus);

      // Date of Birth
    if (personalData.dateOfBirth) {
      console.log(`Filling date of birth: ${personalData.dateOfBirth}`);
      await this.dateOfBirthInput.fill(personalData.dateOfBirth, { timeout: 10000 });
      console.log(`Successfully entered date of birth: ${personalData.dateOfBirth}`);
    }

    //License Expiry Date
    if (personalData.licenseExpiryDate) {
      console.log(`Filling license expiry date: ${personalData.licenseExpiryDate}`);
      await this.licenseExpiryDateInput.fill(personalData.licenseExpiryDate, { timeout: 10000 });
      console.log(`Successfully entered license expiry date: ${personalData.licenseExpiryDate}`);
    }

      //Select Gender
      if (personalData.gender && personalData.gender.toLowerCase() === 'male') {
          await this.page.locator(pimRepo.genderRadioMale).click();
          console.log('Selected gender: Male');
  }else if(personalData.gender && personalData.gender.toLowerCase() === 'female') {
  await this.page.locator(pimRepo.genderRadioFemale).click();
  console.log('Selected gender: Female');
}

      console.log('Employment details filled successfully');
      
    } catch (error) {
      console.error('Failed to fill employment details:', error.message);
      
      // Take screenshot for debugging (with error handling)
      try {
        await this.page.screenshot({ path: 'employment-details-error.png' });
        console.log('Screenshot saved: employment-details-error.png');
      } catch (screenshotError) {
        console.log('Could not take screenshot - page may be unresponsive');
      }
      throw error;
    }
  }

async savePersonalDetails() {
  try {
    console.log('Saving personal details...');

    const personalDetailsSection = this.page.locator('h6:has-text("Personal Details")').locator('..');
    const saveButton = personalDetailsSection.locator('button[type="submit"]:has-text("Save")');

    // Wait until button is visible & enabled
    await saveButton.waitFor({ state: 'visible', timeout: 5000 });
    await saveButton.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(200);

    // Click Save
    await saveButton.click();
    console.log('Save clicked');

    //Wait for success toast to appear ---
    const toastLocator = this.page.locator('.oxd-toast-container .oxd-text--toast-message');
    await toastLocator.waitFor({ state: 'visible', timeout: 20000 });
    console.log('Personal details save confirmed via toast');

  } catch (error) {
    console.error('Failed to save personal details:', error);
    await this.page.screenshot({ path: 'savePersonalDetails-error.png' });
    throw error; // propagate error so test stops instead of continuing to attachment
  }
}

async waitForUISettle() {
  console.log('Waiting for UI to settle...');
  
  try {
    // Wait for any loading indicators to disappear (max 5 seconds)
    await this.page.waitForSelector('.oxd-loading-spinner', { 
      state: 'hidden', 
      timeout: 5000 
    }).catch(() => console.log('No loading spinner found or already hidden'));

    // Wait for the main content to be stable
    await this.page.waitForSelector('.oxd-form', { 
      state: 'visible', 
      timeout: 5000 
    }).catch(() => console.log('Form might not be visible'));

    // Wait for any ongoing network requests to complete (non-blocking)
    await this.page.waitForLoadState('networkidle', { timeout: 5000 })
      .catch(() => console.log('Network idle state not achieved, continuing...'));

    console.log('UI settled successfully');
    
  } catch (error) {
    console.log('UI settle completed with notes:', error.message);
    // Don't throw error, just continue
  }
}

async attachDocument(fileName = 'test doc.docx') {
  try {
    console.log('Quick attachment process...');

    // Quick Add button click
    await this.page.click('button:has-text("Add")');
    
    // Quick file attachment
    const filePath = path.resolve(`C:/projects/OrangeHRM-Automation/test-data/${fileName}`);
    await this.page.setInputFiles('input[type="file"]', filePath);
    
    // Quick Save
    await this.page.click('button[type="submit"]:has-text("Save")');
    
    // Wait for success (this is necessary)
    await this.page.waitForSelector('.oxd-toast-content', { timeout: 10000 });
    
    console.log('Attachment completed quickly');
    return true;

  } catch (error) {
    console.error('Quick attachment failed:', error.message);
    return false;
  }
}

  async verifySuccessToastMessage() {
    try {
      console.log('Verifying success toast message...');
      await expect(this.successToast).toBeVisible({ timeout: 10000 });
      console.log('Success toast message visible');
      return true;
    } catch (error) {
      console.log('No success toast message found');
      return false;
    }
  }

  async verifyValidationError() {
  try {
    console.log('Checking for validation errors...');
    
    // Wait until validation error is visible
    await this.validationError.first().waitFor({ state: 'visible', timeout: 5000 });
    
    // Collect all validation messages (in case multiple fields are required)
    const messages = await this.validationError.allTextContents();
    console.log('Validation errors found:', messages);
    
    return messages.length > 0;
  } catch (error) {
    console.log('No validation errors found');
    return false;
  }
}

}

module.exports = { PimPage };