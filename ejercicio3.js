// Coordenadas de la puerta principal de la UNCP (Av. Mariscal Castilla)
var origenUNCP = [-12.0332, -75.2364];

// Inicializar mapa centrado en el origen
var mapa = L.map('mapa').setView(origenUNCP, 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(mapa);

// Marcador estático en la puerta principal de la UNCP (Origen)
var marcadorOrigen = L.marker(origenUNCP)
    .addTo(mapa)
    .bindPopup('<b>Origen:</b> Puerta Principal UNCP')
    .openPopup();

// Referencias al panel lateral y capas dinámicas
var estadoUnidad = document.getElementById('estado-unidad');
var infoDestino = document.getElementById('info-destino');
var btnOrigen = document.getElementById('btnOrigen');

var marcadorDestino = null;
var lineaTrayecto = null;

// Ícono personalizado distinto para el destino (pin rojo circular)
var iconoDestino = L.divIcon({
    className: '',
    html: '<div style="width:20px; height:20px; background:#dc3545; border:3px solid #fff; border-radius:50%; box-shadow:0 0 6px rgba(0,0,0,0.6);"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// REQUERIMIENTO 1: Capturar clic derecho (contextmenu) para fijar el destino
mapa.on('contextmenu', function(e) {
    // Evitar que se abra el menú contextual del navegador
    if (e.originalEvent) {
        e.originalEvent.preventDefault();
    }

    var destino = [e.latlng.lat, e.latlng.lng];

    // Limpiar destino y trayecto anteriores si ya existían
    if (marcadorDestino !== null) mapa.removeLayer(marcadorDestino);
    if (lineaTrayecto !== null) mapa.removeLayer(lineaTrayecto);

    // REQUERIMIENTO 2: Crear marcador distinto en el punto de destino
    marcadorDestino = L.marker(destino, { icon: iconoDestino })
        .addTo(mapa)
        .bindPopup('<b>Destino del Cliente</b><br>Lat: ' + destino[0].toFixed(4) + '<br>Lng: ' + destino[1].toFixed(4));

    // Trazar línea punteada representando el trayecto directo
    lineaTrayecto = L.polyline([origenUNCP, destino], {
        color: '#0d6efd',
        weight: 3,
        dashArray: '8, 8'
    }).addTo(mapa);

    infoDestino.innerText = 'Destino: ' + destino[0].toFixed(4) + ', ' + destino[1].toFixed(4);

    // REQUERIMIENTO 4 (Inicio): Mostrar estado mientras la cámara se mueve
    estadoUnidad.innerText = 'Unidad en movimiento...';
    estadoUnidad.style.background = '#fff3cd';
    estadoUnidad.style.color = '#856404';

    // REQUERIMIENTO 4 (Fin): Detectar aterrizaje completo de la cámara
    mapa.once('moveend', function() {
        estadoUnidad.innerText = 'Unidad llegó a la ubicación';
        estadoUnidad.style.background = '#d1e7dd';
        estadoUnidad.style.color = '#0f5132';
        marcadorDestino.openPopup();
    });

    // REQUERIMIENTO 3: Vuelo animado suave hacia el destino (4 segundos)
    mapa.flyTo(destino, 16, {
        duration: 4
    });
});

// Botón auxiliar para volver al origen y repetir pruebas fácilmente
btnOrigen.addEventListener('click', function() {
    mapa.setView(origenUNCP, 15);
    estadoUnidad.innerText = 'En espera en origen (UNCP)';
    estadoUnidad.style.background = '#e9ecef';
    estadoUnidad.style.color = '#333';
});