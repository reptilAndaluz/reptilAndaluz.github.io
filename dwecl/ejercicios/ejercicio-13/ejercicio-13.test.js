const { contarPalabras } = require('./script.js');

describe('Ejercicio 13 contarPalabras', () => {
  test('normal', () => {
    expect(contarPalabras('hola mundo cruel')).toBe(3);
  });

  test('espacios dobles', () => {
    expect(contarPalabras('Aprender  JavaScript  paso a paso')).toBe(5);
  });

  test('vacío', () => {
    expect(contarPalabras('   ')).toBe(0);
  });
});
