'use strict';

const { crearMostrar, leerNumeros, sonValidos } =
  typeof require !== 'undefined' ? require('../../../shared/utils.js') : window.DweclUtils;

function ordenar(lista) {
  // [...lista] copia el array para no mutar el original; sin comparador, sort() ordenaría como texto
  return [...lista].sort((a, b) => a - b);
}

const salida = typeof document !== 'undefined' ? document.getElementById('resultado') : null;

const mostrar = crearMostrar(salida);

function ejecutar() {
  const lista = leerNumeros(document.getElementById('lista').value);
  if (!sonValidos(lista)) {
    mostrar('Error: introduce solo números separados por comas.');
    return;
  }
  mostrar('Original: [' + lista.join(', ') + ']\nOrdenado: [' + ordenar(lista).join(', ') + ']');
}

if (typeof document !== 'undefined') {
  document.getElementById('formulario').addEventListener('submit', (evento) => {
    evento.preventDefault();
    ejecutar();
  });
} else if (typeof require === 'undefined' || typeof module === 'undefined' || require.main === module) {
  // Modo Node.js: node script.js
  console.log(ordenar([10, 2, 33, 4, -1, 7]));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { leerNumeros, sonValidos, ordenar, mostrar, ejecutar };
}
