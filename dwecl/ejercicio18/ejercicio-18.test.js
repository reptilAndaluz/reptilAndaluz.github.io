const { palabraMasLarga } = require('./script.js');

describe('Ejercicio 18', () => {
  test('mas larga', () => {
    expect(palabraMasLarga('El desarrollo de aplicaciones multiplataforma es completo')).toBe('multiplataforma');
  });

  test('empate primera', () => {
    expect(palabraMasLarga('ab cd')).toBe('ab');
  });

  test('vacia', () => {
    expect(palabraMasLarga('   ')).toBe('');
  });
});
