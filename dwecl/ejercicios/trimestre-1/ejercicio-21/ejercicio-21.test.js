const { mayoresQue } = require('./script.js');

describe('Ejercicio 21 filtrarMayores', () => {
  test('filtra valores mayores que el umbral', () => {
    expect(mayoresQue([3, 8, 1, 20], 5)).toEqual([8, 20]);
  });

  test('ninguno supera el umbral', () => {
    expect(mayoresQue([1, 2], 5)).toEqual([]);
  });

  test('no muta el array original', () => {
    const a = [3, 8, 1];
    expect(mayoresQue(a, 5)).toEqual([8]);
    expect(a).toEqual([3, 8, 1]);
  });
});
