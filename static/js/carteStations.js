// fonction qui permet d'ajouter un nombre de jours a une date
Date.prototype.addDays = function(days) {
    var date = new Date(this.valueOf());
    date.setDate(date.getDate() + days);
    return date;
}

// Icones
var sun = L.icon({
//    iconUrl: './images/sun.png',
    iconUrl: urls.iconSun,
    iconSize: [20, 20],
    iconAnchor: [18, -10]
});

var elec = L.icon({
    iconUrl: './images/electric.png',
    iconSize: [10, 20],
    iconAnchor: [18, -10]
});

var adsl = L.icon({
    iconUrl: './images/adsl.png',
    iconSize: [17, 17],
    iconAnchor: [2, -10]
});

var port = L.icon({
    iconUrl: './images/3g.png',
    iconSize: [13, 13],
    iconAnchor: [2, -12]
});

var map;
window.onload = function () {
    // Calque
    //fond = L.tileLayer('http://{s}.tile.stamen.com/terrain/{z}/{x}/{y}.png', {});
    fond = L.tileLayer('http://server.arcgisonline.com/arcgis/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {});

    // Carte
    map = L.map("map", {zoomControl:false });
    fond.addTo(map);
    map.setView([43.5, 0.7], 8);

    // Affichage d'une station sur la carte

    var random = Math.floor( Math.random() * 200000 ) + 1;
    //var url = './xml/reseau.xml?rnd=' + random;
    var url = urls.reseauXml + "?rnd=" + random;
    var xhr_object = new XMLHttpRequest();
    xhr_object.open('GET', url);
    xhr_object.addEventListener('readystatechange', function () {
        if (xhr_object.readyState === XMLHttpRequest.DONE && xhr_object.status === 200) {
            var stations = xhr_object.responseXML.getElementsByTagName("station");
            affiche_stations(stations);
            frise_stations(stations);
        }
    });
    xhr_object.send(null);
}
