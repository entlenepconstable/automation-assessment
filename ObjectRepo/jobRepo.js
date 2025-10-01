const jobRepo = {
  
  
   jobTab: 'a.orangehrm-tabs-item:has-text("Job")',

  // Date input
  joinedDate: 'input[placeholder="yyyy-dd-mm"]',

   // Dropdown locators
  jobTitle: '.oxd-grid-item:has-text("Job Title") .oxd-select-text',
  jobCategory: '.oxd-grid-item:has-text("Job Category") .oxd-select-text',
  subUnit: '.oxd-grid-item:has-text("Sub Unit") .oxd-select-text',
  location: '.oxd-grid-item:has-text("Location") .oxd-select-text',
  employmentStatus: '.oxd-grid-item:has(label:has-text("Employment Status")) .oxd-select-text',
 //employmentStatus: '.oxd-grid-item:has-text("Employment Status") .oxd-select-text',

  // Date input
  joinedDate: 'input[placeholder="yyyy-dd-mm"]',

  // Generic option locator
  dropdownOption: 'div[role="option"]',

  saveButton: 'button:has-text("Save")',
  // Success and Error messages
 // successMessage: '.oxd-text--toast-message',
  successToast: '.oxd-toast--success',
  validationError: '.oxd-input-field-error-message',
  //successMessage: '.oxd-toast-content:has-text("Successfully Saved")',

  employeeList: 'a.oxd-topbar-body-nav-tab-item:has-text("Employee List")',
  employeeNameSearch: 'input[placeholder="Type for hints..."]',
  employeeIdSearch: '.oxd-input-group:has-text("Employee Id") input',
  searchButton: 'button:has-text("Search")',

  searchResults: '.oxd-table-body .oxd-table-card',
  employeeNameInTable: '.oxd-table-cell:nth-child(3)',
  jobTitleInTable: '.oxd-table-cell:nth-child(4)',
  locationInTable: '.oxd-table-cell:nth-child(5)',
};

module.exports = { jobRepo };
