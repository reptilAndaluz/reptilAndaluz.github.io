'use strict';

const { crearMostrar, leerNumeros, sonValidos } =
  typeof require !== 'undefined' ? require('../../../shared/utils.js') : window.DweclUtils;

function mayor(lista) {
  return Math.max(...lista);
}

const salida = typeof document !== 'undefined' ? document.getElementById('resultado') : null;

const mostrar = crearMostrar(salida);

function ejecutar() {
  const lista = leerNumeros(document.getElementById('lista').value);
  if (!sonValidos(lista)) {
    mostrar('Error: introduce solo números separados por comas.');
    return;
  }
  mostrar('El mayor de [' + lista.join(', ') + '] es ' + mayor(lista));
}

if (typeof document !== 'undefined') {
  document.getElementById('formulario').addEventListener('submit', (evento) => {
    evento.preventDefault();
    ejecutar();
  });
} else if (typeof require === 'undefined' || typeof module === 'undefined' || require.main === module) {
  // Modo Node.js: node script.js
  console.log(mayor([4, 17, 9, -3, 42]));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { leerNumeros, sonValidos, mayor, mostrar, ejecutar };
}
