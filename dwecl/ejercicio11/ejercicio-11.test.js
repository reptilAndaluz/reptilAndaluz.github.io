const m = require('./script.js');

describe('Ejercicio 11', () => {
  test('generar produce la cantidad solicitada dentro del rango 1..max', () => {
    const nums = m.generar(100, 20);
    expect(nums).toHaveLength(100);
    nums.forEach((n) => {
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(20);
    });
  });

  test('frecuencias cuenta apariciones en un Map', () => {
    const cuenta = m.frecuencias([1, 2, 1, 3, 1]);
    expect(cuenta.get(1)).toBe(3);
    expect(cuenta.get(2)).toBe(1);
    expect(cuenta.get(3)).toBe(1);
  });
});
