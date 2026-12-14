const { esPalindromo } = require('./script.js');

describe('Ejercicio 14 palindromo', () => {
  test('palíndromos válidos (incluyendo frases y mayúsculas)', () => {
    expect(esPalindromo('oso')).toBe(true);
    expect(esPalindromo('reconocer')).toBe(true);
    expect(esPalindromo('Anilina')).toBe(true);
    expect(esPalindromo('Anita lava la tina')).toBe(true);
  });

  test('no palíndromos', () => {
    expect(esPalindromo('javascript')).toBe(false);
  });
});
