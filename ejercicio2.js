// 1. Inicializar mapa centrado en Huancayo
var mapa = L.map('mapa').setView([-12.0667, -75.2049], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(mapa);

// Variables de control
var puntos = [];
var poligonoRiesgo = null;
var bloqueado = false;
var estadoDOM = document.getElementById('estado');

// Evento principal de clic sobre el mapa
mapa.on('click', function(e) {

    // REQUERIMIENTO 3: Bloquear nuevos puntos y mostrar alerta con el centro del polígono
    if (bloqueado) {
        var centro = poligonoRiesgo.getCenter();
        alert(
            'Creación de puntos bloqueada.\n' +
            'Coordenadas centrales del polígono:\n' +
            'Latitud: ' + centro.lat.toFixed(5) + '\n' +
            'Longitud: ' + centro.lng.toFixed(5)
        );
        return;
    }

    // Registrar el clic actual (hasta completar 3)
    var lat = e.latlng.lat;
    var lng = e.latlng.lng;
    puntos.push([lat, lng]);

    // Dibujar marcador de referencia para el vértice
    L.marker([lat, lng])
        .addTo(mapa)
        .bindPopup('Vértice #' + puntos.length);

    estadoDOM.innerText = 'Vértices marcados: ' + puntos.length + '/3';

    // Al registrarse exactamente el tercer clic
    if (puntos.length === 3) {

        // REQUERIMIENTO 1: Dibujar automáticamente el polígono cerrado (triángulo)
        poligonoRiesgo = L.polygon(puntos, {
            color: '#dc3545',
            fillColor: '#ff4d4d',
            fillOpacity: 0.4,
            weight: 2
        }).addTo(mapa).bindPopup('<b>Zona de Riesgo Delimitada</b>');

        // REQUERIMIENTO 2: Encuadrar automáticamente al centro y máximo acercamiento
        mapa.fitBounds(poligonoRiesgo.getBounds());

        // Activar bloqueo para cualquier clic posterior
        bloqueado = true;
        estadoDOM.innerText = 'Zona de riesgo delimitada (3/3). Haz clic nuevamente para ver las coordenadas centrales.';
    }
});