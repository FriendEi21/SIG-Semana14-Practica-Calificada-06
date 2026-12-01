// Inicializar mapa centrado en Huancayo
var mapa = L.map('mapa').setView([-12.0667, -75.2049], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(mapa);

// Arreglo de objetos JSON con 6 incidencias hardcodeadas (2 por categoría)
var incidenciasJSON = [
    {
        id: 1,
        categoria: 'Baches',
        descripcion: 'Bache profundo en Calle Real con Av. Giráldez',
        lat: -12.0681,
        lng: -75.2098
    },
    {
        id: 2,
        categoria: 'Baches',
        descripcion: 'Pista deteriorada en Av. Huancavelica',
        lat: -12.0635,
        lng: -75.2175
    },
    {
        id: 3,
        categoria: 'Fugas',
        descripcion: 'Fuga de tubería matriz en Av. Ferrocarril',
        lat: -12.0660,
        lng: -75.2025
    },
    {
        id: 4,
        categoria: 'Fugas',
        descripcion: 'Aniego por fuga en cruce Jr. Loreto',
        lat: -12.0745,
        lng: -75.2065
    },
    {
        id: 5,
        categoria: 'Luminarias',
        descripcion: 'Poste sin alumbrado en San Carlos',
        lat: -12.0590,
        lng: -75.2010
    },
    {
        id: 6,
        categoria: 'Luminarias',
        descripcion: 'Luminaria parpadeando en El Tambo',
        lat: -12.0575,
        lng: -75.2160
    }
];

// Grupos de capas por categoría (todos visibles por defecto)
var capasPorCategoria = {
    Baches: L.layerGroup().addTo(mapa),
    Fugas: L.layerGroup().addTo(mapa),
    Luminarias: L.layerGroup().addTo(mapa)
};

// Colores distintivos por categoría
var colores = {
    Baches: 'red',
    Fugas: 'blue',
    Luminarias: 'orange'
};

// REQUERIMIENTO 1: Renderizar los 6 marcadores desde el arreglo JSON
incidenciasJSON.forEach(function(item) {
    var marcador = L.circleMarker([item.lat, item.lng], {
        radius: 9,
        fillColor: colores[item.categoria],
        color: '#000',
        weight: 1.5,
        fillOpacity: 0.9
    }).bindPopup(
        '<b>' + item.categoria + ' #' + item.id + '</b><br>' +
        item.descripcion + '<br>' +
        '<small>Lat: ' + item.lat + ', Lng: ' + item.lng + '</small>'
    );

    // Agregar cada marcador a su grupo correspondiente
    marcador.addTo(capasPorCategoria[item.categoria]);
});

// REQUERIMIENTO 3: Control dinámico de visibilidad sin recargar la página
function configurarCheckbox(idCheckbox, nombreCategoria) {
    var checkbox = document.getElementById(idCheckbox);
    var capa = capasPorCategoria[nombreCategoria];

    checkbox.addEventListener('change', function() {
        if (this.checked) {
            mapa.addLayer(capa);
        } else {
            mapa.removeLayer(capa);
        }
    });
}

configurarCheckbox('chkBaches', 'Baches');
configurarCheckbox('chkFugas', 'Fugas');
configurarCheckbox('chkLuminarias', 'Luminarias');