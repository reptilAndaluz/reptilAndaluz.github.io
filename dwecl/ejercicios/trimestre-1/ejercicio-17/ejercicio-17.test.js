const { ordenar } = require('./script.js');

describe('Ejercicio 17 ordenar', () => {
  test('ordena numéricamente en orden ascendente', () => {
    expect(ordenar([5, 3, 9, 1, 100])).toEqual([1, 3, 5, 9, 100]);
    expect(ordenar([-2, 10, -10, 0])).toEqual([-10, -2, 0, 10]);
  });

  test('no muta el array original', () => {
    const original = [3, 1, 2];
    expect(ordenar(original)).toEqual([1, 2, 3]);
    expect(original).toEqual([3, 1, 2]);
  });
});
