// Coordenadas de Huancayo
var vistaInicial = [-12.0667, -75.2049];
var nivelZoom = 14;

// Instanciar el mapa en el div con el id "mapa"
var mapa = L.map('mapa').setView(vistaInicial, nivelZoom);

// Cargar la cap base visual
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(mapa);

/* // Pasos 2 y 3: Capturar el clic del usuario y agregar un marcador
mapa.on('click', function(e){
    // 1. Extraer las coordendas exactas de dónde se hizo click
    var lat = e.latlng.lat;
    var lng = e.latlng.lng;

    // 2. Obtener la hora actual del sistema
    var hora = new Date().toLocaleTimeString();

    // 3. El mensaje
    var msg = 'Incidencia: ' + lat.toFixed(4) + ', ' + lng.toFixed(4) + ' (' + hora + ')';

    // 4. Crear el marcador, pegarlo al mapa, añadirlo al texto y abrirlo
    L.marker([lat, lng]).addTo(mapa).bindPopup(msg).openPopup();
}) */

// Capturamos el selector del HTML
var selectorTipo = document.getElementById('tipo-incidencia');

// Reto 2: Variables del contador
var contadorDOM = document.getElementById('contador');
var totalReportes = 0;

// Reto 3: Agrupador de marcadores y botón
var grupoMarcadores = L.featureGroup().addTo(mapa);
var btnEncuadrar = document.getElementById('btnEncuadrar');

// Reto 5 (Agregado): Referencia al DOM, arreglo de reportes y función para dibujar la lista
var listaDOM = document.getElementById('lista-reportes');
var reportesGuardados = [];

function actualizarListaHTML() {
    listaDOM.innerHTML = '';
    reportesGuardados.forEach(function(rep, index) {
        var li = document.createElement('li');
        li.style.padding = '6px';
        li.style.marginBottom = '6px';
        li.style.background = '#fff';
        li.style.borderLeft = '4px solid ' + rep.color;
        li.style.borderRadius = '3px';
        li.innerHTML = `<strong>#${index + 1} ${rep.tipo}</strong> (${rep.hora})<br>Lat: ${rep.lat.toFixed(4)}, Lng: ${rep.lng.toFixed(4)}`;
        listaDOM.appendChild(li);
    });
}

// Evento: Registrar incidencia al hacer clic (Reto 1)
mapa.on('click', function(e) {
    var lat = e.latlng.lat;
    var lng = e.latlng.lng;
    var hora = new Date().toLocaleTimeString();

    // Reto 1: Capturar la categoría seleccionada
    var tipoSeleccionado = selectorTipo.value;
    var colorBurbuja = 'red'; // Bache por defecto
    if (tipoSeleccionado === 'Fuga') colorBurbuja = 'blue';
    if (tipoSeleccionado === 'Luminaria') colorBurbuja = 'orange';

    /* // Reto 1: Usar circleMarker para pintar colores dinámicos
    var marcador = L.circleMarker([lat, lng], {
        radius: 8,
        fillColor: colorBurbuja,
        color: '#000',
        weight: 1,
        fillOpacity: 0.9
    });

    var msg = `<b>${tipoSeleccionado}</b><br>Lat: ${lat.toFixed(4)}<br>Lng: ${lng.toFixed(4)}<br>Hora: ${hora}`;
    // Reto 3: Usamos addTo(grupoMarcadores) en lugar de addTo(mapa)
    marcador.addTo(grupoMarcadores).bindPopup(msg).openPopup();
    */

    // Reto 4 (Modificación): Ícono circular con color para poder activar draggable: true
    var iconoColor = L.divIcon({
        className: '',
        html: `<div style="width:16px; height:16px; background:${colorBurbuja}; border:2px solid #000; border-radius:50%; opacity:0.9;"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
    });

    // Instanciamos L.marker con arrastre habilitado
    var marcador = L.marker([lat, lng], {
        icon: iconoColor,
        draggable: true
    });

    // Armamos el mensaje incluyendo el aviso de arrastre
    var msg = `<b>${tipoSeleccionado}</b><br>Lat: ${lat.toFixed(4)}<br>Lng: ${lng.toFixed(4)}<br>Hora: ${hora}<br><small>(Arrastra para reubicar)</small>`;

    // Añadimos el marcador al grupo de marcadores y abrimos el popup
    marcador.addTo(grupoMarcadores).bindPopup(msg).openPopup();

    // Reto 5 (Agregado): Guardar objeto reporte en el arreglo y mostrarlo en la lista
    var reporte = {
        tipo: tipoSeleccionado,
        color: colorBurbuja,
        lat: lat,
        lng: lng,
        hora: hora
    };
    reportesGuardados.push(reporte);
    actualizarListaHTML();

    // Reto 4 (Agregado): Evento 'dragend' para reubicar y actualizar coordenadas
    marcador.on('dragend', function(ev) {
        var nuevaPos = ev.target.getLatLng();
        var msgActualizado = `<b>${tipoSeleccionado} (Reubicado)</b><br>Lat: ${nuevaPos.lat.toFixed(4)}<br>Lng: ${nuevaPos.lng.toFixed(4)}<br>Hora: ${hora}`;
        ev.target.setPopupContent(msgActualizado).openPopup();

        // Reto 5 (Sincronización con Reto 4): Actualizar el arreglo y redibujar la lista
        reporte.lat = nuevaPos.lat;
        reporte.lng = nuevaPos.lng;
        actualizarListaHTML();
    });

    // Reto 2: Aumentar contador
    totalReportes++;
    contadorDOM.innerText = totalReportes;
});

// Capturamos los elementos del panel lateral que creamos en el HTML
var panelInfo = document.getElementById('info-vista');
var btnInicio = document.getElementById('btnInicio');

// Paso 4: Actualizar panel en cada movimiento/zoom
mapa.on('moveend zoomend', function() {
    var centro = mapa.getCenter();
    var zoomActual = mapa.getZoom();

    // Escribimos en el panel lateral del HTML
    panelInfo.innerText = 'Centro:\nLat: ' + centro.lat.toFixed(4) + '\nLng: ' + centro.lng.toFixed(4) + '\nZoom: ' + zoomActual;
});

// Paso 5: Botón para volver al inicio usando flyTo()
btnInicio.addEventListener('click', function() {
    mapa.flyTo(vistaInicial, 14, {
        duration: 1.5 // Duración del vuelo en segundos
    });
});

// Reto 3: Encuadrar vista a todos los marcadores
btnEncuadrar.addEventListener('click', function() {
    if (grupoMarcadores.getLayers().length > 0) {
        mapa.fitBounds(grupoMarcadores.getBounds(), { padding: [40, 40] });
    } else {
        alert('Primero debes registrar una incidencia en el mapa.');
    }
});