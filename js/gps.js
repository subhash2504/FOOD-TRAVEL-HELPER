import { CITIES } from './db.js';

// Default to Tokyo
let currentPosition = {
  lat: CITIES.tokyo.lat,
  lng: CITIES.tokyo.lng,
  isMock: true,
  cityName: 'tokyo'
};

export function getCurrentPosition() {
  return currentPosition;
}

export function setCurrentPosition(lat, lng, isMock = true, cityName = null) {
  currentPosition = { lat, lng, isMock, cityName };
  // Trigger a custom event to notify elements (like the UI and Map) that GPS has changed
  window.dispatchEvent(new CustomEvent('gps-update', { detail: currentPosition }));
}

/**
 * Attempts to retrieve real hardware GPS coordinates using the browser's Geolocation API.
 */
export function fetchRealGPS() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser."));
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setCurrentPosition(lat, lng, false, 'My Location');
        resolve(currentPosition);
      },
      (error) => {
        let msg = "Could not fetch GPS location. Please check your browser permissions.";
        if (error.code === error.PERMISSION_DENIED) {
          msg = "GPS permission denied. Using simulated location instead.";
        }
        reject(new Error(msg));
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  });
}

/**
 * Haversine Formula: Computes the distance in kilometers between two coordinates
 */
export function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}
