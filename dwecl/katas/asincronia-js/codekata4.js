'use strict'

// Lista de frutas a recorrer secuencialmente
let fruits = ["orange", "lemon", "grape"];

// Conjunto Set de opciones válidas para búsqueda rápida con has()
let myOptions = new Set(["watermelon", "banana"]);

// Recorremos el array; si hay coincidencia en el Set se detiene con break, si no continúa
for(let elem of fruits){
    if(myOptions.has(elem)){
        console.log(elem);
        break;
    }else{
        console.log(elem);
        continue;
    }
}