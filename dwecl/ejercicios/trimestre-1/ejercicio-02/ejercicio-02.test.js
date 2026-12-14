const m = require('./script.js');

describe('Ejercicio 02', () => {
  test('generarArray genera 100 enteros entre 0 y 100', () => {
    const datos = m.generarArray();
    expect(datos).toHaveLength(100);
    datos.forEach((n) => {
      expect(Number.isInteger(n)).toBe(true);
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThanOrEqual(100);
    });
  });

  test('filtrarRango filtra correctamente un intervalo inclusivo', () => {
    expect(m.filtrarRango([5, 20, 35, 60, 80], 20, 60)).toEqual([20, 35, 60]);
    expect(m.filtrarRango([1, 2, 3], 10, 20)).toEqual([]);
  });
});
