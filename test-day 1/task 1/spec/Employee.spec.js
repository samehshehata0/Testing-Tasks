const Employee = require('../Employee');

describe('Employee', () => {
  describe('calculateSalary()', () => {
    let employee;

    beforeEach(() => {
      employee = new Employee('John Doe', 30, 0);
    });

    it('should set salary to 5000 when yearsOfExp is between 0 and 5', () => {
      employee.yearsOfExp = 3;
      const salary = employee.calculateSalary();
      expect(salary).toBe(5000);
      expect(employee.salary).toBe(5000);
    });

    it('should set salary to 5000 when yearsOfExp is exactly 5', () => {
      employee.yearsOfExp = 5;
      const salary = employee.calculateSalary();
      expect(salary).toBe(5000);
      expect(employee.salary).toBe(5000);
    });

    it('should set salary to 9000 when yearsOfExp is greater than 5', () => {
      employee.yearsOfExp = 6;
      const salary = employee.calculateSalary();
      expect(salary).toBe(9000);
      expect(employee.salary).toBe(9000);
    });

    it('should set salary to 9000 when yearsOfExp is 10', () => {
      employee.yearsOfExp = 10;
      const salary = employee.calculateSalary();
      expect(salary).toBe(9000);
      expect(employee.salary).toBe(9000);
    });

    it('should set salary to 5000 when yearsOfExp is 0', () => {
      employee.yearsOfExp = 0;
      const salary = employee.calculateSalary();
      expect(salary).toBe(5000);
      expect(employee.salary).toBe(5000);
    });

    it('should set salary to 9000 when yearsOfExp is 15', () => {
      employee.yearsOfExp = 15;
      const salary = employee.calculateSalary();
      expect(salary).toBe(9000);
      expect(employee.salary).toBe(9000);
    });
  });

});

//________________________________________________________________________________
describe('setSkills()', () => {
  let employee;

  beforeEach(() => {
    employee = new Employee('Jane Smith', 28, 4);
  });

  it('should set a single skill and return it as an array', () => {
    const skills = employee.setSkills('JavaScript');
    expect(skills).toEqual(['JavaScript']);
    expect(employee.skills).toEqual(['JavaScript']);
  });

  it('should set multiple skills and return them as an array', () => {
    const skills = employee.setSkills('JavaScript', 'React', 'Node.js');
    expect(skills).toEqual(['JavaScript', 'React', 'Node.js']);
    expect(employee.skills).toEqual(['JavaScript', 'React', 'Node.js']);
  });

  it('should set no skills and return an empty array', () => {
    const skills = employee.setSkills();
    expect(skills).toEqual([]);
    expect(employee.skills).toEqual([]);
  });

  it('should overwrite previous skills', () => {
    employee.setSkills('Python', 'Java');
    expect(employee.skills).toEqual(['Python', 'Java']);
    
    const newSkills = employee.setSkills('Go', 'Rust', 'C++');
    expect(newSkills).toEqual(['Go', 'Rust', 'C++']);
    expect(employee.skills).toEqual(['Go', 'Rust', 'C++']);
  });

  it('should return the same array reference that is set on the object', () => {
    const skills = employee.setSkills('HTML', 'CSS');
    expect(skills).toBe(employee.skills);
  });

  it('should handle skills with special characters', () => {
    const skills = employee.setSkills('C#', 'C++', 'Node.js');
    expect(skills).toEqual(['C#', 'C++', 'Node.js']);
    expect(employee.skills).toEqual(['C#', 'C++', 'Node.js']);
  });
});

describe('requestTimeOff()', () => {
  let employee;
  let hrSystem;

  beforeEach(() => {
    employee = new Employee('Jane Smith', 28, 4);
    hrSystem = {
      validateDays: jasmine.createSpy('validateDays'),
      submitRequest: jasmine.createSpy('submitRequest'),
    };
  });

  it('should deny the request when validateDays returns false', () => {
    hrSystem.validateDays.and.returnValue(false);

    const result = employee.requestTimeOff(5, hrSystem);

    expect(result).toBe('Time off request denied: invalid number of days.');
    expect(hrSystem.validateDays).toHaveBeenCalledWith(5);
    expect(hrSystem.submitRequest).not.toHaveBeenCalled();
  });

  it('should submit the request when validateDays returns true', () => {
    hrSystem.validateDays.and.returnValue(true);

    const result = employee.requestTimeOff(3, hrSystem);

    expect(result).toBe('Time off request submitted successfully');
    expect(hrSystem.validateDays).toHaveBeenCalledWith(3);
    expect(hrSystem.submitRequest).toHaveBeenCalledWith('Jane Smith', 3);
  });
});
