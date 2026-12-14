'use strict';

// Plantilla HTML multilínea simulando la ficha de un producto
let inputHtml = `<!DOCTYPE html>
<html>
    <head></head>
    <body>
        <p>Web de viajes</p>
        <div class="product">
        <div class="imagen">
            <img src="beach.jpg"/>
        </div>
        <div class="content">
            <p class="title">vacaciones en la playa</p>
            <p class="desc">para dos personas con pension completa</p>
            <p class="price">165&euro; por noche/persona</p>
        </div>
        </div>
    </body>
</html>`;

/** Clase encargada de extraer un fragmento de HTML mediante un patrón RegExp. */
class Extractor {
    #value;

    constructor(html, pattern) {
        this.#value = this.#extract(html, pattern);
    }

    // Getter público para acceder al valor privado extraído
    get value() {
        return
    }

    // Método privado (#) que ejecuta la expresión regular y devuelve el primer grupo
    #extract(html, pattern) {
        let capture = pattern.exec(html);
        return capture[1];
    }
}

/** Modelo Product con propiedades privadas y getters de solo lectura. */
class Product {
    #title;
    #image;

    constructor(title, image) {
        this.#title = title;
        this.#image = image;
    }

    get title() {
        return this.#title;
    }

    get image() {
        return this.#image;
    }
}

// Instanciamos Extractor buscando el atributo src de la etiqueta <img>
let image = new Extractor(inputHtml, new RegExp(/<img src="(?<image>.*)"\/>/));

console.log(image);
