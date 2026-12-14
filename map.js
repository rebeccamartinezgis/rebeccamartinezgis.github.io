// =========================================================
// Leaflet web map for the portfolio
// Sample data only: replace with your own GeoJSON layers.
// =========================================================

// 1. Create the map, centred on the Fraser Valley, BC
//    setView([latitude, longitude], zoom level)
const map = L.map("leaflet-map", { scrollWheelZoom: false }).setView([49.15, -122.45], 9);

// 2. Basemap: OpenStreetMap tiles (free; the attribution is required)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// 3. Earthy-coloured circle markers to match the site theme
const markerStyle = {
  radius: 9,
  color: "#3d542c",       // outline: moss green
  weight: 2,
  fillColor: "#d9c39a",   // fill: wheat
  fillOpacity: 0.95
};

// 4. Sample points as GeoJSON
//    Note: GeoJSON coordinates are [longitude, latitude], the reverse of setView!
const samplePlaces = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Sumas Prairie",
        description: "Study area for my 2021 flood and farmland research project."
      },
      geometry: { type: "Point", coordinates: [-122.13, 49.07] }
    },
    {
      type: "Feature",
      properties: {
        name: "BCIT Burnaby Campus",
        description: "Where I'm completing my Advanced Diploma in GIS."
      },
      geometry: { type: "Point", coordinates: [-123.0016, 49.2504] }
    }
  ]
};

// 5. Add the points to the map, with a popup for each one
L.geoJSON(samplePlaces, {
  pointToLayer: (feature, latlng) => L.circleMarker(latlng, markerStyle),
  onEachFeature: (feature, layer) => {
    layer.bindPopup(
      `<strong>${feature.properties.name}</strong><br>${feature.properties.description}`
    );
  }
}).addTo(map);

// 6. Sample study-area outline (a rough placeholder rectangle, not real boundaries)
//    To use your own polygon instead, export a GeoJSON from QGIS/ArcGIS Pro,
//    save it in your repository (e.g. data/study_area.geojson) and load it like this:
//
//    fetch("data/study_area.geojson")
//      .then(response => response.json())
//      .then(data => L.geoJSON(data, { style: areaStyle }).addTo(map));
const areaStyle = {
  color: "#b5654a",        // outline: clay
  weight: 2,
  dashArray: "6 4",
  fillColor: "#a3b18a",    // fill: sage
  fillOpacity: 0.25
};

L.rectangle([[49.02, -122.25], [49.12, -122.02]], areaStyle)
  .bindPopup("<strong>Approximate study area</strong><br>Placeholder outline. Replace with real project data.")
  .addTo(map);
