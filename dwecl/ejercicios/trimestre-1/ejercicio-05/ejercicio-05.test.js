const { esPar } = require('./script.js');

describe('Ejercicio 05 esPar', () => {
  test('par', () => {
    expect(esPar(4)).toBe(true);
    expect(esPar(0)).toBe(true);
  });

  test('impar', () => {
    expect(esPar(7)).toBe(false);
    expect(esPar(-3)).toBe(false);
  });
});
