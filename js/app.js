
/* MI NAVIDAD CONTIGO 2026 */
/* Funcionamiento principal del calendario */

const calendario = {
    titulo: "Mi Navidad Contigo",
    subtitulo: "24 días para recordarte cuánto te amo",
    totalDias: 24,
    mes: 11,
    anio: 2026
};

// Crear los 24 días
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
            disponible: false,
            contenido: null
        });
    }

    return dias;
}

// Comprobar si un día está disponible
function estaDisponible(fechaDia) {
    const ahora = new Date();

    const hoy = new Date(
        ahora.getFullYear(),
        ahora.getMonth(),
        ahora.getDate()
    );

    return hoy >= fechaDia;
}

// Preparar calendario
const diasCalendario = generarDias();

// Mostrar información en consola
console.log("Mi Navidad Contigo 2026");
console.log("Días preparados:", diasCalendario.length);

window.diasCalendario = diasCalendario;
window.estaDisponible = estaDisponible;
