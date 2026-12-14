'use strict';

const { crearMostrar } =
  typeof require !== 'undefined' ? require('../../../shared/utils.js') : window.DweclUtils;

function invertir(cadena) {
  return cadena.split('').reverse().join('');
}

const salida = typeof document !== 'undefined' ? document.getElementById('resultado') : null;

const mostrar = crearMostrar(salida);

function ejecutar() {
  const cadena = document.getElementById('cadena').value;
  mostrar(invertir(cadena));
}

if (typeof document !== 'undefined') {
  document.getElementById('formulario').addEventListener('submit', (evento) => {
    evento.preventDefault();
    ejecutar();
  });
} else if (typeof require === 'undefined' || typeof module === 'undefined' || require.main === module) {
  // Modo Node.js: node script.js
  console.log(invertir('Hola mundo'));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { invertir, mostrar, ejecutar };
}
