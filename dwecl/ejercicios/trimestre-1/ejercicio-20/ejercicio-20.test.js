const { convertirCaso } = require('./script.js');

describe('Ejercicio 20', () => {
  test('convertirCaso devuelve mayusculas y minusculas', () => {
    expect(convertirCaso('Hola')).toEqual({
      mayusculas: 'HOLA',
      minusculas: 'hola'
    });
  });
});
