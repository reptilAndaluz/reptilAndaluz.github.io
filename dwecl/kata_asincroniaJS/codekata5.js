'use strict'

/** Función generadora que produce 'attemps' números enteros aleatorios entre 0 y 90. */
function* extractNumber(attemps){
    for(let i= 0; i< attemps; i++){
        yield Math.floor(Math.random() * 91);
    }
}

let cpu = 0;

let player = 0;

//Tiradas CPU: consume dos valores del generador con next().value

let cpuGenerator = extractNumber(2);
cpu += cpuGenerator.next().value;
cpu += cpuGenerator.next().value;

//Tiradas player: consume otros dos valores independientes

let playerGenerator= extractNumber(2);
player += playerGenerator.next().value;
player += playerGenerator.next().value;

console.log("CPU: " + cpu);


// Determina el ganador comparando ambas puntuaciones mediante operador ternario
console.log((cpu > player) ? "CPU WIN": "PLAYER WIN");


