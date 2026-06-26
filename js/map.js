import { getDistance } from './gps.js';

let activeEngine = 'leaflet'; // 'leaflet' or 'google'
let mapInstance = null;       // Holds L.Map or google.maps.Map
let markers = [];             // Holds restaurant markers
let userMarker = null;        // Holds user position marker
let driverMarker = null;      // Holds delivery driver marker
let mapContainerId = 'map-canvas';

// Helper to get cuisine emojis
function getCuisineEmoji(cuisine) {
  const map = {
    'Ramen': '🍜',
    'Sushi': '🍣',
    'Japanese Cafe': '🍵',
    'Izakaya': '🍶',
    'Italian': '🍝',
    'Pizza': '🍕',
    'Dessert & Cafe': '🍨',
    'Seafood': '🦀',
    'Mexican': '🌮',
    'Asian Bakery': '🥮',
    'French': '🍷',
    'Bakery & Cafe': '🥐',
    'Crepes': '🥞'
  };
  return map[cuisine] || '🍔';
}

export function getActiveEngine() {
  return activeEngine;
}

export function getGoogleMapsKey() {
  return localStorage.getItem('food_travel_gmaps_key') || '';
}

export function setGoogleMapsKey(key) {
  if (key && key.trim()) {
    localStorage.setItem('food_travel_gmaps_key', key.trim());
  } else {
    localStorage.removeItem('food_travel_gmaps_key');
  }
}

/**
 * Initializes the map using the selected engine
 */
export async function initMap(containerId, lat, lng, zoom = 14) {
  mapContainerId = containerId;
  const key = getGoogleMapsKey();
  
  // Clear any existing map HTML
  const container = document.getElementById(containerId);
  if (container) container.innerHTML = '';
  
  mapInstance = null;
  markers = [];
  userMarker = null;
  driverMarker = null;

  if (key) {
    try {
      await loadGoogleMapsScript(key);
      activeEngine = 'google';
      initGoogleMap(container, lat, lng, zoom);
      return;
    } catch (err) {
      console.error("Google Maps failed to load. Falling back to Leaflet.", err);
    }
  }
  
  // Fallback to Leaflet
  activeEngine = 'leaflet';
  initLeafletMap(container, lat, lng, zoom);
}

/**
 * Loads Google Maps JS SDK dynamically
 */
function loadGoogleMapsScript(key) {
  return new Promise((resolve, reject) => {
    if (window.google && window.google.maps) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=geometry`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = (e) => reject(e);
    document.head.appendChild(script);
  });
}

function initLeafletMap(container, lat, lng, zoom) {
  if (typeof L === 'undefined') {
    console.error("Leaflet library not loaded yet.");
    return;
  }
  mapInstance = L.map(container).setView([lat, lng], zoom);
  
  // High quality dark themed map tiles (CartoDB Dark Matter)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }).addTo(mapInstance);

  updateUserMarkerLeaflet(lat, lng);
}

function initGoogleMap(container, lat, lng, zoom) {
  const mapOptions = {
    center: { lat, lng },
    zoom: zoom,
    styles: [
      { "elementType": "geometry", "stylers": [{ "color": "#212121" }] },
      { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
      { "elementType": "labels.text.fill", "stylers": [{ "color": "#757575" }] },
      { "elementType": "labels.text.stroke", "stylers": [{ "color": "#212121" }] },
      { "featureType": "administrative", "elementType": "geometry", "stylers": [{ "color": "#757575" }] },
      { "featureType": "poi", "elementType": "geometry", "stylers": [{ "color": "#181818" }] },
      { "featureType": "road", "elementType": "geometry.fill", "stylers": [{ "color": "#2c2c2c" }] },
      { "featureType": "road", "elementType": "geometry.stroke", "stylers": [{ "color": "#212121" }] },
      { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#000000" }] }
    ],
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    scaleControl: true,
    streetViewControl: false,
    rotateControl: false,
    fullscreenControl: false
  };
  
  mapInstance = new google.maps.Map(container, mapOptions);
  updateUserMarkerGoogle(lat, lng);
}

/**
 * Updates the map view center
 */
export function updateMapCenter(lat, lng) {
  if (!mapInstance) return;
  
  if (activeEngine === 'leaflet') {
    mapInstance.setView([lat, lng], mapInstance.getZoom());
    updateUserMarkerLeaflet(lat, lng);
  } else {
    mapInstance.setCenter({ lat, lng });
    updateUserMarkerGoogle(lat, lng);
  }
}

function updateUserMarkerLeaflet(lat, lng) {
  if (!mapInstance) return;
  if (userMarker) {
    userMarker.setLatLng([lat, lng]);
  } else {
    const userPin = L.divIcon({
      html: `<div class="map-user-pin"><div class="ping"></div><div class="dot"></div></div>`,
      className: 'custom-user-pin-container',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    userMarker = L.marker([lat, lng], { icon: userPin, zIndexOffset: 1000 }).addTo(mapInstance);
  }
}

function updateUserMarkerGoogle(lat, lng) {
  if (!mapInstance) return;
  if (userMarker) {
    userMarker.setPosition({ lat, lng });
  } else {
    // Create custom HTML element marker for user
    const pinDiv = document.createElement('div');
    pinDiv.className = 'custom-user-pin-container';
    pinDiv.innerHTML = `<div class="map-user-pin"><div class="ping"></div><div class="dot"></div></div>`;
    
    userMarker = new google.maps.Marker({
      position: { lat, lng },
      map: mapInstance,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 0 // Hide default icon
      },
      label: {
        text: '📍',
        color: '#ff5a36'
      },
      zIndex: 1000
    });
  }
}

/**
 * Clear existing markers from the map
 */
export function clearMarkers() {
  if (activeEngine === 'leaflet') {
    markers.forEach(m => mapInstance.removeLayer(m));
  } else {
    markers.forEach(m => m.setMap(null));
  }
  markers = [];
}

/**
 * Plots restaurants on the map
 */
export function plotRestaurants(restaurants, currentPos, onSelectRestaurant) {
  if (!mapInstance) return;
  clearMarkers();
  
  restaurants.forEach(rest => {
    const dist = getDistance(currentPos.lat, currentPos.lng, rest.coordinates.lat, rest.coordinates.lng);
    const emoji = getCuisineEmoji(rest.cuisine);
    
    if (activeEngine === 'leaflet') {
      const restIcon = L.divIcon({
        html: `<div class="map-restaurant-pin" id="leaflet-pin-${rest.id}"><span class="emoji">${emoji}</span></div>`,
        className: 'custom-restaurant-pin-container',
        iconSize: [40, 40],
        iconAnchor: [20, 40]
      });
      
      const marker = L.marker([rest.coordinates.lat, rest.coordinates.lng], { icon: restIcon })
        .addTo(mapInstance)
        .bindPopup(`
          <div class="map-popup">
            <h3>${rest.name}</h3>
            <p>⭐️ ${rest.rating} (${rest.ratingsCount} reviews) • ${rest.priceRange}</p>
            <p>📍 ${rest.cuisine} • ${dist.toFixed(1)} km away</p>
            <button class="popup-select-btn" onclick="document.dispatchEvent(new CustomEvent('select-restaurant', {detail: '${rest.id}'}))">View Details</button>
          </div>
        `);
      
      marker.on('click', () => {
        // Highlight active card
        onSelectRestaurant(rest.id);
      });
      
      markers.push(marker);
      
    } else {
      // Google Maps marker
      const marker = new google.maps.Marker({
        position: rest.coordinates,
        map: mapInstance,
        title: rest.name,
        label: emoji,
        zIndex: 500
      });
      
      const infowindow = new google.maps.InfoWindow({
        content: `
          <div class="map-popup">
            <h3 style="margin:0 0 5px; color:#fff; font-family:sans-serif;">${rest.name}</h3>
            <p style="margin:0 0 5px; color:#ccc; font-size:12px;">⭐️ ${rest.rating} • ${rest.priceRange} • ${rest.cuisine}</p>
            <p style="margin:0 0 10px; color:#aaa; font-size:12px;">${dist.toFixed(1)} km away</p>
            <button style="background:#ff5a36; border:none; color:white; padding:5px 10px; border-radius:4px; cursor:pointer;" onclick="document.dispatchEvent(new CustomEvent('select-restaurant', {detail: '${rest.id}'}))">View Details</button>
          </div>
        `
      });
      
      marker.addListener('click', () => {
        infowindow.open(mapInstance, marker);
        onSelectRestaurant(rest.id);
      });
      
      markers.push(marker);
    }
  });
}

/**
 * Updates the delivery driver marker position on the map
 */
export function updateDriverPosition(lat, lng) {
  if (!mapInstance) return;
  
  if (activeEngine === 'leaflet') {
    if (driverMarker) {
      driverMarker.setLatLng([lat, lng]);
    } else {
      const motoIcon = L.divIcon({
        html: `<div class="map-driver-pin">🛵<div class="driver-pulse"></div></div>`,
        className: 'custom-driver-pin-container',
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });
      driverMarker = L.marker([lat, lng], { icon: motoIcon, zIndexOffset: 2000 }).addTo(mapInstance);
    }
    // Pan slightly to keep driver and user on screen if needed, or center on driver
    mapInstance.panTo([lat, lng]);
  } else {
    // Google Maps
    if (driverMarker) {
      driverMarker.setPosition({ lat, lng });
    } else {
      driverMarker = new google.maps.Marker({
        position: { lat, lng },
        map: mapInstance,
        label: '🛵',
        zIndex: 2000
      });
    }
    mapInstance.panTo({ lat, lng });
  }
}

/**
 * Removes the delivery driver marker
 */
export function removeDriverMarker() {
  if (!driverMarker || !mapInstance) return;
  
  if (activeEngine === 'leaflet') {
    mapInstance.removeLayer(driverMarker);
  } else {
    driverMarker.setMap(null);
  }
  driverMarker = null;
}
