const { random, removeDuplicates } = require('../utilities.js');

describe('random function', () => {

  it('should return a number', () => {
    const result = random(2, 9);
    expect(typeof result).toBe('number');
  });

  it('should return a number between min and max (inclusive)', () => {
    const min = 5;
    const max = 7;
    
      const result = random(min, max);
      expect(result).toBeGreaterThanOrEqual(min);
      expect(result).toBeLessThanOrEqual(max);
    
  });

  it('should return NaN when only one parameter is passed', () => {
    const result = random(3);
    expect(result).toEqual(NaN);
  });
});

describe('removeDuplicates function', () => {

  it('should return an array', () => {
    const result = removeDuplicates([1, 2, 2, 3]);
    expect(Array.isArray(result)).toBe(true);
  });

  it('should have the correct length (all duplicates removed)', () => {
    const result = removeDuplicates([1, 2, 2, 3]);
    expect(result.length).toBe(3);
  });

  it('should contain only unique elements', () => {
    const result = removeDuplicates([1, 2, 2, 3, 3, 3, 4]);
    const uniqueElements = new Set(result);
    expect(result.length).toBe(uniqueElements.size);
  });



});
