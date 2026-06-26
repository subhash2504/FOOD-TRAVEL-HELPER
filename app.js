import { initUI } from './js/ui.js';
import { initMap } from './js/map.js';
import { getCurrentPosition } from './js/gps.js';

/**
 * Bootstraps the application once the DOM is fully loaded.
 */
document.addEventListener('DOMContentLoaded', async () => {
  console.log("Initializing Food Travel Helper app...");
  
  // 1. Initialize UI event bindings and render templates
  initUI();
  
  // 2. Fetch the starting GPS coordinates (Default: Tokyo)
  const startPos = getCurrentPosition();
  
  // 3. Initialize Map Canvas with the default coordinates
  try {
    await initMap('map-canvas', startPos.lat, startPos.lng);
    console.log("Map initialized successfully.");
  } catch (err) {
    console.error("Map initialization failed:", err);
  }
});
