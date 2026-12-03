const { invertir } = require('./script.js');

describe('Ejercicio 09 invertir', () => {
  test('invierte cadenas', () => {
    expect(invertir('hola')).toBe('aloh');
    expect(invertir('JavaScript')).toBe('tpircSavaJ');
  });

  test('cadena vacía', () => {
    expect(invertir('')).toBe('');
  });
});
