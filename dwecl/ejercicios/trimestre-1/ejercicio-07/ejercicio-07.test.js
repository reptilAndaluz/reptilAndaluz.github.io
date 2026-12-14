const { contarVocales } = require('./script.js');

describe('Ejercicio 07 contarVocales', () => {
  test('cuenta vocales', () => {
    expect(contarVocales('Desarrollo')).toBe(4);
    expect(contarVocales('hola')).toBe(2);
    expect(contarVocales('murciélago')).toBe(5);
  });

  test('cadena vacía', () => {
    expect(contarVocales('')).toBe(0);
  });

  test('mayúsculas', () => {
    expect(contarVocales('AEIOU')).toBe(5);
  });
});
