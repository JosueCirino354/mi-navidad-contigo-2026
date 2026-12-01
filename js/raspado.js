
/* ==========================================
   MI NAVIDAD CONTIGO 2026
   SISTEMA COMPLETO DE TARJETAS RASPADITAS
========================================== */

const CLAVE_DESCUBIERTAS = "navidadContigo2026_diasDescubiertos";

/* ==========================================
   LAS 24 SORPRESAS
   Los objetos físicos nunca se nombran aquí.
========================================== */

const sorpresas = {

    1: {
        titulo: "Una Navidad contigo",
        mensaje: "Hoy comienza una pequeña aventura, pero mi regalo más bonito sigue siendo tenerte en mi vida. Quiero que disfrutes cada detalle que preparé para ti. ❤️"
    },

    2: {
        titulo: "Un poquito de dulzura",
        mensaje: "Un pequeño antojito para endulzar el día de la persona que endulza mi vida. Espero que disfrutes este detallito tanto como yo disfruté preparándolo."
    },

    3: {
        titulo: "Un recuerdo nuestro",
        mensaje: "Si pudiera guardar un momento para siempre, elegiría uno en el que esté contigo. Porque mis recuerdos favoritos siempre tienen algo de ti."
    },

    4: {
        titulo: "Un detalle para ti",
        mensaje: "Un pequeño detalle para alguien que hace que hasta los días más sencillos sean especiales. Espero que te guste y que cada vez que lo uses recuerdes cuánto te quiero."
    },

    5: {
        titulo: "Cinco razones para amarte",
        mensaje: "Podría escribir mil razones, pero nunca serían suficientes para explicar cuánto te amo. Me encanta tu forma de ser, tu sonrisa, tu cariño, tu esencia y todo lo que eres."
    },

    6: {
        titulo: "Una sorpresa con ilusión",
        mensaje: "Porque nunca debemos perder esa ilusión de recibir una pequeña sorpresa y sonreír como niños. Quiero seguir compartiendo contigo esos momentos sencillos que hacen bonita la vida."
    },

    7: {
        titulo: "Para consentirte",
        mensaje: "Un detalle para recordarte lo hermosa y especial que eres. Me encanta verte feliz, cuidarte y encontrar pequeñas formas de sacarte una sonrisa."
    },

    8: {
        titulo: "Un mensaje inesperado",
        mensaje: "No necesitas una fecha especial para recordarte que eres alguien extraordinario para mí. Te pienso, te quiero y agradezco tenerte en mi vida."
    },

    9: {
        titulo: "Mi fotografía favorita",
        mensaje: "A veces una fotografía puede recordarme exactamente por qué sonrío tanto cuando pienso en ti. No importa cuántas veces la mire, siempre encuentro algo bonito."
    },

    10: {
        titulo: "Un detalle para consentirte",
        mensaje: "Quiero que tengas pequeños momentos para ti, para cuidarte y sentirte bonita. Porque mereces todo el cariño del mundo, empezando por el mío."
    },

    11: {
        titulo: "Un pedacito de magia",
        mensaje: "Hay personajes que nos recuerdan que el amor también significa aceptar, cuidar y elegir a alguien tal como es. Y yo te elegiría una y mil veces."
    },

    12: {
        titulo: "Una carta desde mi corazón",
        mensaje: "Hay sentimientos que no siempre sé expresar, pero que mi corazón nunca deja de sentir por ti. Quiero que sepas que eres una de las bendiciones más bonitas de mi vida."
    },

    13: {
        titulo: "Quiero cuidarte",
        mensaje: "Así como tú haces más bonitos mis días, yo quiero estar pendiente de los tuyos. Cuídate mucho, mi amor, porque tu bienestar también es importante para mí."
    },

    14: {
        titulo: "Nuestra pequeña historia",
        mensaje: "No son solamente fotografías, son pedacitos de una historia que quiero seguir construyendo contigo. Y todavía nos quedan muchísimos recuerdos por crear."
    },

    15: {
        titulo: "Un detalle especial",
        mensaje: "Me encanta verte feliz y cuidar esos pequeños detalles que te hacen única. Espero que esta sorpresa te recuerde que siempre pienso en ti."
    },

    16: {
        titulo: "Mi compañera favorita",
        mensaje: "La vida es mucho más divertida cuando tengo a mi compañera favorita a mi lado. Quiero seguir compartiendo risas, aventuras y momentos inolvidables contigo."
    },

    17: {
        titulo: "Te admiro",
        mensaje: "Admiro la mujer que eres, tus sueños, tu fortaleza y esa manera tan tuya de hacerme feliz. Nunca dejes de creer en ti, porque yo siempre creeré en ti."
    },

    18: {
        titulo: "Una pequeña sorpresa",
        mensaje: "Incluso en los momentos en que no pueda estar a tu lado, quiero que recuerdes que deseo verte bien, tranquila y segura. Siempre voy a querer cuidarte."
    },

    19: {
        titulo: "Algo que quiero decirte",
        mensaje: "Tengo algo especial preparado para ti. Muy pronto podrás escuchar y ver algo que hice pensando en ti. ❤️"
    },

    20: {
        titulo: "Quiero abrigarte",
        mensaje: "Si pudiera, te daría un abrazo calentito cada vez que sintieras frío. Mientras tanto, quiero que este pequeño detalle te acompañe y te recuerde cuánto te quiero."
    },

    21: {
        titulo: "Una melodía para nosotros",
        mensaje: "Hay canciones que nos hacen pensar en alguien especial. La nuestra tiene un significado que solamente nosotros conocemos. Pronto podrás escucharla aquí. ❤️"
    },

    22: {
        titulo: "Una promesa",
        mensaje: "No te prometo una vida perfecta, pero sí mi voluntad de construir una vida bonita contigo. Prometo seguir eligiéndote, cuidando lo nuestro y caminando a tu lado."
    },

    23: {
        titulo: "Ya casi llega Navidad",
        mensaje: "Mañana descubrirás una sorpresa muy especial. Pero antes quiero recordarte que una de las cosas más bonitas de mi vida es tenerte en ella. Te amo, mi amor."
    },

    24: {
        titulo: "Mi Navidad contigo",
        pasos: [
            {
                titulo: "Llegaste al último día ❤️",
                mensaje: "Llegamos al final de esta pequeña aventura. Cada sorpresa fue una forma de recordarte lo mucho que te amo. Pero todavía tengo algo más para ti..."
            },
            {
                titulo: "Hay cosas que no caben en una pantalla",
                mensaje: "Quiero entregarte algo personalmente, mirarte a los ojos y ver esa sonrisa que tanto me encanta. Porque hay detalles que merecen vivirse de cerca."
            },
            {
                titulo: "Tu regalo te espera 🎁",
                mensaje: "Feliz Navidad, mi amor. Tengo algo preparado para ti. Espero que lo recibas con la misma ilusión con la que preparé cada detalle. Gracias por ser mi regalo más bonito. Te amo. ❤️"
            }
        ]
    }

};


/* ==========================================
   GUARDAR Y LEER LAS SORPRESAS DESCUBIERTAS
========================================== */

function obtenerDiasDescubiertos() {

    try {

        const guardados = localStorage.getItem(CLAVE_DESCUBIERTAS);

        return guardados ? JSON.parse(guardados) : [];

    } catch (error) {

        console.error("Error al leer el progreso:", error);
        return [];

    }

}


function tarjetaEstaDescubierta(numero) {

    return obtenerDiasDescubiertos().includes(numero);

}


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

        console.error("No se pudo guardar el progreso:", error);

    }

}


/* ==========================================
   ELEMENTOS DE LA PÁGINA
========================================== */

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

let pasoFinalActual = 0;


/* ==========================================
   BOTÓN CONTINUAR DEL DÍA 24
========================================== */

let botonContinuar = document.getElementById("boton-continuar-final");

function crearBotonContinuar() {

    if (botonContinuar) {
        return;
    }

    botonContinuar = document.createElement("button");

    botonContinuar.id = "boton-continuar-final";
    botonContinuar.type = "button";
    botonContinuar.className = "boton-continuar-final";

    botonContinuar.style.display = "block";
    botonContinuar.style.margin = "22px auto 10px";
    botonContinuar.style.padding = "12px 28px";
    botonContinuar.style.border = "none";
    botonContinuar.style.borderRadius = "30px";
    botonContinuar.style.background = "#8060a8";
    botonContinuar.style.color = "#ffffff";
    botonContinuar.style.fontSize = "15px";
    botonContinuar.style.fontWeight = "bold";
    botonContinuar.style.cursor = "pointer";

    contenidoSorpresa.appendChild(botonContinuar);

}


/* ==========================================
   MOSTRAR CADA MOMENTO DEL DÍA 24
========================================== */

function mostrarPasoFinal() {

    const sorpresa = sorpresas[24];

    const paso = sorpresa.pasos[pasoFinalActual];

    tituloMensaje.textContent = paso.titulo;
    textoSorpresa.textContent = paso.mensaje;

    crearBotonContinuar();

    if (pasoFinalActual === sorpresa.pasos.length - 1) {

        botonContinuar.textContent = "Finalizar ❤️";

    } else {

        botonContinuar.textContent = "Continuar";

    }

    botonContinuar.onclick = function () {

        if (pasoFinalActual < sorpresa.pasos.length - 1) {

            pasoFinalActual++;

            mostrarPasoFinal();

        } else {

            cerrarTarjetaRaspado();

        }

    };

}


/* ==========================================
   MOSTRAR EL PREMIO DESCUBIERTO
========================================== */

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

    if (numeroActual === 24 && sorpresa.pasos) {

        pasoFinalActual = 0;

        mostrarPasoFinal();

        notaModal.textContent =
            "Una Navidad preparada con todo mi amor. ❤️";

    } else {

        tituloMensaje.textContent = sorpresa.titulo;
        textoSorpresa.textContent = sorpresa.mensaje;

        if (botonContinuar) {
            botonContinuar.hidden = true;
        }

        notaModal.textContent =
            "Esta sorpresa ya es tuya. Puedes volver a verla cuando quieras. ❤️";

    }

    if (window.mostrarCalendario) {
        window.mostrarCalendario();
    }

}


/* ==========================================
   PREPARAR LA TARJETA RASPADITA
========================================== */

function prepararCanvas() {

    const rectangulo = canvasRaspado.getBoundingClientRect();

    const ancho = rectangulo.width;
    const alto = rectangulo.height;

    if (!ancho || !alto) {
        return;
    }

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

    // Fondo lila escarchado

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

    contextoRaspado.fillRect(
        0,
        0,
        ancho,
        alto
    );

    // Pequeños destellos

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


/* ==========================================
   POSICIÓN DEL DEDO O MOUSE
========================================== */

function obtenerPosicion(evento) {

    const rectangulo = canvasRaspado.getBoundingClientRect();

    return {
        x: evento.clientX - rectangulo.left,
        y: evento.clientY - rectangulo.top
    };

}


/* ==========================================
   BORRAR LA ESCARCHA
========================================== */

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


/* ==========================================
   CALCULAR EL PORCENTAJE RASPADO
========================================== */

function calcularPorcentajeRaspado() {

    const ancho = canvasRaspado.width;
    const alto = canvasRaspado.height;

    const columnas = 30;
    const filas = 30;

    const datos = contextoRaspado.getImageData(
        0,
        0,
        ancho,
        alto
    ).data;

    let transparentes = 0;
    let total = 0;

    for (let fila = 0; fila < filas; fila++) {

        for (let columna = 0; columna < columnas; columna++) {

            const x = Math.min(
                ancho - 1,
                Math.floor((columna + 0.5) * ancho / columnas)
            );

            const y = Math.min(
                alto - 1,
                Math.floor((fila + 0.5) * alto / filas)
            );

            const posicion = (y * ancho + x) * 4;

            if (datos[posicion + 3] < 100) {
                transparentes++;
            }

            total++;

        }

    }

    return transparentes / total;

}


/* ==========================================
   COMPROBAR SI YA SE RASPÓ SUFICIENTE
========================================== */

function comprobarRaspado() {

    if (raspadoTerminado || !contextoRaspado) {
        return;
    }

    const porcentaje = calcularPorcentajeRaspado();

    if (porcentaje >= 0.60) {
        mostrarContenidoSorpresa();
    }

}


/* ==========================================
   EVENTOS DEL MOUSE Y PANTALLA TÁCTIL
========================================== */

canvasRaspado.addEventListener("pointerdown", function (evento) {

    if (raspadoTerminado) {
        return;
    }

    evento.preventDefault();

    estaRaspando = true;

    canvasRaspado.setPointerCapture(evento.pointerId);

    const posicion = obtenerPosicion(evento);

    borrarEscarcha(posicion.x, posicion.y);

});


canvasRaspado.addEventListener("pointermove", function (evento) {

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


/* ==========================================
   ABRIR UNA TARJETA
========================================== */

function abrirTarjetaRaspado(numero) {

    const sorpresa = sorpresas[numero];

    if (!sorpresa || !modalRaspado) {
        return;
    }

    numeroActual = numero;

    raspadoTerminado = false;
    estaRaspando = false;

    pasoFinalActual = 0;

    tituloSorpresa.textContent =
        "Día " + String(numero).padStart(2, "0");

    modalRaspado.classList.add("modal-visible");

    modalRaspado.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-abierto");

    contenidoSorpresa.hidden = true;

    instruccionRaspado.hidden = false;

    zonaRaspado.hidden = false;

    canvasRaspado.style.opacity = "1";
    canvasRaspado.style.pointerEvents = "auto";

    if (botonContinuar) {
        botonContinuar.hidden = true;
    }

    notaModal.textContent =
        "Cada día tiene un detalle preparado especialmente para ti.";

    if (tarjetaEstaDescubierta(numero)) {

        // Mostrar nuevamente una sorpresa ya descubierta

        mostrarContenidoSorpresa();

    } else {

        requestAnimationFrame(function () {
            prepararCanvas();
        });

    }

}


/* ==========================================
   CERRAR LA VENTANA
========================================== */

function cerrarTarjetaRaspado() {

    modalRaspado.classList.remove("modal-visible");

    modalRaspado.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-abierto");

    estaRaspando = false;

    numeroActual = null;

}


/* ==========================================
   BOTÓN DE CERRAR
========================================== */

if (cerrarModal) {

    cerrarModal.addEventListener("click", cerrarTarjetaRaspado);

}


/* ==========================================
   CERRAR AL PULSAR FUERA DE LA TARJETA
========================================== */

modalRaspado.addEventListener("click", function (evento) {

    if (evento.target === modalRaspado) {
        cerrarTarjetaRaspado();
    }

});


/* ==========================================
   CERRAR CON LA TECLA ESCAPE
========================================== */

document.addEventListener("keydown", function (evento) {

    if (
        evento.key === "Escape" &&
        modalRaspado.classList.contains("modal-visible")
    ) {

        cerrarTarjetaRaspado();

    }

});


/* ==========================================
   EXPONER FUNCIONES AL CALENDARIO
========================================== */

window.abrirTarjetaRaspado = abrirTarjetaRaspado;

window.tarjetaEstaDescubierta = tarjetaEstaDescubierta;

