const m = require('./script.js');

describe('Ejercicio 03', () => {
  test('persona contiene propiedades esperadas y método presentarse', () => {
    expect(m.persona.nombre).toBe('Lucía');
    expect(Array.isArray(m.persona.idiomas)).toBe(true);
    expect(m.persona.direccion).toEqual({ calle: 'Calle Mayor 1', ciudad: 'Granada', cp: '18001' });
    expect(m.persona.presentarse()).toBe('Hola, soy Lucía Pérez Gómez');
  });

  test('ejecutar muestra persona con console.log y console.table sin lanzar', () => {
    const spyLog = jest.spyOn(console, 'log').mockImplementation(() => {});
    const spyTable = jest.spyOn(console, 'table').mockImplementation(() => {});

    expect(() => m.ejecutar()).not.toThrow();
    expect(spyLog).toHaveBeenCalled();
    expect(spyTable).toHaveBeenCalledTimes(2);

    spyLog.mockRestore();
    spyTable.mockRestore();
  });
});
