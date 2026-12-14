'use strict'

// Cadena HTML de ejemplo sobre la que aplicar expresiones regulares
let html = "<html><body><h1 class=\"h1 font text\">Formación técnica</h1></body></html>"

// Expresión regular con grupo de captura nombrado (?<texto>...) para extraer el título
let expression = new RegExp(/<h1.*class=".*">(?<texto>.*)<\/h1>/);
let result = expression.exec(html);

console.log(result.groups.texto);

// Expresión regular para validar teléfonos españoles (+34 seguido de 3 bloques de 3 dígitos)
let phone = new RegExp(/\+34\s?([0-9]{3})\s?([0-9]{3})\s?([0-9]{3})\s?/);

let isValid = phone.exec("+34 600 123 456");

// Comprobamos si hubo coincidencia devolviendo un booleano
console.log(isValid !== null);