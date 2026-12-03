const m = require('./script.js');

describe('Ejercicio 01', () => {
  test('ejecutar registra tipos en consola sin lanzar', () => {
    const spyLog = jest.spyOn(console, 'log').mockImplementation(() => {});
    const spyErr = jest.spyOn(console, 'error').mockImplementation(() => {});
    const spyInfo = jest.spyOn(console, 'info').mockImplementation(() => {});
    const spyDebug = jest.spyOn(console, 'debug').mockImplementation(() => {});

    expect(() => m.ejecutar()).not.toThrow();
    expect(spyLog).toHaveBeenCalled();
    expect(spyErr).toHaveBeenCalled();
    expect(spyInfo).toHaveBeenCalled();
    expect(spyDebug).toHaveBeenCalled();

    spyLog.mockRestore();
    spyErr.mockRestore();
    spyInfo.mockRestore();
    spyDebug.mockRestore();
  });

  test('mostrar funciona en entorno Node', () => {
    const spyLog = jest.spyOn(console, 'log').mockImplementation(() => {});
    expect(() => m.mostrar('prueba')).not.toThrow();
    expect(spyLog).toHaveBeenCalledWith('prueba');
    spyLog.mockRestore();
  });
});
