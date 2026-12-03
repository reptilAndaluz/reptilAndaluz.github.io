const { sumar } = require('./script.js');

describe('Ejercicio 04 sumar', () => {
  test('suma enteros positivos y negativos', () => {
    expect(sumar(3, 4)).toBe(7);
    expect(sumar(-2, 5)).toBe(3);
  });

  test('suma decimales', () => {
    expect(sumar(1.5, 2.5)).toBe(4);
  });
});
