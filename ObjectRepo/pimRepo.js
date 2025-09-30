//Obects pim tab repo
const pimRepo = {
  // Navigation
  pimMenu: 'a[href="/web/index.php/pim/viewPimModule"]',
  employeeListMenu: 'a:has-text("Employee List")',
  jobTab: 'a:has-text("Job")',
  
  // Headers
  pimHeader: 'h6:has-text("PIM")',
  addEmployeeHeader: 'h6:has-text("Add Employee")',
  employeeListHeader: 'h5:has-text("Employee Information")',
  personalDetailsHeader: 'h6:has-text("Personal Details")',
  
  // Add Employee Form
  addEmployeeButton: 'button:has-text("Add")',
  firstNameInput: 'input[name="firstName"]',
  middleNameInput: 'input[name="middleName"]',
  lastNameInput: 'input[name="lastName"]',
  employeeIdInput: '.oxd-input-group:has-text("Employee Id") input',
  saveButton: 'button[type="submit"]',

  dateOfBirthInput: 'input[placeholder="yyyy-dd-mm"] >> nth=1',
  licenseExpiryDateInput: 'input[placeholder="yyyy-dd-mm"] >> nth=0',
  
  
  // Dropdown selectors
 nationalityDropdown: '.oxd-select-text:has-text("-- Select --")', 
  maritalStatusDropdown: '.oxd-select-text:has-text("-- Select --")',
  dropdownOption: 'div[role="option"]',
  
  // Gender radios
  genderRadioMale: 'label:has-text("Male") span.oxd-radio-input',
  genderRadioFemale: 'label:has-text("Female") span.oxd-radio-input',

  smokerCheckbox: 'input[type="checkbox"]',

  // Success and Error messages
  successMessage: '.oxd-text--toast-message',
  successToast: '.oxd-toast--success',
  validationError: '.oxd-input-field-error-message',
  
  

  // Personal Details page specific elements
  personalDetailsForm: '.orangehrm-edit-employee-content',
  personalDetailsSaveButton: '.orangehrm-edit-employee-content form .oxd-form-actions button[type="submit"]:has-text("Save")',
  personalDetailsCancelButton: 'button:has-text("Cancel")',

  // Attachment section
  attachmentForm: '.orangehrm-attachment-section',
  saveAttachmentButton: '.orangehrm-attachment-section button[type="submit"]:has-text("Save")',
};

module.exports = { pimRepo };