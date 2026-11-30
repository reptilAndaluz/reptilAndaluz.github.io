'use strict';

// Asociamos el evento click del botón .request para lanzar la petición AJAX
document.querySelector(".request").addEventListener("click", event => {
    let request = requestActivity();
});

/** Realiza una petición GET asíncrona mediante XMLHttpRequest a Bored API. */
function requestActivity() {
    const url = "https://boredapi.com";
    const http = new XMLHttpRequest();

    http.open("GET", url);

    // Escuchamos los cambios de estado; readyState 4 + status 200 indica respuesta completa y correcta
    http.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            insertOutputResponse(this.response);
        }
    }

    http.send();
}

/** Parsea el JSON recibido e inserta dinámicamente los nodos HTML dentro de .activity. */
function insertOutputResponse(response) {
    let decodedResponse = JSON.parse(response);
    let container = document.querySelector(".activity");

    // Limpiamos el contenedor antes de renderizar la nueva actividad
    container.innerHTML = "";

    let activity = document.createElement("h4");
    activity.append(decodedResponse.activity);
    container.append(activity);

    let link = document.createElement("a");
    link.href = decodedResponse.link;
    link.text = decodedResponse.link;
    link.target = "_blank";
    container.append(link);

    let type = document.createElement("p");
    type.append(decodedResponse.type);
    container.append(type);

}
