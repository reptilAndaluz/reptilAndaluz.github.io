'use strict';

/**
 * Utilidades compartidas entre los 21 ejercicios de DWECL.
 * Compatible con navegador (window.DweclUtils) y Node/Jest (module.exports).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.DweclUtils = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  /** Crea la función de salida segura en DOM (textContent) o por consola en Node. */
  function crearMostrar(salida) {
    return function mostrar(texto) {
      if (salida) {
        salida.textContent = texto; // textContent evita inyección de HTML (XSS)
      } else {
        console.log(texto);
      }
    };
  }

  /** Convierte una cadena separada por comas en un array de números. */
  function leerNumeros(texto) {
    return texto
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '')
      .map(Number);
  }

  /** Verifica que la lista no esté vacía y que todos sus elementos sean finitos. */
  function sonValidos(lista) {
    return lista.length > 0 && lista.every(Number.isFinite);
  }

  return { crearMostrar, leerNumeros, sonValidos };
});
