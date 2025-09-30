const { faker } = require('@faker-js/faker');

class DataGenerator {

  static generateEmployeeID(originalValue) {
    if (originalValue === 'RANDOM' || !originalValue) {
      // Generate random number between 100 and 99999 (3-5 digits)
      const min = 100;     // Smallest 3-digit number
      const max = 99999;   // Largest 5-digit number
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    return originalValue;
  }

  static generateFirstName(originalValue) {
    if (originalValue === 'RANDOM' || !originalValue) {
      return 'Auto' + faker.person.firstName();
    }
    return originalValue;
  }

  static generateMiddleName(originalValue) {
    if (originalValue === 'RANDOM' || !originalValue) {
      return faker.person.middleName();
    }
    return originalValue;
  }

  static generateLastName(originalValue) {
    if (originalValue === 'RANDOM' || !originalValue) {
      return faker.person.lastName();
    }
    return originalValue;
  }

  static generateDateOfBirth(originalValue) {
    if (originalValue === 'RANDOM' || !originalValue) {
      // Generate age between 18 and 65 years ago
      const birthDate = faker.date.birthdate({ 
        min: 18, 
        max: 65, 
        mode: 'age' 
      });
      
      // Date format YYYY-DD-MM 
      const year = birthDate.getFullYear();
      const month = String(birthDate.getMonth() + 1).padStart(2, '0');
      const day = String(birthDate.getDate()).padStart(2, '0');
      
      return `${year}-${day}-${month}`; // YYYY-DD-MM format
    }
    return originalValue;
  }

  static generateJoinedDate(originalValue) {
    if (originalValue === 'RANDOM' || !originalValue) {
      // Generate a future date within the next year
      const futureDate = faker.date.future({ years: 1 });
      
      const year = futureDate.getFullYear();
      const month = String(futureDate.getMonth() + 1).padStart(2, '0');
      const day = String(futureDate.getDate()).padStart(2, '0');
      
      return `${year}-${month}-${day}`; // YYYY-MM-DD format
    }
    return originalValue;
  }

 
  static generateEmployeeData(employeeData) {
    return {
      firstName: this.generateFirstName(employeeData.FirstName),
      middleName: this.generateMiddleName(employeeData.MiddleName),
      lastName: this.generateLastName(employeeData.LastName),
      employeeId: this.generateEmployeeID(employeeData.EmployeeID),
      jobTitle: employeeData.jobTitle || 'Automaton Tester'
    };
  }


  static generatePersonalDetailsData(employeeData) {
    return {
      nationality: employeeData.nationality || 'South African',
      maritalStatus: employeeData.maritalStatus || 'Single',
      gender: employeeData.gender || 'Female',
      dateOfBirth: this.generateDateOfBirth(employeeData.dateOfBirth),
      smoker: employeeData.smoker === 'Yes' || employeeData.smoker === true
    };
  }

  //Generate job details data
  static generateJobDetailsData(employeeData) {
    return {
      jobTitle: employeeData.jobTitle || 'Automaton Tester',
      joinedDate: this.generateJoinedDate(employeeData.joinedDate),
      jobCategory: employeeData.jobCategory || 'Technicians',
      employmentStatus: employeeData.employmentStatus || 'Full-Time Permanent',
      subUnit: employeeData.subUnit || 'Quality Assurance',
      location: employeeData.location || 'Canadian Regional HQ'
    };
  }

  //employee data including job details
  static generateCompleteEmployeeData(employeeData) {
    return {
     
      ...this.generateEmployeeData(employeeData),
      
     
      ...this.generatePersonalDetailsData(employeeData),
      
      
      ...this.generateJobDetailsData(employeeData)
    };
  }
}

module.exports = { DataGenerator };