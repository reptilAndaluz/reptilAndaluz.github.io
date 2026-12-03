const { filtrarPares } = require('./script.js');

describe('Ejercicio 12 filtrarPares', () => {
  test('filtra números pares', () => {
    expect(filtrarPares([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
  });

  test('array vacío', () => {
    expect(filtrarPares([])).toEqual([]);
  });

  test('no muta el original', () => {
    const a = [1, 2, 3];
    filtrarPares(a);
    expect(a).toEqual([1, 2, 3]);
  });
});
