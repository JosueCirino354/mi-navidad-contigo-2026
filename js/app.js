
/* ==========================================
   MI NAVIDAD CONTIGO 2026
   Generador de los 24 días del calendario
========================================== */

const calendario = {
    titulo: "Mi Navidad Contigo",
    subtitulo: "24 días para recordarte cuánto te amo",
    totalDias: 24,
    mes: 11,
    anio: 2026
};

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

    for (let numero = 1; numero <= calendario.totalDias; numero++) {
        dias.push({
            numero: numero,
            fecha: new Date(
                calendario.anio,
                calendario.mes,
                numero
            ),
            disponible: false
        });
    }

    return dias;
}

// Comprobar si el día ya llegó
function estaDisponible(fechaDia) {
    return obtenerFechaActual() >= fechaDia;
}

// Dibujar las casillas del calendario
function mostrarCalendario() {
    const contenedor = document.getElementById("contenedor-dias");

    if (!contenedor) {
        console.error("No se encontró el contenedor del calendario.");
        return;
    }

    contenedor.innerHTML = "";

    diasCalendario.forEach((dia) => {
        const disponible = estaDisponible(dia.fecha);

        const tarjeta = document.createElement("button");

        tarjeta.type = "button";
        tarjeta.className = disponible
            ? "dia dia-disponible"
            : "dia dia-bloqueado";

        tarjeta.disabled = !disponible;

        const numero = document.createElement("span");
        numero.className = "dia-numero";
        numero.textContent = String(dia.numero).padStart(2, "0");

        const estado = document.createElement("span");
        estado.className = "dia-estado";
        estado.textContent = disponible ? "Abrir sorpresa" : "Próximamente";

        tarjeta.appendChild(numero);
        tarjeta.appendChild(estado);

        if (disponible) {
            tarjeta.addEventListener("click", () => {
                alert(
                    "¡Llegó el día " + dia.numero +
                    "! Pronto descubriremos tu sorpresa. ❤️"
                );
            });
        }

        contenedor.appendChild(tarjeta);
    });
}

// Inicializar calendario
const diasCalendario = generarDias();

window.diasCalendario = diasCalendario;
window.estaDisponible = estaDisponible;

document.addEventListener("DOMContentLoaded", mostrarCalendario);
