function medirTiempo(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        const startTime = performance.now();
        const result = originalMethod.apply(this, args);
        const endTime = performance.now();
        console.log(`La función ${propertyKey} tardó ${endTime - startTime} ms en ejecutarse.`);
        return result;
    };
    return descriptor;
}

class Calculadora {
    sumar(a, b) {
        return a + b;
    }

    restar(b,a){
        return b - a;
    }
}

const descriptor = Object.getOwnPropertyDescriptor(Calculadora.prototype, 'sumar');
medirTiempo(Calculadora.prototype, 'sumar', descriptor);
Object.defineProperty(Calculadora.prototype, 'sumar', descriptor);

descriptor = Object.getOwnPropertyDescriptor(Calculadora.prototype, 'sumar');
medirTiempo(Calculadora.prototype, 'sumar', descriptor);
Object.defineProperty(Calculadora.prototype, 'sumar', descriptor);

const calculadora = new Calculadora();
const resultado = calculadora.sumar(5, 3);
console.log(`Resultado: ${resultado}`);