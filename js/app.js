
/* ==========================================
   MI NAVIDAD CONTIGO 2026
   Calendario de los 24 días
========================================== */

const calendario = {
    titulo: "Mi Navidad Contigo",
    subtitulo: "24 días para recordarte cuánto te amo",
    totalDias: 24,
    mes: 11,
    anio: 2026
};

/*
   MODO DE PRUEBA:
   false = respeta las fechas reales.
   true  = permite abrir los 24 días para probar.

   IMPORTANTE:
   Antes de compartir el calendario,
   debe permanecer en false.
*/
const MODO_PRUEBA = false;


// Obtener la fecha local del dispositivo
function obtenerFechaActual() {
    const ahora = new Date();

    return new Date(
        ahora.getFullYear(),
        ahora.getMonth(),
        ahora.getDate()
    );
}


// Crear la información de los 24 días
function generarDias() {
    const dias = [];

    for (
        let numero = 1;
        numero <= calendario.totalDias;
        numero++
    ) {
        dias.push({
            numero: numero,
            fecha: new Date(
                calendario.anio,
                calendario.mes,
                numero
            )
        });
    }

    return dias;
}


// Comprobar si el día ya llegó
function estaDisponible(fechaDia) {
    if (MODO_PRUEBA) {
        return true;
    }

    return obtenerFechaActual() >= fechaDia;
}


// Dibujar las casillas del calendario
function mostrarCalendario() {
    const contenedor = document.getElementById("contenedor-dias");

    if (!contenedor) {
        console.error("No se encontró el calendario.");
        return;
    }

    contenedor.innerHTML = "";

    diasCalendario.forEach((dia) => {

        const disponible = estaDisponible(dia.fecha);

        const descubierta =
            window.tarjetaEstaDescubierta &&
            window.tarjetaEstaDescubierta(dia.numero);

        const tarjeta = document.createElement("button");

        tarjeta.type = "button";

        tarjeta.className = disponible
            ? "dia dia-disponible"
            : "dia dia-bloqueado";

        if (descubierta) {
            tarjeta.classList.add("dia-descubierto");
        }

        tarjeta.disabled = !disponible;

        const numero = document.createElement("span");
        numero.className = "dia-numero";
        numero.textContent = String(dia.numero).padStart(2, "0");

        const estado = document.createElement("span");
        estado.className = "dia-estado";

        if (!disponible) {
            estado.textContent = "Próximamente";
        } else if (descubierta) {
            estado.textContent = "Ver sorpresa ❤️";
        } else {
            estado.textContent = "Raspa tu sorpresa";
        }

        tarjeta.appendChild(numero);
        tarjeta.appendChild(estado);

        if (disponible) {
            tarjeta.addEventListener("click", () => {

                if (typeof window.abrirTarjetaRaspado === "function") {
                    window.abrirTarjetaRaspado(dia.numero);
                } else {
                    console.error("No se ha cargado el sistema de raspado.");
                }

            });
        }

        contenedor.appendChild(tarjeta);
    });
}


// Inicializar calendario
const diasCalendario = generarDias();

window.diasCalendario = diasCalendario;
window.estaDisponible = estaDisponible;
window.mostrarCalendario = mostrarCalendario;

document.addEventListener("DOMContentLoaded", mostrarCalendario);
