const { promedio } = require('./script.js');

describe('Ejercicio 19 promedio', () => {
  test('calcula promedio aritmético', () => {
    expect(promedio([7, 8.5, 9, 6.5, 10])).toBe(8.2);
    expect(promedio([2, 4])).toBe(3);
  });

  test('array vacío devuelve NaN', () => {
    expect(promedio([])).toBeNaN();
  });
});
