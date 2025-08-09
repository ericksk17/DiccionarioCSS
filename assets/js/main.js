// Este código se ejecutará cuando la página termine de cargar
document.addEventListener("DOMContentLoaded", function () {
    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("messagesInput"); // corregido el ID
    const messages = document.getElementById("messages");

    // Diccionario con propiedades CSS
    const propiedadesCSS = {
        color: "La propiedad 'color' cambia el color del texto.",
        margin: "La propiedad 'margin' agrega espacio/margen alrededor de un elemento.",
        padding: "La propiedad 'padding' agrega espacio dentro de un elemento.",
        display: "La propiedad 'display' define cómo se muestra un elemento (block, inline, flex, etc.).",
        background: "La propiedad 'background' permite establecer el color o imagen de fondo de un elemento.",
        border: "La propiedad 'border' define el borde de un elemento (ancho, estilo y color).",
        width: "La propiedad 'width' establece el ancho de un elemento.",
        height: "La propiedad 'height' establece la altura de un elemento.",
        fontSize: "La propiedad 'font-size' cambia el tamaño del texto.",
        textAlign: "La propiedad 'text-align' alinea el texto (izquierda, derecha, centro, justificado)."
    };

    // Función que permite agregar el mensaje al chat
    function agregarMensaje(texto, clases = "") {
        const msg = document.createElement("div");
        msg.classList.add("message", "user");
        if (clases) msg.classList.add(clases);
        msg.textContent = texto;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    }

    // Función que analiza lo que escribió el usuario y genera una respuesta
    function analizarMensaje(texto) {
        const textoRecibido = texto.toLowerCase();
        for (const propiedad in propiedadesCSS) {
            if (textoRecibido.includes(propiedad.toLowerCase())) {
                return propiedadesCSS[propiedad];
            }
        }
        return "La propiedad no se encuentra en el diccionario CSS.";
    }

    // Función para enviar el mensaje
    function enviarMensaje() {
        const texto = input.value.trim();
        if (texto === "") return;

        agregarMensaje(texto, "usuario");
        input.value = "";
        input.focus();

        // Esperar 0.5 segundos antes de mostrar la respuesta del bot
        setTimeout(function () {
            const respuesta = analizarMensaje(texto);
            agregarMensaje(respuesta, "bot");
        }, 500);
    }

    // Capturar eventos
    sendBtn.addEventListener("click", enviarMensaje);
    input.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            enviarMensaje();
        }
    });
});
