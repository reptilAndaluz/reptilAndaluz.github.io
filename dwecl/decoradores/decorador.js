'use strict';

/**
 * Decorador manual para medir el tiempo de ejecución de un método.
 * En JavaScript estándar (sin transpilador TypeScript/Babel) se aplica sobre el descriptor.
 */
function medirTiempo(target, propertyKey, descriptor) {
    // Guardamos la referencia al método original antes de envolverlo
    const originalMethod = descriptor.value;

    // Sustituimos el método manteniendo contexto (this) y argumentos (...args)
    descriptor.value = function (...args) {
        const startTime = performance.now();
        const result = originalMethod.apply(this, args);
        const endTime = performance.now();
        console.log(`La función ${propertyKey} tardó ${endTime - startTime} ms en ejecutarse.`);
        return result;
    };

    return descriptor;
}

/** Clase Calculadora de ejemplo sobre la que aplicaremos el decorador. */
class Calculadora {
    sumar(a, b) {
        return a + b;
    }
}

// Aplicamos el decorador manualmente usando el descriptor de propiedad del prototipo
const descriptor = Object.getOwnPropertyDescriptor(Calculadora.prototype, 'sumar');
medirTiempo(Calculadora.prototype, 'sumar', descriptor);
Object.defineProperty(Calculadora.prototype, 'sumar', descriptor);

// Probamos el método ya decorado en una instancia de Calculadora
const calculadora = new Calculadora();
const resultado = calculadora.sumar(5, 3);
console.log(`Resultado: ${resultado}`);