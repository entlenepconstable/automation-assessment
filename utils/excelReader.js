const XLSX = require('xlsx');
const path = require('path');

class ExcelReader {
  static getExcelFilePath() {
    return path.join(process.cwd(), 'test-data', 'employee-data.xlsx');
  }

  // READ data for a specific test case
  static getEmployeeData(testCaseName) {
    const filePath = this.getExcelFilePath();

    try {
      console.log(`Reading Excel file: ${filePath}`);
      const workbook = XLSX.readFile(filePath);
      const sheet = workbook.Sheets['employee-data'];
      const testData = XLSX.utils.sheet_to_json(sheet);

      console.log(`Successfully read ${testData.length} rows`);

      if (testData.length === 0) {
        console.log('Excel file is empty, using fallback data');
        return this.getFallbackData(testCaseName);
      }

      const normalizedData = testData.map(row => this.normalizeRow(row));

      const employeeData = normalizedData.find(row =>
        row.TestCaseName &&
        row.TestCaseName.toString().trim() === testCaseName.toString().trim()
      );

      if (!employeeData) {
        console.warn(`No employee data found for test case: ${testCaseName}, using fallback`);
        return this.getFallbackData(testCaseName);
      }

      console.log(`Found employee data for: ${testCaseName}`);
      return employeeData;
    } catch (error) {
      console.error('Error reading Excel file, using fallback:', error.message);
      return this.getFallbackData(testCaseName);
    }
  }

  // WRITE or UPDATE data for a specific test case
  static setEmployeeData(testCaseName, newData) {
  const filePath = this.getExcelFilePath();

  try {
    console.log(`Updating Excel file for test case: ${testCaseName}`);
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets['employee-data'];

    const testData = XLSX.utils.sheet_to_json(sheet);

    const rowIndex = testData.findIndex(row =>
      row.TestCaseName &&
      row.TestCaseName.toString().trim() === testCaseName.toString().trim()
    );

    if (rowIndex === -1) {
      console.log(`No existing row for test case "${testCaseName}", adding new one`);
      testData.push(newData);
    } else {
      console.log(`Found row for test case "${testCaseName}", updating fields`);
      testData[rowIndex] = { ...testData[rowIndex], ...newData };
    }

    const newSheet = XLSX.utils.json_to_sheet(testData);
    workbook.Sheets['employee-data'] = newSheet;
    XLSX.writeFile(workbook, filePath);

    console.log(`Successfully updated Excel file: ${filePath}`);
  } catch (error) {
    console.error(`Error writing to Excel file for test case "${testCaseName}":`, error.message);
  }
}


  // Normalize Excel column names
  static normalizeRow(row) {
    const normalized = {};

    for (const [key, value] of Object.entries(row)) {
      const normalizedKey = key.trim()
        .replace(/\s+/g, '')
        .replace(/"/g, '')
        .toLowerCase();

      if (normalizedKey === 'testcasename') normalized.TestCaseName = value;
      else if (normalizedKey === 'employeeid') normalized.EmployeeID = value;
      else if (normalizedKey === 'firstname') normalized.FirstName = value;
      else if (normalizedKey === 'middlename') normalized.MiddleName = value;
      else if (normalizedKey === 'lastname') normalized.LastName = value;
      else if (normalizedKey === 'nationality') normalized.nationality = value;
      else if (normalizedKey === 'maritalstatus') normalized.maritalStatus = value;
      else if (normalizedKey === 'dateofbirth') normalized.dateOfBirth = value;
      else if (normalizedKey === 'gender') normalized.gender = value;
      else if (normalizedKey === 'smoker') normalized.smoker = value;
      else if (normalizedKey === 'jobtitle') normalized.jobTitle = value;
      else if (normalizedKey === 'joineddate') normalized.joinedDate = value;
      else if (normalizedKey === 'jobcategory') normalized.jobCategory = value;
      else if (normalizedKey === 'employmentstatus') normalized.employmentStatus = value;
      else if (normalizedKey === 'subunit' || normalizedKey === 'subUnit') normalized.subUnit = value;
      else if (normalizedKey === 'location') normalized.location = value;
      else normalized[key] = value;
    }

    return normalized;
  }

  // Fallback data if Excel is missing or broken
  static getFallbackData(testCaseName) {
    if (testCaseName === 'negative') {
      return {
        TestCaseName: 'negative',
        FirstName: '',
        MiddleName: 'RANDOM',
        LastName: 'RANDOM',
        nationality: 'South African',
        maritalStatus: 'Single',
        gender: 'Female',
        dateOfBirth: 'RANDOM',
        smoker: 'Yes',
        jobTitle: 'Automaton Tester',
        joinedDate: '2025-29-09',
        jobCategory: 'Technicians',
        employmentStatus: 'Full-Time Permanent',
        subUnit: 'Quality Assurance',
        location: 'Canadian Regional HQ'
      };
    } else {
      return {
        TestCaseName: '1',
        EmployeeID: 'RANDOM',
        FirstName: 'RANDOM',
        MiddleName: 'RANDOM',
        LastName: 'RANDOM',        
        nationality: 'South African',
        maritalStatus: 'Single',
        gender: 'Female',
        dateOfBirth: 'RANDOM',
        smoker: 'No',
        jobTitle: 'Automaton Tester',
        joinedDate: '2025-29-09',
        jobCategory: 'Technicians',
        employmentStatus: 'Full-Time Permanent',
        subUnit: 'Quality Assurance',
        location: 'Canadian Regional HQ'
      };
    }
  }

  // Debug method to inspect Excel content
  static debugExcelFile() {
    const filePath = this.getExcelFilePath();

    try {
      console.log('=== DEBUGGING EXCEL FILE ===');
      const workbook = XLSX.readFile(filePath);
      const sheet = workbook.Sheets['employee-data'];
      const testData = XLSX.utils.sheet_to_json(sheet);

      console.log(`Total rows: ${testData.length}`);
      console.log('Column headers:', Object.keys(testData[0] || {}));
      console.log('First row data:', testData[0]);
      console.log('=== END DEBUG ===');

      return testData;
    } catch (error) {
      console.error('Error debugging Excel file:', error.message);
      return [];
    }
  }
}

module.exports = { ExcelReader };
