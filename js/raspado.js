// ============================================
// MI NAVIDAD CONTIGO 2026
// Tarjetas de raspado, fotografías y video
// ============================================

const sorpresas = {
    1: {
        titulo: "Un comienzo bonito ❤️",
        mensaje: "Quiero que este primer día te recuerde algo: desde que llegaste a mi vida, muchas cosas se sienten más bonitas. Gracias por existir y por hacerme tan feliz."
    },
    2: {
        titulo: "Un detalle para ti 🎁",
        mensaje: "Hoy tienes un pequeño detalle preparado con mucho cariño. Porque hasta las cosas más sencillas se vuelven especiales cuando pienso en ti."
    },
    3: {
        titulo: "Un recuerdo nuestro 📸",
        mensaje: "Si pudiera guardar un instante para volver a vivirlo una y otra vez, elegiría muchos de los momentos que he compartido contigo. Esta fotografía es uno de mis recuerdos favoritos.",
        imagen: "assets/images/foto-dia-3.jpg"
    },
    4: {
        titulo: "Algo bonito para ti 💜",
        mensaje: "Vi este pequeño detalle y pensé en ti. Me encanta encontrar cositas que puedan sacarte una sonrisa, porque tu felicidad también es parte de la mía."
    },
    5: {
        titulo: "Una verdad sobre ti ✨",
        mensaje: "Eres tan encantadora que incluso en los días difíciles donde no nos llevamos bien te sigo eligiendo, porque aún ahí quiero seguir contigo, eligiendote, porque en lugar de fingir ser alguien más, eres tú misma."
    },
    6: {
        titulo: "Una pequeña sorpresa 🎁",
        mensaje: "Hoy quiero regalarte un poquito de esa ilusión que se siente al abrir algo sin saber exactamente qué encontrarás. Espero que te guste tanto como a mí me gustó prepararlo."
    },
    7: {
        titulo: "Pensando en ti 💗",
        mensaje: "Me gusta cuidar de ti, estar pendiente de tus pequeños detalles y encontrar maneras de demostrarte cuánto me importas. Nunca olvides lo valiosa que eres para mí."
    },
    8: {
        titulo: "Un mensaje de corazón 💌",
        mensaje: "Si alguna vez dudas de lo mucho que te amo, recuerda que te elijo incluso en los días complicados. No quiero solamente los momentos bonitos; quiero construir contigo una historia de verdad."
    },
    9: {
        titulo: "La protagonista de mi corazón 📸",
        mensaje: "Podría mirar esta fotografía muchas veces y seguir encontrando algo que me encanta de ti. Es mi favorita. ❤️",
        imagen: "assets/images/foto-dia-9.jpg"
    },
    10: {
        titulo: "Un detalle escogido para ti 🎁",
        mensaje: "No es necesario que sea una ocasión especial para consentirte. Me gusta pensar en esas pequeñas cosas que pueden hacerte sonreír y recordarte cuánto te quiero."
    },
    11: {
        titulo: "Un pedacito de ternura 💜",
        mensaje: "Quiero que nunca pierdas esa parte tan bonita de ti: tu alegría, tus gustos, tus ocurrencias y esa manera tan especial de ser. Me encanta descubrir cada día algo nuevo de ti."
    },
    12: {
        titulo: "La mitad de nuestro camino navideño 🎄",
        mensaje: "Ya llegamos a la mitad de estas sorpresas. Y si algo tengo claro es que no necesito una Navidad perfecta: me basta con tener la oportunidad de compartir contigo momentos."
    },
    13: {
        titulo: "Hoy también te consiento 🌷",
        mensaje: "Preparé algo pensando en ti. Ojalá cada pequeño detalle de estos días te haga sentir lo importante que eres en mi vida."
    },
    14: {
        titulo: "Nuestra pequeña historia 📸",
        mensaje: "Cada fotografía guarda un pedacito de nuestra historia. Algunas veces recuerdo estos momentos y sonrío sin darme cuenta. Qué bonito es tener recuerdos contigo y todavía más bonito saber que nos faltan muchos por crear.",
        imagen: "assets/images/collage-dia-14.jpg"
    },
    15: {
        titulo: "Una razón para sonreír 💗",
        mensaje: "No sé cuántas veces te lo he dicho, pero quiero seguir recordándotelo: me siento afortunado de tenerte en mi vida. Gracias por cada sonrisa, cada abrazo y cada momento."
    },
    16: {
        titulo: "Un momento para compartir 🎲",
        mensaje: "Hoy la sorpresa es una invitación a compartir algo diferente. Quiero reír contigo, jugar contigo, molestarnos un poquito y disfrutar de esos momentos sencillos que terminan siendo inolvidables."
    },
    17: {
        titulo: "Mi lugar favorito ❤️",
        mensaje: "No importa tanto el lugar al que vayamos, sino con quién lo comparto. A tu lado, hasta un día cualquiera puede convertirse en uno de mis recuerdos favoritos."
    },
    18: {
        titulo: "Un detalle con mucho cariño 🎁",
        mensaje: "Hay cosas que se preparan pensando en alguien especial. Esta es una de ellas. Espero que cuando la recibas recuerdes que detrás de cada detalle hay alguien que te quiere muchísimo."
    },
    19: {
        titulo: "Quiero dedicarte algo 🎥",
        mensaje: "Hay sentimientos que a veces no sé explicar solamente con palabras. Por eso quiero compartir contigo algo especial. Ojalá puedas sentir en cada segundo todo el cariño con el que lo preparé."
    },
    20: {
        titulo: "Para que te sientas consentida ❄️",
        mensaje: "Quiero que estés cómoda, que te cuides y que nunca te falte una razón para sonreír. Hoy tienes otro pequeño detalle que escogí pensando en ti."
    },
    21: {
        titulo: "Nuestra canción especial ❤️",
        mensaje: "Hay canciones que dicen lo que a veces las palabras no pueden expresar. Esta es para ti, mi amor. No es una canción nueva, pero espero que siga siendo muy especial para ti, y más aún porque nos recuerda el principio de nuestra historia.\n\nNos recuerda que, a pesar de crecer y de que el tiempo siga pasando, mantenemos lo más importante a nuestro lado: nosotros, juntos.\n\nTe amo mucho, mi amor. ❤️✨",
        audio: "https://drive.google.com/file/d/1XOc5rvITfBeXpw1BXPdpD7I4kgzazxCO/preview"
    },
    22: {
        titulo: "Lo que deseo contigo 💌",
        mensaje: "Deseo seguir conociéndote, aprender de ti, acompañarte en tus sueños y celebrar tus logros. No quiero que nuestra historia se quede solamente en recuerdos bonitos; quiero que sigamos escribiéndola."
    },
    23: {
        titulo: "Mañana es nuestro día especial 🎄",
        mensaje: "Ya casi llegamos al final de este pequeño calendario. Quiero que sepas que cada sorpresa fue preparada pensando en ti. Gracias por permitirme compartir contigo otra Navidad y por ser una parte tan bonita de mi vida."
    },
    24: {
        titulo: "Nuestro último día ❤️",
        pasos: [
            {
                titulo: "Llegaste al último día ❤️",
                mensaje: "Mi amor, llegaste al final de estas 24 sorpresas. Cada una fue preparada con mucho cariño, pero todavía queda algo más. Hoy quiero que vivamos un momento muy especial."
            },
            {
                titulo: "Hay cosas que no caben en una pantalla 💌",
                mensaje: "Hay detalles que merecen entregarse en persona, acompañados de un abrazo, una sonrisa y mucho amor. Por eso, esta última sorpresa no termina aquí. Quiero darte algo con mis propias manos."
            },
            {
                titulo: "Tu regalo te espera 🎁",
                mensaje: "Feliz Navidad, mi amor. Gracias por estos momentos, por tu cariño y por ser mi regalo más bonito. Espero que esta Navidad sea una de muchas que podamos compartir juntos. Te amo muchísimo. ❤️"
            }
        ]
    }
};

// ============================================
// ELEMENTOS DEL MODAL
// ============================================

const modalRaspado = document.getElementById("modal-raspado");
const botonCerrar = document.getElementById("cerrar-modal");
const canvasRaspado = document.getElementById("canvas-raspado");
const zonaRaspado = document.getElementById("zona-raspado");

const tituloSorpresa = document.getElementById("titulo-sorpresa");
const instruccionRaspado = document.getElementById("instruccion-raspado");
const contenidoSorpresa = document.getElementById("contenido-sorpresa");
const tituloMensaje = document.getElementById("titulo-mensaje");
const textoSorpresa = document.getElementById("texto-sorpresa");
const notaModal = document.getElementById("nota-modal");

const contexto = canvasRaspado
    ? canvasRaspado.getContext("2d", { willReadFrequently: true })
    : null;

const CLAVE_DESCUBIERTOS = "navidadContigo2026_diasDescubiertos";

let diaActual = null;
let raspando = false;
let tarjetaTerminada = false;
let pasoActual = 0;

// ============================================
// DÍAS DESCUBIERTOS
// ============================================

function obtenerDiasDescubiertos() {
    try {
        return JSON.parse(
            localStorage.getItem(CLAVE_DESCUBIERTOS) || "[]"
        );
    } catch (error) {
        return [];
    }
}

function guardarDiaDescubierto(dia) {
    const dias = obtenerDiasDescubiertos();

    if (!dias.includes(dia)) {
        dias.push(dia);

        localStorage.setItem(
            CLAVE_DESCUBIERTOS,
            JSON.stringify(dias)
        );
    }
}

window.tarjetaEstaDescubierta = function(dia) {
    return obtenerDiasDescubiertos().includes(Number(dia));
};

// ============================================
// ABRIR TARJETA
// ============================================

window.abrirTarjetaRaspado = function(dia) {
    dia = Number(dia);

    if (
        !sorpresas[dia] ||
        !modalRaspado ||
        !canvasRaspado ||
        !contexto
    ) {
        console.error("No se encontraron los elementos de la tarjeta.");
        return;
    }

    diaActual = dia;
    pasoActual = 0;
    raspando = false;
    tarjetaTerminada = false;

    tituloSorpresa.textContent =
        `Día ${String(dia).padStart(2, "0")}`;

    contenidoSorpresa.hidden = true;
    zonaRaspado.hidden = false;
    notaModal.hidden = false;

    instruccionRaspado.textContent =
        "Descubre tu sorpresa raspando la tarjeta.";

    modalRaspado.classList.add("modal-visible");
    modalRaspado.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (window.tarjetaEstaDescubierta(dia)) {
        mostrarContenidoSorpresa();
    } else {
        prepararRaspado();
    }
};

// ============================================
// PREPARAR EL RASPADO
// ============================================

function prepararRaspado() {
    const rectangulo = zonaRaspado.getBoundingClientRect();

    const ancho = rectangulo.width || 300;
    const alto = 230;
    const escala = window.devicePixelRatio || 1;

    canvasRaspado.width = ancho * escala;
    canvasRaspado.height = alto * escala;

    canvasRaspado.style.width = ancho + "px";
    canvasRaspado.style.height = alto + "px";

    contexto.setTransform(escala, 0, 0, escala, 0, 0);

    contexto.globalCompositeOperation = "source-over";

    contexto.fillStyle = "#bca5d8";
    contexto.fillRect(0, 0, ancho, alto);

    contexto.fillStyle = "#ffffff";
    contexto.font = "bold 24px Georgia";
    contexto.textAlign = "center";
    contexto.fillText("Con mucho amor", ancho / 2, 95);

    contexto.font = "18px Georgia";
    contexto.fillText("Raspa para descubrir", ancho / 2, 135);

    contexto.font = "30px Georgia";
    contexto.fillText("✦  ♥  ✦", ancho / 2, 180);

    contexto.globalCompositeOperation = "destination-out";
}

// ============================================
// MOVIMIENTO DEL RASPADO
// ============================================

function obtenerPosicion(evento) {
    const rect = canvasRaspado.getBoundingClientRect();

    let x;
    let y;

    if (evento.touches && evento.touches.length > 0) {
        x = evento.touches[0].clientX;
        y = evento.touches[0].clientY;
    } else {
        x = evento.clientX;
        y = evento.clientY;
    }

    return {
        x: x - rect.left,
        y: y - rect.top
    };
}

function comenzarRaspado(evento) {
    if (tarjetaTerminada || !diaActual) return;

    raspando = true;
    raspar(evento);
}

function detenerRaspado() {
    if (!raspando) return;

    raspando = false;
    comprobarRaspado();
}

function raspar(evento) {
    if (!raspando || tarjetaTerminada) return;

    if (evento.cancelable) {
        evento.preventDefault();
    }

    const posicion = obtenerPosicion(evento);

    contexto.beginPath();
    contexto.arc(
        posicion.x,
        posicion.y,
        23,
        0,
        Math.PI * 2
    );
    contexto.fill();

    comprobarRaspado();
}

function calcularPorcentajeRaspado() {
    const imagen = contexto.getImageData(
        0,
        0,
        canvasRaspado.width,
        canvasRaspado.height
    );

    const datos = imagen.data;

    let transparentes = 0;
    let total = 0;

    for (let i = 3; i < datos.length; i += 4 * 16) {
        total++;

        if (datos[i] < 100) {
            transparentes++;
        }
    }

    return total > 0
        ? (transparentes / total) * 100
        : 0;
}

function comprobarRaspado() {
    if (tarjetaTerminada) return;

    if (calcularPorcentajeRaspado() >= 60) {
        tarjetaTerminada = true;
        guardarDiaDescubierto(diaActual);
        mostrarContenidoSorpresa();
    }
}

// ============================================
// MOSTRAR EL CONTENIDO DESCUBIERTO
// ============================================

function mostrarContenidoSorpresa() {
    if (!diaActual) return;

    const sorpresa = sorpresas[diaActual];

    zonaRaspado.hidden = true;

    instruccionRaspado.textContent =
        "¡Sorpresa descubierta! ❤️";

    contenidoSorpresa.hidden = false;

    // Limpiar imágenes, botones y reproductores anteriores
    const elementosAnteriores = contenidoSorpresa.querySelectorAll(
        ".imagen-sorpresa, .boton-video-dia19, .audio-sorpresa-dia21, #boton-continuar-dia24"
    );

    elementosAnteriores.forEach(elemento => elemento.remove());

    if (diaActual === 24) {
        mostrarPasoDia24();
        return;
    }

    tituloMensaje.textContent = sorpresa.titulo;
    textoSorpresa.textContent = sorpresa.mensaje;

    // Fotografías de los días 3, 9 y 14
    if (sorpresa.imagen) {
        const imagen = document.createElement("img");

        imagen.src = sorpresa.imagen;
        imagen.alt = "Un recuerdo especial";
        imagen.className = "imagen-sorpresa";

        imagen.style.display = "block";
        imagen.style.width = "100%";
        imagen.style.maxWidth = "420px";
        imagen.style.height = "auto";
        imagen.style.objectFit = "contain";
        imagen.style.margin = "18px auto";
        imagen.style.borderRadius = "14px";
        imagen.style.boxShadow =
            "0 5px 18px rgba(0,0,0,0.15)";

        imagen.onerror = function() {
            this.alt = "No se pudo cargar esta fotografía.";
            this.style.display = "none";
            console.error("No se pudo cargar la imagen:", this.src);
        };

        textoSorpresa.after(imagen);
    }

    // Botón de video del día 19
    if (diaActual === 19) {
        const botonVideo = document.createElement("button");

        botonVideo.className = "boton-video-dia19";
        botonVideo.type = "button";
        botonVideo.textContent = "▶ Ver video";

        botonVideo.style.display = "block";
        botonVideo.style.margin = "25px auto";
        botonVideo.style.padding = "14px 30px";
        botonVideo.style.border = "none";
        botonVideo.style.borderRadius = "30px";
        botonVideo.style.background = "#8060a8";
        botonVideo.style.color = "#ffffff";
        botonVideo.style.fontSize = "17px";
        botonVideo.style.fontWeight = "bold";
        botonVideo.style.cursor = "pointer";

        botonVideo.onclick = abrirPantallaVideo;

        contenidoSorpresa.appendChild(botonVideo);
    }

    // Reproductor de audio del día 21
    if (diaActual === 21 && sorpresa.audio) {
        const contenedorAudio = document.createElement("div");

        contenedorAudio.className = "audio-sorpresa-dia21";
        contenedorAudio.style.width = "100%";
        contenedorAudio.style.maxWidth = "500px";
        contenedorAudio.style.margin = "25px auto 10px";
        contenedorAudio.style.borderRadius = "14px";
        contenedorAudio.style.overflow = "hidden";

        const reproductorAudio = document.createElement("iframe");

        reproductorAudio.src = sorpresa.audio;
        reproductorAudio.title = "Nuestra canción especial";
        reproductorAudio.allow = "autoplay";
        reproductorAudio.style.width = "100%";
        reproductorAudio.style.height = "100px";
        reproductorAudio.style.border = "0";
        reproductorAudio.style.display = "block";

        contenedorAudio.appendChild(reproductorAudio);

        contenidoSorpresa.appendChild(contenedorAudio);
    }
}

// ============================================
// REPRODUCTOR DE VIDEO DEL DÍA 19
// ============================================

function abrirPantallaVideo() {
    // Evitar crear varias pantallas de video
    if (document.getElementById("pantalla-video-dia19")) {
        return;
    }

    const pantalla = document.createElement("div");

    pantalla.id = "pantalla-video-dia19";

    pantalla.style.position = "fixed";
    pantalla.style.inset = "0";
    pantalla.style.zIndex = "99999";
    pantalla.style.background = "#21172D";
    pantalla.style.display = "flex";
    pantalla.style.flexDirection = "column";
    pantalla.style.alignItems = "center";
    pantalla.style.justifyContent = "center";
    pantalla.style.padding = "20px";
    pantalla.style.boxSizing = "border-box";
    pantalla.style.overflowY = "auto";

    const encabezado = document.createElement("h2");

    encabezado.textContent = "Una sorpresa para ti ❤️";
    encabezado.style.color = "#ffffff";
    encabezado.style.textAlign = "center";
    encabezado.style.fontFamily = "Georgia, serif";
    encabezado.style.margin = "0 0 15px";
    encabezado.style.fontSize = "clamp(20px, 4vw, 30px)";

    const reproductor = document.createElement("div");

    reproductor.style.width = "100%";
    reproductor.style.maxWidth = "1100px";
    reproductor.style.aspectRatio = "16 / 9";
    reproductor.style.maxHeight = "72vh";
    reproductor.style.margin = "0 auto";
    reproductor.style.background = "#000000";
    reproductor.style.borderRadius = "12px";
    reproductor.style.overflow = "hidden";
    reproductor.style.flexShrink = "0";

    const iframe = document.createElement("iframe");

    iframe.src =
        "https://drive.google.com/file/d/1SKv82N1aieq8d9OHNtXwFn1tbq39y4VE/preview";

    iframe.title = "Video especial del día 19";
    iframe.allow = "autoplay; fullscreen";
    iframe.allowFullscreen = true;

    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "0";
    iframe.style.display = "block";

    reproductor.appendChild(iframe);

    const botonVolver = document.createElement("button");

    botonVolver.type = "button";
    botonVolver.textContent = "← Volver a mi sorpresa";

    botonVolver.style.marginTop = "20px";
    botonVolver.style.padding = "13px 25px";
    botonVolver.style.border = "none";
    botonVolver.style.borderRadius = "25px";
    botonVolver.style.background = "#BCA5D8";
    botonVolver.style.color = "#30203F";
    botonVolver.style.fontSize = "15px";
    botonVolver.style.fontWeight = "bold";
    botonVolver.style.cursor = "pointer";
    botonVolver.style.flexShrink = "0";

    botonVolver.onclick = function() {
        pantalla.remove();
    };

    pantalla.appendChild(encabezado);
    pantalla.appendChild(reproductor);
    pantalla.appendChild(botonVolver);

    document.body.appendChild(pantalla);
}

// ============================================
// DÍA 24: TRES MOMENTOS ESPECIALES
// ============================================

function mostrarPasoDia24() {
    const pasos = sorpresas[24].pasos;
    const paso = pasos[pasoActual];

    tituloMensaje.textContent = paso.titulo;
    textoSorpresa.textContent = paso.mensaje;

    let botonContinuar = document.getElementById(
        "boton-continuar-dia24"
    );

    if (!botonContinuar) {
        botonContinuar = document.createElement("button");

        botonContinuar.id = "boton-continuar-dia24";
        botonContinuar.type = "button";

        botonContinuar.style.display = "block";
        botonContinuar.style.margin = "22px auto 5px";
        botonContinuar.style.padding = "12px 25px";
        botonContinuar.style.border = "none";
        botonContinuar.style.borderRadius = "25px";
        botonContinuar.style.background = "#8060a8";
        botonContinuar.style.color = "#ffffff";
        botonContinuar.style.fontSize = "16px";
        botonContinuar.style.cursor = "pointer";
        botonContinuar.style.fontWeight = "bold";

        contenidoSorpresa.appendChild(botonContinuar);
    }

    botonContinuar.style.display = "block";

    botonContinuar.textContent =
        pasoActual < pasos.length - 1
            ? "Continuar ❤️"
            : "Finalizar ❤️";

    botonContinuar.onclick = function() {
        if (pasoActual < pasos.length - 1) {
            pasoActual++;
            mostrarPasoDia24();
        } else {
            botonContinuar.style.display = "none";

            tituloMensaje.textContent = "Te amo, mi amor ❤️";

            textoSorpresa.textContent =
                "Esta Navidad mi deseo es seguir construyendo muchos recuerdos bonitos contigo. Feliz Navidad, mi futura esposa. ❤️";
        }
    };
}

// ============================================
// CERRAR VENTANA DEL CALENDARIO
// ============================================

function cerrarTarjetaRaspado() {
    if (!modalRaspado) return;

    // Cerrar también el reproductor si estuviera abierto
    const pantallaVideo = document.getElementById(
        "pantalla-video-dia19"
    );

    if (pantallaVideo) {
        pantallaVideo.remove();
    }

    modalRaspado.classList.remove("modal-visible");
    modalRaspado.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    diaActual = null;
    raspando = false;
    tarjetaTerminada = false;
    pasoActual = 0;
}

if (botonCerrar) {
    botonCerrar.addEventListener(
        "click",
        cerrarTarjetaRaspado
    );
}

if (modalRaspado) {
    modalRaspado.addEventListener("click", function(evento) {
        if (evento.target === modalRaspado) {
            cerrarTarjetaRaspado();
        }
    });
}

// ============================================
// EVENTOS DEL RATÓN Y PANTALLA TÁCTIL
// ============================================

if (canvasRaspado) {
    canvasRaspado.addEventListener(
        "mousedown",
        comenzarRaspado
    );

    canvasRaspado.addEventListener(
        "mousemove",
        raspar
    );

    canvasRaspado.addEventListener(
        "touchstart",
        comenzarRaspado,
        { passive: false }
    );

    canvasRaspado.addEventListener(
        "touchmove",
        raspar,
        { passive: false }
    );

    canvasRaspado.addEventListener(
        "touchend",
        detenerRaspado
    );

    canvasRaspado.addEventListener(
        "touchcancel",
        detenerRaspado
    );
}

window.addEventListener("mouseup", detenerRaspado);
