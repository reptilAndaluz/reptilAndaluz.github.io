'use strict';

const { crearMostrar } =
  typeof require !== 'undefined' ? require('../../../shared/utils.js') : window.DweclUtils;

function contarPalabras(frase) {
  // split(/\s+/) tolera varios espacios; filter elimina cadenas vacías
  return frase.trim().split(/\s+/).filter((p) => p !== '').length;
}

const salida = typeof document !== 'undefined' ? document.getElementById('resultado') : null;

const mostrar = crearMostrar(salida);

function ejecutar() {
  const frase = document.getElementById('frase').value;
  mostrar('La frase tiene ' + contarPalabras(frase) + ' palabras');
}

if (typeof document !== 'undefined') {
  document.getElementById('formulario').addEventListener('submit', (evento) => {
    evento.preventDefault();
    ejecutar();
  });
} else if (typeof require === 'undefined' || typeof module === 'undefined' || require.main === module) {
  // Modo Node.js: node script.js
  console.log(contarPalabras('Me gusta programar en JavaScript'));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { contarPalabras, mostrar, ejecutar };
}
