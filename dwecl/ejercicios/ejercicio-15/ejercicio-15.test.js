const { esPrimo } = require('./script.js');

describe('Ejercicio 15 primos', () => {
  test('esPrimo', () => {
    expect(esPrimo(2)).toBe(true);
    expect(esPrimo(1)).toBe(false);
    expect(esPrimo(9)).toBe(false);
    expect(esPrimo(17)).toBe(true);
    expect(esPrimo(-5)).toBe(false);
  });
});
