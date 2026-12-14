'use strict';

const { crearMostrar, leerNumeros, sonValidos } =
  typeof require !== 'undefined' ? require('../../../shared/utils.js') : window.DweclUtils;

function mayoresQue(lista, valor) {
  return lista.filter((n) => n > valor);
}

const salida = typeof document !== 'undefined' ? document.getElementById('resultado') : null;

const mostrar = crearMostrar(salida);

function ejecutar() {
  const lista = leerNumeros(document.getElementById('lista').value);
  const valor = Number(document.getElementById('valor').value);
  if (!sonValidos(lista) || Number.isNaN(valor)) {
    mostrar('Error: revisa los datos introducidos.');
    return;
  }
  mostrar('Mayores que ' + valor + ': [' + mayoresQue(lista, valor).join(', ') + ']');
}

if (typeof document !== 'undefined') {
  document.getElementById('formulario').addEventListener('submit', (evento) => {
    evento.preventDefault();
    ejecutar();
  });
} else if (typeof require === 'undefined' || typeof module === 'undefined' || require.main === module) {
  // Modo Node.js: node script.js
  console.log(mayoresQue([3, 8, 15, 22, 5, 40], 10));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { leerNumeros, sonValidos, mayoresQue, mostrar, ejecutar };
}
