import { updateDriverPosition, removeDriverMarker } from './map.js';

let cart = [];
let currentRestaurant = null; // Cart can only hold items from one restaurant at a time
let orderStatus = 'none'; // 'none', 'preparing', 'delivering', 'arrived'
let trackingInterval = null;

export function getCart() {
  return cart;
}

export function getCurrentCartRestaurant() {
  return currentRestaurant;
}

export function addToCart(restaurant, item) {
  // If cart has items from another restaurant, clear it first
  if (currentRestaurant && currentRestaurant.id !== restaurant.id) {
    cart = [];
  }
  
  currentRestaurant = restaurant;
  
  const existing = cart.find(cartItem => cartItem.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...item,
      quantity: 1
    });
  }
  
  triggerCartUpdate();
}

export function removeFromCart(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  if (cart.length === 0) {
    currentRestaurant = null;
  }
  triggerCartUpdate();
}

export function updateQuantity(itemId, delta) {
  const item = cart.find(item => item.id === itemId);
  if (!item) return;
  
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(itemId);
  } else {
    triggerCartUpdate();
  }
}

export function clearCart() {
  cart = [];
  currentRestaurant = null;
  triggerCartUpdate();
}

export function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 3.50 : 0;
  const tax = subtotal * 0.10; // 10% tax
  const total = subtotal + deliveryFee + tax;
  
  return {
    subtotal,
    deliveryFee,
    tax,
    total
  };
}

function triggerCartUpdate() {
  window.dispatchEvent(new CustomEvent('cart-update', {
    detail: {
      cart,
      restaurant: currentRestaurant,
      totals: getCartTotals()
    }
  }));
}

/**
 * Simulates placing an order and tracks delivery animation
 */
export function startOrderSimulation(restaurant, userCoords, onProgress) {
  if (trackingInterval) clearInterval(trackingInterval);
  
  orderStatus = 'preparing';
  onProgress({ status: 'preparing', message: 'Chef is preparing your meal...', progress: 10 });
  
  // Phase 1: Preparing (cooking) - 5 seconds
  setTimeout(() => {
    orderStatus = 'delivering';
    simulateDelivery(restaurant.coordinates, userCoords, onProgress);
  }, 5000);
}

function simulateDelivery(startCoords, endCoords, onProgress) {
  const duration = 12000; // 12 seconds delivery ride
  const intervalTime = 150; // update location every 150ms
  const steps = duration / intervalTime;
  let currentStep = 0;
  
  onProgress({
    status: 'delivering',
    message: 'Delivery rider is on the way!',
    progress: 40,
    driverCoords: startCoords
  });
  
  trackingInterval = setInterval(() => {
    currentStep++;
    const progressRatio = currentStep / steps;
    
    // Linearly interpolate coordinates between restaurant and user
    const currentLat = startCoords.lat + (endCoords.lat - startCoords.lat) * progressRatio;
    const currentLng = startCoords.lng + (endCoords.lng - startCoords.lng) * progressRatio;
    
    // Add a tiny sinusoidal jitter to simulate street curves rather than a straight line
    const jitterFactor = 0.0003 * Math.sin(progressRatio * Math.PI * 4);
    const simulatedLat = currentLat + jitterFactor;
    const simulatedLng = currentLng - jitterFactor;
    
    // Update marker on active map
    updateDriverPosition(simulatedLat, simulatedLng);
    
    // Calculate total order progress percent (from 40% to 95%)
    const pct = 40 + (55 * progressRatio);
    
    // Est minutes remaining (mock)
    const minutesRemaining = Math.max(1, Math.ceil((1 - progressRatio) * 5));
    
    onProgress({
      status: 'delivering',
      message: `Rider is ${minutesRemaining} min away...`,
      progress: pct,
      driverCoords: { lat: simulatedLat, lng: simulatedLng }
    });
    
    if (currentStep >= steps) {
      clearInterval(trackingInterval);
      orderStatus = 'arrived';
      
      onProgress({
        status: 'arrived',
        message: 'Your food has arrived! Enjoy!',
        progress: 100
      });
      
      // Clean up delivery driver after a delay
      setTimeout(() => {
        removeDriverMarker();
      }, 5000);
    }
  }, intervalTime);
}

export function cancelOrderSimulation() {
  if (trackingInterval) {
    clearInterval(trackingInterval);
    trackingInterval = null;
  }
  removeDriverMarker();
  orderStatus = 'none';
}
