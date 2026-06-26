import { RESTAURANTS, CITIES } from './db.js';
import { getCurrentPosition, getDistance, fetchRealGPS, setCurrentPosition } from './gps.js';
import { initMap, updateMapCenter, plotRestaurants } from './map.js';
import { addToCart, removeFromCart, updateQuantity, clearCart, getCart, startOrderSimulation, cancelOrderSimulation } from './cart.js';
import { getAIRecommendations } from './ai.js';

// DOM Element Selectors
const searchInput = document.getElementById('search-input');
const activeCityBadge = document.getElementById('active-city-badge');
const restaurantCountTitle = document.getElementById('restaurant-count-title');
const restaurantListGrid = document.getElementById('restaurant-list-grid');

// Header elements
const gpsDisplayText = document.getElementById('gps-display-text');
const cartBadgeCount = document.getElementById('cart-badge-count');

// Settings modal elements
const settingsModal = document.getElementById('settings-modal');
const openSettingsBtn = document.getElementById('open-settings-btn');
const closeSettingsModalBtn = document.getElementById('close-settings-modal-btn');
const gmapsKeyInput = document.getElementById('gmaps-key-input');
const saveMapKeyBtn = document.getElementById('save-map-key-btn');
const cityPickerGrid = document.getElementById('city-picker-grid');
const triggerRealGpsBtn = document.getElementById('trigger-real-gps-btn');

// Menu modal elements
const menuModal = document.getElementById('menu-modal');
const closeMenuModalBtn = document.getElementById('close-menu-modal-btn');
const menuRestaurantName = document.getElementById('menu-restaurant-name');
const menuHeroBanner = document.getElementById('menu-hero-banner');
const menuRating = document.getElementById('menu-rating');
const menuPrice = document.getElementById('menu-price');
const menuCuisine = document.getElementById('menu-cuisine');
const menuDistance = document.getElementById('menu-distance');
const menuDescription = document.getElementById('menu-description');
const menuItemsGrid = document.getElementById('menu-items-grid');

// Cart Drawer elements
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.querySelector('.close-drawer-btn');
const emptyCartView = document.getElementById('empty-cart-view');
const cartItemsList = document.getElementById('cart-items-list');
const cartRestaurantTitle = document.getElementById('cart-restaurant-title');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartDelivery = document.getElementById('cart-delivery');
const cartTax = document.getElementById('cart-tax');
const cartTotal = document.getElementById('cart-total');
const checkoutOrderBtn = document.getElementById('checkout-order-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

// AI Assistant elements
const toggleAiBtn = document.getElementById('toggle-ai-btn');
const aiContentWrapper = document.getElementById('ai-content-wrapper');
const generateAiBtn = document.getElementById('generate-ai-btn');
const aiResponseBox = document.getElementById('ai-response-box');
const aiSpeechText = document.getElementById('ai-speech-text');
const aiRecommendationsGrid = document.getElementById('ai-recommendations-grid');

// Delivery Tracker elements
const trackerDrawer = document.getElementById('tracker-drawer');
const trackerMessageText = document.getElementById('tracker-message-text');
const trackerProgressFill = document.getElementById('tracker-progress-fill');
const cancelOrderBtn = document.getElementById('cancel-order-btn');
const driverInfoCard = document.getElementById('driver-info-card');
const stepPlaced = document.getElementById('step-placed');
const stepPreparing = document.getElementById('step-preparing');
const stepDelivering = document.getElementById('step-delivering');
const stepArrived = document.getElementById('step-arrived');

// State variables for filter matching
let activeSearchQuery = "";
let activeDiningMode = "all"; // 'all', 'dinein', 'takeaway', 'delivery'
let activeCity = "tokyo";
let selectedRestaurantMenu = null;

// Initialize all UI modules and bind event listeners
export function initUI() {
  // Bind simple navigation toggles
  bindToggles();
  
  // Bind search and filter events
  bindFilters();
  
  // Bind AI Concierge events
  bindAIConcierge();
  
  // Bind Settings and Custom GPS triggers
  bindSettings();
  
  // Bind Cart action buttons
  bindCartEvents();
  
  // Load stored Google Maps API key if it exists
  const savedKey = localStorage.getItem('food_travel_gmaps_key');
  if (savedKey) {
    gmapsKeyInput.value = savedKey;
  }
  
  // Set initial active state in settings city picker
  updateCityPickerUI();

  // Listen to custom application-wide events
  window.addEventListener('gps-update', (e) => {
    handleGPSChange(e.detail);
  });

  window.addEventListener('cart-update', (e) => {
    handleCartChange(e.detail);
  });

  // Custom event to handle map popup click triggers
  document.addEventListener('select-restaurant', (e) => {
    openRestaurantMenu(e.detail);
  });
  
  // Initial render of restaurant list
  renderRestaurants();
}

/**
 * Handles binding overlay modals, drawers, and details toggles.
 */
function bindToggles() {
  // Settings modal
  openSettingsBtn.addEventListener('click', () => {
    settingsModal.style.display = 'flex';
  });
  closeSettingsModalBtn.addEventListener('click', () => {
    settingsModal.style.display = 'none';
  });
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.style.display = 'none';
  });

  // Cart Drawer
  openCartBtn.addEventListener('click', () => {
    cartDrawerOverlay.style.display = 'block';
  });
  closeCartBtn.addEventListener('click', () => {
    cartDrawerOverlay.style.display = 'none';
  });
  cartDrawerOverlay.addEventListener('click', (e) => {
    if (e.target === cartDrawerOverlay) cartDrawerOverlay.style.display = 'none';
  });

  // Menu Modal
  closeMenuModalBtn.addEventListener('click', () => {
    menuModal.style.display = 'none';
    selectedRestaurantMenu = null;
  });
  menuModal.addEventListener('click', (e) => {
    if (e.target === menuModal) {
      menuModal.style.display = 'none';
      selectedRestaurantMenu = null;
    }
  });

  // Collapsible AI Assistant
  toggleAiBtn.addEventListener('click', () => {
    if (aiContentWrapper.style.display === 'none') {
      aiContentWrapper.style.display = 'flex';
      toggleAiBtn.innerText = '▼';
    } else {
      aiContentWrapper.style.display = 'none';
      toggleAiBtn.innerText = '▶';
    }
  });
}

/**
 * Bind Search inputs and category button tabs
 */
function bindFilters() {
  // Live search keyup event
  searchInput.addEventListener('input', (e) => {
    activeSearchQuery = e.target.value.toLowerCase().trim();
    renderRestaurants();
  });

  // Dining Mode selectors
  const modeButtons = {
    'mode-all': 'all',
    'mode-dinein': 'dinein',
    'mode-takeaway': 'takeaway',
    'mode-delivery': 'delivery'
  };

  Object.entries(modeButtons).forEach(([btnId, mode]) => {
    const btn = document.getElementById(btnId);
    btn.addEventListener('click', () => {
      // Toggle active states
      Object.keys(modeButtons).forEach(id => {
        document.getElementById(id).classList.remove('active');
      });
      btn.classList.add('active');
      activeDiningMode = mode;
      
      renderRestaurants();
    });
  });
}

/**
 * Binds AI advisor selection tags and action click triggers
 */
function bindAIConcierge() {
  // Bind chip click actions inside AI params
  const paramSelectors = ['weather-select', 'time-select', 'diet-select', 'context-select'];
  
  paramSelectors.forEach(containerId => {
    const container = document.getElementById(containerId);
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.param-btn');
      if (!btn) return;
      
      // Deactivate siblings
      Array.from(container.children).forEach(child => child.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Action recommendation button click
  generateAiBtn.addEventListener('click', () => {
    generateAiBtn.innerText = "Analyzing Local Context...";
    generateAiBtn.disabled = true;
    
    setTimeout(() => {
      const activeWeather = document.querySelector('#weather-select .param-btn.active').dataset.val;
      const activeTime = document.querySelector('#time-select .param-btn.active').dataset.val;
      const activeDiet = document.querySelector('#diet-select .param-btn.active').dataset.val;
      const activeContext = document.querySelector('#context-select .param-btn.active').dataset.val;
      
      const rec = getAIRecommendations(activeCity, activeWeather, activeTime, activeContext, activeDiet);
      
      // Render AI dialogue box
      aiSpeechText.innerHTML = formatMarkdownText(rec.adviceText);
      aiRecommendationsGrid.innerHTML = '';
      
      if (rec.recommendedItems.length > 0) {
        rec.recommendedItems.forEach(item => {
          const card = document.createElement('div');
          card.className = 'ai-dish-card';
          card.innerHTML = `
            <img class="ai-dish-img" src="${item.image}" alt="${item.dishName}">
            <div class="ai-dish-info">
              <h4 class="ai-dish-name">${item.dishName}</h4>
              <span class="ai-dish-rest">at ${item.restaurantName}</span>
            </div>
            <div class="ai-dish-price-dist">
              <div class="ai-dish-price">$${item.price.toFixed(2)}</div>
              <div class="ai-dish-dist">📍 ${item.distance.toFixed(1)} km</div>
            </div>
          `;
          card.addEventListener('click', () => {
            // Open restaurant details
            openRestaurantMenu(item.restaurantId);
          });
          aiRecommendationsGrid.appendChild(card);
        });
      }
      
      aiResponseBox.style.display = 'block';
      generateAiBtn.innerText = "Regenerate Recommendations";
      generateAiBtn.disabled = false;
      
      // Scroll to response
      aiResponseBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      
    }, 800);
  });
}

function formatMarkdownText(text) {
  // Convert basic markdown tags into HTML elements
  return text
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

/**
 * GPS and API Settings overlay controllers
 */
function bindSettings() {
  // Save API key
  saveMapKeyBtn.addEventListener('click', () => {
    const key = gmapsKeyInput.value.trim();
    saveMapKeyBtn.innerText = "Saving settings...";
    saveMapKeyBtn.disabled = true;
    
    // Set API and force app reload
    localStorage.setItem('food_travel_gmaps_key', key);
    
    setTimeout(() => {
      location.reload();
    }, 1000);
  });

  // Click handler for city picker list
  cityPickerGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.city-btn');
    if (!btn) return;
    
    const cityKey = btn.dataset.city;
    const details = CITIES[cityKey];
    
    if (details) {
      activeCity = cityKey;
      updateCityPickerUI();
      
      // Set mock position
      setCurrentPosition(details.lat, details.lng, true, cityKey);
      
      settingsModal.style.display = 'none';
      
      // Force AI recommendation hide since city changed
      aiResponseBox.style.display = 'none';
      generateAiBtn.innerText = "Generate AI Recommendations";
    }
  });

  // Request actual GPS coordinates
  triggerRealGpsBtn.addEventListener('click', () => {
    triggerRealGpsBtn.innerText = "Acquiring satellites...";
    triggerRealGpsBtn.disabled = true;
    
    fetchRealGPS()
      .then(pos => {
        triggerRealGpsBtn.innerText = "🛰️ Request Live Device GPS";
        triggerRealGpsBtn.disabled = false;
        settingsModal.style.display = 'none';
        
        // Hide AI recommendations and alert success
        aiResponseBox.style.display = 'none';
        generateAiBtn.innerText = "Generate AI Recommendations";
        
        alert("GPS Success! Relocated map to your device coordinates.");
      })
      .catch(err => {
        triggerRealGpsBtn.innerText = "🛰️ Request Live Device GPS";
        triggerRealGpsBtn.disabled = false;
        alert(err.message);
      });
  });
}

function updateCityPickerUI() {
  Array.from(cityPickerGrid.children).forEach(btn => {
    if (btn.dataset.city === activeCity) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

/**
 * Dynamic render for restaurant lists in the left panel
 */
function renderRestaurants() {
  const currentPos = getCurrentPosition();
  
  // Filter list
  let results = RESTAURANTS;
  
  // Filter by simulated city if location is mock
  if (currentPos.isMock) {
    results = results.filter(r => r.city === currentPos.cityName);
  } else {
    // If real GPS, filter restaurants by a 30km radius from current location
    results = results.filter(r => {
      const dist = getDistance(currentPos.lat, currentPos.lng, r.coordinates.lat, r.coordinates.lng);
      return dist <= 30; // 30km radius limit
    });
  }

  // Filter by active dining mode category
  if (activeDiningMode === 'dinein') {
    results = results.filter(r => r.dineIn);
  } else if (activeDiningMode === 'takeaway') {
    results = results.filter(r => r.takeaway);
  } else if (activeDiningMode === 'delivery') {
    results = results.filter(r => r.delivery);
  }

  // Filter by search text
  if (activeSearchQuery) {
    results = results.filter(r => {
      const matchesName = r.name.toLowerCase().includes(activeSearchQuery);
      const matchesCuisine = r.cuisine.toLowerCase().includes(activeSearchQuery);
      const matchesTags = r.tags.some(tag => tag.toLowerCase().includes(activeSearchQuery));
      const matchesDishes = r.menu.some(dish => dish.name.toLowerCase().includes(activeSearchQuery));
      
      return matchesName || matchesCuisine || matchesTags || matchesDishes;
    });
  }

  // Set header stats
  activeCityBadge.innerText = currentPos.isMock 
    ? CITIES[currentPos.cityName]?.name + ", " + CITIES[currentPos.cityName]?.country 
    : "Live GPS Location";
    
  restaurantCountTitle.innerText = `${results.length} Restaurant${results.length !== 1 ? 's' : ''} Nearby`;

  // Draw cards
  restaurantListGrid.innerHTML = '';
  
  if (results.length === 0) {
    restaurantListGrid.innerHTML = `
      <div class="empty-list-indicator">
        <p>No restaurants match your search or filters.</p>
        <button class="secondary-btn" id="reset-filters-btn" style="margin-top:10px;">Clear Filters</button>
      </div>
    `;
    
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      searchInput.value = '';
      activeSearchQuery = '';
      activeDiningMode = 'all';
      
      // Reset active tabs
      Array.from(document.querySelectorAll('.mode-tag')).forEach(t => t.classList.remove('active'));
      document.getElementById('mode-all').classList.add('active');
      
      renderRestaurants();
    });
    
    plotRestaurants([], currentPos, openRestaurantMenu);
    return;
  }

  // Sort by distance (closest first)
  const resultsWithDistance = results.map(r => ({
    ...r,
    distance: getDistance(currentPos.lat, currentPos.lng, r.coordinates.lat, r.coordinates.lng)
  }));
  
  resultsWithDistance.sort((a, b) => a.distance - b.distance);

  resultsWithDistance.forEach(rest => {
    const isAiRecommended = rest.tags.includes("AI Recommended");
    const card = document.createElement('article');
    card.className = 'restaurant-card glass-panel';
    card.id = `rest-card-${rest.id}`;
    
    card.innerHTML = `
      <div class="restaurant-card-img-wrapper">
        <img class="restaurant-card-img" src="${rest.image}" alt="${rest.name}">
        ${isAiRecommended ? `<span class="restaurant-badge-ai">AI Pick</span>` : ''}
      </div>
      <div class="restaurant-card-info">
        <div class="card-title-header">
          <div class="card-title-row">
            <h3>${rest.name}</h3>
            <span class="rating-badge">⭐ ${rest.rating}</span>
          </div>
          <div class="card-cuisine-price">${rest.cuisine} • ${rest.priceRange}</div>
        </div>
        <p class="card-description">${rest.description}</p>
        <div class="card-tags">
          ${rest.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
        </div>
        <div class="card-meta-bottom">
          <span class="card-distance">📍 ${rest.distance.toFixed(1)} km away</span>
          <div class="card-options">
            ${rest.dineIn ? '<span title="Dine-in available">🍽️</span>' : ''}
            ${rest.takeaway ? '<span title="Takeaway available">🥡</span>' : ''}
            ${rest.delivery ? '<span title="Delivery available">🛵</span>' : ''}
          </div>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => {
      // Focus map coordinates on card click and open details
      updateMapCenter(rest.coordinates.lat, rest.coordinates.lng);
      openRestaurantMenu(rest.id);
    });
    
    restaurantListGrid.appendChild(card);
  });

  // Feed restaurant markers to Leaflet/Google Map layer
  plotRestaurants(resultsWithDistance, currentPos, (restId) => {
    // Scroll active card into view in side list
    const selectedCard = document.getElementById(`rest-card-${restId}`);
    if (selectedCard) {
      selectedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      
      // Highlight card active state
      Array.from(restaurantListGrid.children).forEach(c => c.style.borderColor = 'rgba(255, 255, 255, 0.08)');
      selectedCard.style.borderColor = 'var(--accent)';
    }
  });
}

/**
 * Opens detailed menu list of selected restaurant
 */
function openRestaurantMenu(restId) {
  const rest = RESTAURANTS.find(r => r.id === restId);
  if (!rest) return;

  selectedRestaurantMenu = rest;
  const currentPos = getCurrentPosition();
  const dist = getDistance(currentPos.lat, currentPos.lng, rest.coordinates.lat, rest.coordinates.lng);

  menuRestaurantName.innerText = rest.name;
  menuHeroBanner.style.backgroundImage = `url(${rest.image})`;
  menuRating.innerText = `⭐ ${rest.rating} (${rest.ratingsCount} reviews)`;
  menuPrice.innerText = rest.priceRange;
  menuCuisine.innerText = rest.cuisine;
  menuDistance.innerText = `📍 ${dist.toFixed(1)} km away`;
  menuDescription.innerText = rest.description;

  // Render items
  menuItemsGrid.innerHTML = '';
  
  rest.menu.forEach(dish => {
    const card = document.createElement('div');
    card.className = 'menu-item-card';
    card.innerHTML = `
      <img class="menu-item-img" src="${dish.image || rest.image}" alt="${dish.name}">
      <div class="menu-item-info">
        <div class="menu-item-title-row">
          <h4 class="menu-item-name">${dish.name}</h4>
          ${dish.spicy ? `<span class="spicy-indicator" title="Spicy">🌶️</span>` : ''}
        </div>
        <p class="menu-item-desc">${dish.description}</p>
        <div class="menu-item-price-add">
          <span class="menu-item-price">$${dish.price.toFixed(2)}</span>
          <button class="add-item-btn" data-dish-id="${dish.id}">+</button>
        </div>
      </div>
    `;
    
    // Add to cart click event
    card.querySelector('.add-item-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      
      const cartItems = getCart();
      const currentCartRest = cartItems.length > 0 ? cartItems[0].restaurantId : null;
      
      // Warn if user is ordering from a different restaurant
      if (currentCartRest && currentCartRest !== rest.id) {
        if (!confirm(`Your cart already contains items from a different restaurant. Would you like to clear it and order from ${rest.name}?`)) {
          return;
        }
      }
      
      addToCart({ id: rest.id, name: rest.name }, { ...dish, restaurantId: rest.id });
      
      // Simple visual feedback on addition
      const btn = e.target;
      btn.innerText = '✓';
      btn.style.background = 'var(--success)';
      btn.style.color = 'white';
      
      setTimeout(() => {
        btn.innerText = '+';
        btn.style.background = 'rgba(255, 90, 54, 0.12)';
        btn.style.color = 'var(--accent)';
      }, 800);
    });

    menuItemsGrid.appendChild(card);
  });

  menuModal.style.display = 'flex';
}

/**
 * Actions inside the shopping cart overlay drawer
 */
function bindCartEvents() {
  clearCartBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to clear your cart?")) {
      clearCart();
    }
  });

  // Checkout click initiates order simulator
  checkoutOrderBtn.addEventListener('click', () => {
    const cartItems = getCart();
    if (cartItems.length === 0) return;
    
    const rest = RESTAURANTS.find(r => r.id === cartItems[0].restaurantId);
    const userPos = getCurrentPosition();
    
    if (!rest) return;
    
    // Check if delivery option is supported by restaurant
    if (!rest.delivery) {
      alert(`${rest.name} does not offer delivery. Please select another restaurant or change your dining settings.`);
      return;
    }
    
    // Clear cart and close drawer
    clearCart();
    cartDrawerOverlay.style.display = 'none';
    
    // Open animated delivery tracker drawer at bottom
    trackerDrawer.style.display = 'block';
    
    // Setup stepper progress nodes
    resetStepperUI();
    
    // Fire driver route simulation
    startOrderSimulation(rest, userPos, (progressState) => {
      updateTrackerUI(progressState);
    });
  });

  // Cancel order button
  cancelOrderBtn.addEventListener('click', () => {
    if (confirm("Cancel this order? Your delivery driver will be recalled.")) {
      cancelOrderSimulation();
      trackerDrawer.style.display = 'none';
    }
  });
}

function resetStepperUI() {
  stepPlaced.classList.remove('active');
  stepPreparing.classList.remove('active');
  stepDelivering.classList.remove('active');
  stepArrived.classList.remove('active');
  driverInfoCard.style.display = 'none';
}

function updateTrackerUI(state) {
  trackerMessageText.innerText = state.message;
  trackerProgressFill.style.width = `${state.progress}%`;
  
  if (state.status === 'preparing') {
    stepPlaced.classList.add('active');
    stepPreparing.classList.add('active');
  } else if (state.status === 'delivering') {
    stepPlaced.classList.add('active');
    stepPreparing.classList.add('active');
    stepDelivering.classList.add('active');
    
    // Show driver profile card
    driverInfoCard.style.display = 'flex';
  } else if (state.status === 'arrived') {
    stepPlaced.classList.add('active');
    stepPreparing.classList.add('active');
    stepDelivering.classList.add('active');
    stepArrived.classList.add('active');
    
    // Remove cancel button on arrival
    cancelOrderBtn.style.display = 'none';
    
    // Hide tracker bar after 6 seconds of congratulations
    setTimeout(() => {
      trackerDrawer.style.display = 'none';
      cancelOrderBtn.style.display = 'block'; // reset
    }, 6000);
  }
}

/**
 * Custom application state update handlers
 */
function handleGPSChange(pos) {
  if (pos.isMock) {
    gpsDisplayText.innerText = `GPS: ${CITIES[pos.cityName]?.name} (Simulated)`;
  } else {
    gpsDisplayText.innerText = `GPS: Live Hardware Coordinates`;
  }
  
  // Re-render map and list with new GPS center
  initMap('map-canvas', pos.lat, pos.lng);
  renderRestaurants();
}

function handleCartChange(detail) {
  const { cart, restaurant, totals } = detail;
  
  // Update badge count
  const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadgeCount.innerText = itemsCount;
  
  if (itemsCount === 0) {
    emptyCartView.style.display = 'flex';
    cartItemsList.style.display = 'none';
  } else {
    emptyCartView.style.display = 'none';
    cartItemsList.style.display = 'flex';
    cartRestaurantTitle.innerText = `🛒 Ordering from: ${restaurant.name}`;
    
    // Render list
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
      const row = document.createElement('div');
      row.className = 'cart-item-row';
      row.innerHTML = `
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price-unit">$${item.price.toFixed(2)} each</div>
        </div>
        <div class="cart-qty-controls">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
        </div>
        <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
      `;
      
      // Bind increment/decrement quantity events
      row.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const delta = parseInt(btn.dataset.delta);
          const id = btn.dataset.id;
          updateQuantity(id, delta);
        });
      });

      cartItemsContainer.appendChild(row);
    });
    
    // Update costs
    cartSubtotal.innerText = `$${totals.subtotal.toFixed(2)}`;
    cartDelivery.innerText = `$${totals.deliveryFee.toFixed(2)}`;
    cartTax.innerText = `$${totals.tax.toFixed(2)}`;
    cartTotal.innerText = `$${totals.total.toFixed(2)}`;
  }
}
