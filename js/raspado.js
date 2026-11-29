
/* ==========================================
   MI NAVIDAD CONTIGO 2026
   SISTEMA DE TARJETAS DE RASPADO
========================================== */

const CLAVE_DESCUBIERTAS = "navidadContigo2026_diasDescubiertos";


// Contenido inicial de las 24 sorpresas
// Después podremos incorporar fotos, canciones,
// videos, GIF y otros regalos.

const sorpresas = {

    1: {
        titulo: "Un diciembre contigo",
        mensaje: "Comienza nuestro pequeño viaje navideño. Quiero que sepas que cada día a tu lado es un regalo que agradezco con todo mi corazón."
    },

    2: {
        titulo: "Mi lugar favorito",
        mensaje: "No importa dónde estemos. Si estoy contigo, siento que estoy exactamente donde quiero estar."
    },

    3: {
        titulo: "Tu sonrisa",
        mensaje: "Tu sonrisa tiene esa magia que puede cambiar mi día entero. Nunca quiero dejar de verla."
    },

    4: {
        titulo: "Un abrazo para ti",
        mensaje: "Hoy te regalo un abrazo enorme, de esos que duran mucho y hacen que el mundo se sienta un poquito más bonito."
    },

    5: {
        titulo: "Mi casualidad favorita",
        mensaje: "Entre tantas personas y tantos caminos, encontrarte ha sido una de las cosas más bonitas que me han pasado."
    },

    6: {
        titulo: "Gracias por existir",
        mensaje: "Gracias por tu cariño, por tu paciencia, por tus detalles y por cada momento que compartimos."
    },

    7: {
        titulo: "Un pensamiento",
        mensaje: "A veces estoy haciendo cualquier cosa y, de repente, apareces en mis pensamientos. Así de presente estás en mi vida."
    },

    8: {
        titulo: "Mi alegría",
        mensaje: "Me encanta compartir contigo las cosas grandes, pero también esos momentos pequeños que terminan convirtiéndose en recuerdos especiales."
    },

    9: {
        titulo: "Una promesa",
        mensaje: "Quiero seguir eligiéndote, cuidando lo nuestro y aprendiendo cada día a construir algo bonito a tu lado."
    },

    10: {
        titulo: "Mi persona especial",
        mensaje: "No necesito que todos los días sean perfectos. Me basta con que podamos compartirlos, apoyarnos y seguir creciendo juntos."
    },

    11: {
        titulo: "Un deseo",
        mensaje: "Deseo que nunca nos falten motivos para reír, sueños por cumplir y ganas de tomarnos de la mano."
    },

    12: {
        titulo: "Nuestro pequeño mundo",
        mensaje: "Me gusta ese mundo que construimos con nuestras conversaciones, nuestras bromas y nuestros momentos juntos."
    },

    13: {
        titulo: "Eres importante",
        mensaje: "Quiero que nunca dudes de lo importante que eres para mí. Tu presencia hace que mi vida tenga momentos mucho más bonitos."
    },

    14: {
        titulo: "Un recuerdo",
        mensaje: "Si pudiera guardar algunos momentos en un frasquito para volver a vivirlos, muchos de ellos serían contigo."
    },

    15: {
        titulo: "Mi compañera",
        mensaje: "Quiero estar para celebrar tus logros, acompañarte en los días difíciles y recordarte siempre lo valiosa que eres."
    },

    16: {
        titulo: "Una Navidad especial",
        mensaje: "Esta Navidad tiene algo diferente: la ilusión de compartir contigo un detalle preparado con mucho amor."
    },

    17: {
        titulo: "Mi elección",
        mensaje: "Entre todos los planes que puedo imaginar para mi futuro, hay uno que me hace especialmente feliz: seguir construyéndolo contigo."
    },

    18: {
        titulo: "Te admiro",
        mensaje: "Admiro tu forma de ser, tus esfuerzos, tus sueños y todas esas cosas que te hacen ser tú."
    },

    19: {
        titulo: "Un beso",
        mensaje: "Te mando un beso de esos que llevan cariño, ternura y todas las palabras bonitas que a veces no me alcanzan para decirte."
    },

    20: {
        titulo: "Mi regalo",
        mensaje: "Quizás no pueda envolverte todas las cosas bonitas que deseo darte, pero sí puedo ofrecerte mi cariño y mis ganas de compartir la vida contigo."
    },

    21: {
        titulo: "Siempre nosotros",
        mensaje: "Quiero que sigamos creando historias, superando dificultades y encontrando nuevas razones para estar felices juntos."
    },

    22: {
        titulo: "Mi deseo de Navidad",
        mensaje: "Mi deseo es que la vida nos permita compartir muchísimas Navidades más, llenas de amor, tranquilidad y momentos inolvidables."
    },

    23: {
        titulo: "Casi Navidad",
        mensaje: "Ya casi llega Navidad, y quiero que recuerdes que una de las cosas más bonitas de mi vida es tenerte en ella."
    },

    24: {
        titulo: "Mi Navidad contigo",
        mensaje: "Mi regalo más bonito es poder compartir mi vida contigo. Gracias por estos momentos, por tu amor y por formar parte de mi historia. Te amaré toda la vida. ❤️"
    }

};


// Leer los días guardados
function obtenerDiasDescubiertos() {

    try {
        const guardados = localStorage.getItem(CLAVE_DESCUBIERTAS);

        return guardados ? JSON.parse(guardados) : [];

    } catch (error) {
        console.error("No se pudieron leer los días guardados.", error);
        return [];
    }

}


// Comprobar si una tarjeta ya fue descubierta
function tarjetaEstaDescubierta(numero) {
    return obtenerDiasDescubiertos().includes(numero);
}


// Guardar una tarjeta descubierta
function guardarDiaDescubierto(numero) {

    const dias = obtenerDiasDescubiertos();

    if (!dias.includes(numero)) {
        dias.push(numero);
    }

    try {
        localStorage.setItem(
            CLAVE_DESCUBIERTAS,
            JSON.stringify(dias)
        );
    } catch (error) {
        console.error("No se pudo guardar el progreso.", error);
    }

}


// Elementos de la ventana
const modalRaspado = document.getElementById("modal-raspado");
const cerrarModal = document.getElementById("cerrar-modal");

const canvasRaspado = document.getElementById("canvas-raspado");
const zonaRaspado = document.getElementById("zona-raspado");

const tituloSorpresa = document.getElementById("titulo-sorpresa");
const instruccionRaspado = document.getElementById("instruccion-raspado");

const contenidoSorpresa = document.getElementById("contenido-sorpresa");
const tituloMensaje = document.getElementById("titulo-mensaje");
const textoSorpresa = document.getElementById("texto-sorpresa");

const notaModal = document.getElementById("nota-modal");

let contextoRaspado = null;
let numeroActual = null;
let estaRaspando = false;
let raspadoTerminado = false;


// Mostrar el contenido de la sorpresa
function mostrarContenidoSorpresa() {

    const sorpresa = sorpresas[numeroActual];

    if (!sorpresa) {
        return;
    }

    raspadoTerminado = true;

    guardarDiaDescubierto(numeroActual);

    canvasRaspado.style.opacity = "0";
    canvasRaspado.style.pointerEvents = "none";

    contenidoSorpresa.hidden = false;
    zonaRaspado.hidden = true;

    instruccionRaspado.hidden = true;

    tituloMensaje.textContent = sorpresa.titulo;
    textoSorpresa.textContent = sorpresa.mensaje;

    notaModal.textContent = "Esta sorpresa ya es tuya. Puedes volver a verla cuando quieras. ❤️";

    if (window.mostrarCalendario) {
        window.mostrarCalendario();
    }

}


// Preparar la superficie de raspado
function prepararCanvas() {

    const rectangulo = canvasRaspado.getBoundingClientRect();

    const ancho = rectangulo.width;
    const alto = rectangulo.height;

    const escala = Math.max(1, window.devicePixelRatio || 1);

    canvasRaspado.width = Math.round(ancho * escala);
    canvasRaspado.height = Math.round(alto * escala);

    contextoRaspado = canvasRaspado.getContext("2d", {
        willReadFrequently: true
    });

    contextoRaspado.setTransform(
        escala,
        0,
        0,
        escala,
        0,
        0
    );

    // Fondo escarchado
    const degradado = contextoRaspado.createLinearGradient(
        0,
        0,
        ancho,
        alto
    );

    degradado.addColorStop(0, "#f4eaff");
    degradado.addColorStop(0.45, "#cdb9e7");
    degradado.addColorStop(1, "#eee6fa");

    contextoRaspado.fillStyle = degradado;
    contextoRaspado.fillRect(0, 0, ancho, alto);

    // Destellos decorativos
    for (let i = 0; i < 90; i++) {

        const x = Math.random() * ancho;
        const y = Math.random() * alto;
        const radio = Math.random() * 1.8 + 0.5;

        contextoRaspado.beginPath();

        contextoRaspado.arc(
            x,
            y,
            radio,
            0,
            Math.PI * 2
        );

        contextoRaspado.fillStyle =
            i % 2 === 0
                ? "rgba(255,255,255,0.85)"
                : "rgba(255,255,255,0.45)";

        contextoRaspado.fill();
    }

    // Texto de la tarjeta
    contextoRaspado.globalCompositeOperation = "source-over";

    contextoRaspado.textAlign = "center";
    contextoRaspado.textBaseline = "middle";

    contextoRaspado.fillStyle = "#674583";
    contextoRaspado.font = "bold 20px Georgia";

    contextoRaspado.fillText(
        "RASPA AQUÍ",
        ancho / 2,
        alto / 2 - 10
    );

    contextoRaspado.font = "15px Georgia";

    contextoRaspado.fillStyle = "#8060a8";

    contextoRaspado.fillText(
        "Una sorpresa te espera ❤️",
        ancho / 2,
        alto / 2 + 20
    );

    contextoRaspado.globalCompositeOperation = "destination-out";

}


// Obtener posición del puntero
function obtenerPosicion(evento) {

    const rectangulo = canvasRaspado.getBoundingClientRect();

    return {
        x: evento.clientX - rectangulo.left,
        y: evento.clientY - rectangulo.top
    };

}


// Borrar la escarcha
function borrarEscarcha(x, y) {

    if (!contextoRaspado || raspadoTerminado) {
        return;
    }

    contextoRaspado.globalCompositeOperation = "destination-out";

    contextoRaspado.beginPath();

    contextoRaspado.arc(
        x,
        y,
        27,
        0,
        Math.PI * 2
    );

    contextoRaspado.fill();

}


// Medir qué porcentaje se ha raspado
function calcularPorcentajeRaspado() {

    const ancho = canvasRaspado.clientWidth;
    const alto = canvasRaspado.clientHeight;

    const columnas = 30;
    const filas = 30;

    let transparentes = 0;
    let total = 0;

    for (let fila = 0; fila < filas; fila++) {

        for (let columna = 0; columna < columnas; columna++) {

            const x = Math.floor(
                (columna + 0.5) * ancho / columnas
            );

            const y = Math.floor(
                (fila + 0.5) * alto / filas
            );

            const pixel = contextoRaspado.getImageData(
                x * canvasRaspado.width / ancho,
                y * canvasRaspado.height / alto,
                1,
                1
            ).data;

            if (pixel[3] < 100) {
                transparentes++;
            }

            total++;
        }
    }

    return transparentes / total;
}


// Comprobar si se ha raspado suficiente
function comprobarRaspado() {

    if (raspadoTerminado) {
        return;
    }

    const porcentaje = calcularPorcentajeRaspado();

    if (porcentaje >= 0.60) {
        mostrarContenidoSorpresa();
    }

}


// Eventos del mouse y del dedo
canvasRaspado.addEventListener("pointerdown", (evento) => {

    if (raspadoTerminado) {
        return;
    }

    evento.preventDefault();

    estaRaspando = true;

    canvasRaspado.setPointerCapture(evento.pointerId);

    const posicion = obtenerPosicion(evento);

    borrarEscarcha(posicion.x, posicion.y);

});


canvasRaspado.addEventListener("pointermove", (evento) => {

    if (!estaRaspando || raspadoTerminado) {
        return;
    }

    evento.preventDefault();

    const posicion = obtenerPosicion(evento);

    borrarEscarcha(posicion.x, posicion.y);

});


function terminarRaspado() {

    if (!estaRaspando) {
        return;
    }

    estaRaspando = false;

    comprobarRaspado();

}


canvasRaspado.addEventListener("pointerup", terminarRaspado);

canvasRaspado.addEventListener("pointercancel", terminarRaspado);

canvasRaspado.addEventListener("lostpointercapture", terminarRaspado);


// Abrir una tarjeta
function abrirTarjetaRaspado(numero) {

    numeroActual = numero;
    raspadoTerminado = false;
    estaRaspando = false;

    const sorpresa = sorpresas[numero];

    if (!sorpresa || !modalRaspado) {
        return;
    }

    tituloSorpresa.textContent = "Día " +
        String(numero).padStart(2, "0");

    modalRaspado.classList.add("modal-visible");

    modalRaspado.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-abierto");

    contenidoSorpresa.hidden = true;

    instruccionRaspado.hidden = false;

    zonaRaspado.hidden = false;

    canvasRaspado.style.opacity = "1";
    canvasRaspado.style.pointerEvents = "auto";

    if (tarjetaEstaDescubierta(numero)) {

        // Ya fue descubierta anteriormente
        mostrarContenidoSorpresa();

    } else {

        notaModal.textContent =
            "Cada día tiene un detalle preparado especialmente para ti.";

        requestAnimationFrame(() => {
            prepararCanvas();
        });

    }

}


// Cerrar la ventana
function cerrarTarjetaRaspado() {

    modalRaspado.classList.remove("modal-visible");

    modalRaspado.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-abierto");

    estaRaspando = false;

    numeroActual = null;

}


// Botón de cerrar
cerrarModal.addEventListener("click", cerrarTarjetaRaspado);


// Cerrar al pulsar fuera de la tarjeta
modalRaspado.addEventListener("click", (evento) => {

    if (evento.target === modalRaspado) {
        cerrarTarjetaRaspado();
    }

});


// Cerrar con Escape
document.addEventListener("keydown", (evento) => {

    if (
        evento.key === "Escape" &&
        modalRaspado.classList.contains("modal-visible")
    ) {
        cerrarTarjetaRaspado();
    }

});


// Exponer funciones al calendario
window.abrirTarjetaRaspado = abrirTarjetaRaspado;
window.tarjetaEstaDescubierta = tarjetaEstaDescubierta;
