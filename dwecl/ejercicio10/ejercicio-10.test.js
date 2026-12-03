const m = require('./script.js');

describe('Ejercicio 10 mayor', () => {
  test('encuentra el mayor valor del array', () => {
    expect(m.mayor([4, 19, 7, 100, 2])).toBe(100);
    expect(m.mayor([-5, -1, -10])).toBe(-1);
  });

  test('leerNumeros y sonValidos validan entrada', () => {
    expect(m.leerNumeros('1, 2, 3')).toEqual([1, 2, 3]);
    expect(m.sonValidos([1, 2, 3])).toBe(true);
    expect(m.sonValidos([])).toBe(false);
  });
});
