'use strict';

const { crearMostrar, leerNumeros, sonValidos } =
  typeof require !== 'undefined' ? require('../../../shared/utils.js') : window.DweclUtils;

function filtrarPares(lista) {
  return lista.filter((n) => n % 2 === 0);
}

const salida = typeof document !== 'undefined' ? document.getElementById('resultado') : null;

const mostrar = crearMostrar(salida);

function ejecutar() {
  const lista = leerNumeros(document.getElementById('lista').value);
  if (!sonValidos(lista)) {
    mostrar('Error: introduce solo números separados por comas.');
    return;
  }
  mostrar('Pares: [' + filtrarPares(lista).join(', ') + ']');
}

if (typeof document !== 'undefined') {
  document.getElementById('formulario').addEventListener('submit', (evento) => {
    evento.preventDefault();
    ejecutar();
  });
} else if (typeof require === 'undefined' || typeof module === 'undefined' || require.main === module) {
  // Modo Node.js: node script.js
  console.log(filtrarPares([1, 2, 3, 4, 5, 6, 7, 8]));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { leerNumeros, sonValidos, filtrarPares, mostrar, ejecutar };
}
