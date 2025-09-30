const { test } = require('@playwright/test');
const { ExcelReader } = require('../utils/excelReader.js');

test('Debug Excel file', async ({}) => {
  console.log('=== DEBUGGING EXCEL FILE ===');
  const testData = ExcelReader.debugExcelFile();
  
  // Also test getting specific test cases
  console.log('\n=== TESTING TEST CASE 1 ===');
  const employeeData1 = ExcelReader.getEmployeeData('1');
  console.log('Employee Data for test case 1:', employeeData1);
  
  console.log('\n=== TESTING NEGATIVE TEST CASE ===');
  const employeeDataNegative = ExcelReader.getEmployeeData('negative');
  console.log('Employee Data for negative test case:', employeeDataNegative);
});