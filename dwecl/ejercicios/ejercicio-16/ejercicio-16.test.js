const { celsiusAFahrenheit } = require('./script.js');

describe('Ejercicio 16', () => {
  test('0C = 32F', () => {
    expect(celsiusAFahrenheit(0)).toBe(32);
  });

  test('100C = 212F', () => {
    expect(celsiusAFahrenheit(100)).toBe(212);
  });

  test('-40C = -40F', () => {
    expect(celsiusAFahrenheit(-40)).toBe(-40);
  });
});
