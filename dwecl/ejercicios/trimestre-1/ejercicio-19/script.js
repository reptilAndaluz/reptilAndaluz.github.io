'use strict';

const { crearMostrar, leerNumeros, sonValidos } =
  typeof require !== 'undefined' ? require('../../../shared/utils.js') : window.DweclUtils;

function promedio(lista) {
  if (lista.length === 0) {
    return NaN; // evita dividir entre 0
  }
  return lista.reduce((acumulado, n) => acumulado + n, 0) / lista.length;
}

const salida = typeof document !== 'undefined' ? document.getElementById('resultado') : null;

const mostrar = crearMostrar(salida);

function ejecutar() {
  const lista = leerNumeros(document.getElementById('lista').value);
  if (!sonValidos(lista)) {
    mostrar('Error: introduce solo números separados por comas.');
    return;
  }
  mostrar('Promedio de [' + lista.join(', ') + '] = ' + promedio(lista));
}

if (typeof document !== 'undefined') {
  document.getElementById('formulario').addEventListener('submit', (evento) => {
    evento.preventDefault();
    ejecutar();
  });
} else if (typeof require === 'undefined' || typeof module === 'undefined' || require.main === module) {
  // Modo Node.js: node script.js
  console.log(promedio([5, 7, 9, 10]));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { leerNumeros, sonValidos, promedio, mostrar, ejecutar };
}
