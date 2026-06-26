// Rich database of restaurants in major tourist destinations

export const CITIES = {
  tokyo: {
    name: "Tokyo",
    country: "Japan",
    lat: 35.6580,
    lng: 139.7016,
    zoom: 14,
    description: "Experience the ultimate culinary capital of the world, from neon-lit ramen alleys to quiet sushi bars."
  },
  rome: {
    name: "Rome",
    country: "Italy",
    lat: 41.8902,
    lng: 12.4922,
    zoom: 14,
    description: "Indulge in timeless Italian classics, wood-fired pizzas, and artisan gelatos near historic ruins."
  },
  san_francisco: {
    name: "San Francisco",
    country: "USA",
    lat: 37.7879,
    lng: -122.4074,
    zoom: 14,
    description: "Savor progressive California cuisine, fresh seafood, and famous sourdough bread in the Bay Area."
  },
  paris: {
    name: "Paris",
    country: "France",
    lat: 48.8584,
    lng: 2.2945,
    zoom: 14,
    description: "Explore exquisite French bistros, flaky pastries, and cozy street corner cafes in the City of Light."
  }
};

export const RESTAURANTS = [
  // --- TOKYO ---
  {
    id: "t1",
    city: "tokyo",
    name: "Harajuku Ramen Ichiraku",
    cuisine: "Ramen",
    rating: 4.9,
    ratingsCount: 842,
    priceRange: "$",
    coordinates: { lat: 35.6698, lng: 139.7020 },
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: true,
    tags: ["AI Recommended", "Quick Bite", "Spicy", "Authentic"],
    description: "Famous for our 24-hour slow-simmered pork bone broth (Tonkotsu) and hand-pulled noodles.",
    menu: [
      { id: "t1-1", name: "Signature Tonkotsu Ramen", price: 12.50, description: "Rich pork broth, chashu pork belly, soft-boiled egg, and nori seaweed.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=150&q=80", spicy: true },
      { id: "t1-2", name: "Black Garlic Mayu Ramen", price: 13.50, description: "Our rich Tonkotsu broth infused with toasted black garlic oil.", image: "https://images.unsplash.com/photo-1591814468924-caf7f582328a?auto=format&fit=crop&w=150&q=80", spicy: false },
      { id: "t1-3", name: "Crispy Pork Gyoza", price: 6.00, description: "Pan-fried pork and cabbage dumplings with soy-vinegar dipping sauce.", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "t2",
    city: "tokyo",
    name: "Shibuya Sushi Ken",
    cuisine: "Sushi",
    rating: 4.8,
    ratingsCount: 412,
    priceRange: "$$$",
    coordinates: { lat: 35.6592, lng: 139.7001 },
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: false,
    delivery: true,
    tags: ["Authentic", "Romantic", "Premium"],
    description: "Traditional Edomae sushi prepared right in front of you by Master Chef Kenji.",
    menu: [
      { id: "t2-1", name: "Chef's Omakase Platter", price: 45.00, description: "10 pieces of premium seasonal nigiri selected by the chef.", image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=150&q=80" },
      { id: "t2-2", name: "Premium Bluefin Tuna Trio", price: 22.00, description: "Three pieces of tuna nigiri: Otoro (fatty), Chutoro (medium), and Akami (lean).", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=150&q=80" },
      { id: "t2-3", name: "Salmon Avocado Roll", price: 12.00, description: "Fresh Atlantic salmon, avocado, and toasted sesame seeds.", image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "t3",
    city: "tokyo",
    name: "Yoyogi Bento & Matcha",
    cuisine: "Japanese Cafe",
    rating: 4.6,
    ratingsCount: 189,
    priceRange: "$$",
    coordinates: { lat: 35.6720, lng: 139.6970 },
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: false,
    tags: ["Healthy", "Casual", "AI Recommended"],
    description: "Relaxing cafe serving traditional bento boxes, organic matcha, and green tea desserts.",
    menu: [
      { id: "t3-1", name: "Chicken Teriyaki Bento", price: 15.00, description: "Grilled chicken teriyaki, rice, pickled radish, edamame, and tamagoyaki.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80" },
      { id: "t3-2", name: "Ceremonial Uji Matcha Latte", price: 6.50, description: "Premium grade Uji matcha whisked with your choice of milk.", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=150&q=80" },
      { id: "t3-3", name: "Matcha Lava Cake", price: 8.00, description: "Warm matcha cake with a molten matcha chocolate center.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "t4",
    city: "tokyo",
    name: "Golden Gai Yakitori",
    cuisine: "Izakaya",
    rating: 4.7,
    ratingsCount: 312,
    priceRange: "$$",
    coordinates: { lat: 35.6938, lng: 139.7042 },
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: false,
    delivery: false,
    tags: ["Authentic", "Late Night", "Crowded"],
    description: "Atmospheric alleyways Izakaya specializing in charcoal-grilled skewers and cold sake.",
    menu: [
      { id: "t4-1", name: "Yakitori Platter (5 Skewers)", price: 11.00, description: "Assortment of chicken thigh, chicken breast, green onion, and skin skewers.", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=150&q=80" },
      { id: "t4-2", name: "Salt-Grilled Mackerel", price: 8.50, description: "Crisp-skinned mackerel served with grated daikon radish.", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=150&q=80" }
    ]
  },

  // --- ROME ---
  {
    id: "r1",
    city: "rome",
    name: "Trattoria da Enzo",
    cuisine: "Italian",
    rating: 4.9,
    ratingsCount: 1120,
    priceRange: "$$",
    coordinates: { lat: 41.8882, lng: 12.4795 },
    image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: true,
    tags: ["AI Recommended", "Authentic", "Romantic"],
    description: "Cozy Trastevere eatery famous for Rome's four classic pasta dishes.",
    menu: [
      { id: "r1-1", name: "Rigatoni alla Carbonara", price: 14.00, description: "Rigatoni pasta with egg yolk, pecorino romano, guanciale, and black pepper.", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=150&q=80" },
      { id: "r1-2", name: "Tonnarelli Cacio e Pepe", price: 13.00, description: "Thick homemade spaghetti tossed in pecorino romano cheese and cracked pepper.", image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=150&q=80" },
      { id: "r1-3", name: "Homemade Tiramisu", price: 6.50, description: "Rich layers of mascarpone cheese, espresso-soaked ladyfingers, and cocoa powder.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "r2",
    city: "rome",
    name: "Pizzeria Navona",
    cuisine: "Pizza",
    rating: 4.7,
    ratingsCount: 654,
    priceRange: "$",
    coordinates: { lat: 41.8988, lng: 12.4730 },
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: true,
    tags: ["Quick Bite", "Casual", "Kid Friendly"],
    description: "Wood-fired Roman thin-crust pizza in a buzzing square.",
    menu: [
      { id: "r2-1", name: "Pizza Margherita", price: 9.50, description: "Tomato sauce, fresh mozzarella, olive oil, and fresh basil.", image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=150&q=80" },
      { id: "r2-2", name: "Pizza Diavola", price: 11.50, description: "Tomato sauce, mozzarella, spicy salami, and chili oil.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80", spicy: true },
      { id: "r2-3", name: "Supplì al Telefono (2pcs)", price: 4.00, description: "Fried rice balls stuffed with tomato meat sauce and melting mozzarella.", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "r3",
    city: "rome",
    name: "Gelateria del Teatro",
    cuisine: "Dessert & Cafe",
    rating: 4.8,
    ratingsCount: 923,
    priceRange: "$",
    coordinates: { lat: 41.9004, lng: 12.4682 },
    image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=500&q=80",
    dineIn: false,
    takeaway: true,
    delivery: false,
    tags: ["AI Recommended", "Sweet", "Vegetarian"],
    description: "Artisan gelato crafted with natural ingredients in a picturesque medieval alley.",
    menu: [
      { id: "r3-1", name: "Artisanal Gelato - Large Cone", price: 5.50, description: "Choose up to 3 flavors (White Peach, Pistachio, Lavender, Dark Chocolate).", image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=150&q=80" },
      { id: "r3-2", name: "Espresso Romano", price: 2.00, description: "Single shot of espresso served with a twist of lemon peel.", image: "https://images.unsplash.com/photo-1510972527409-cef7e29931b6?auto=format&fit=crop&w=150&q=80" }
    ]
  },

  // --- SAN FRANCISCO ---
  {
    id: "s1",
    city: "san_francisco",
    name: "Fog Harbor Fish House",
    cuisine: "Seafood",
    rating: 4.8,
    ratingsCount: 2210,
    priceRange: "$$$",
    coordinates: { lat: 37.8090, lng: -122.4101 },
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: false,
    tags: ["AI Recommended", "Scenic", "Seafood"],
    description: "Award-winning dining on Pier 39 offering fresh seafood and waterfront Golden Gate views.",
    menu: [
      { id: "s1-1", name: "Sourdough Clam Chowder Bread Bowl", price: 16.00, description: "Award-winning creamy clam chowder served in a fresh Boudin sourdough bowl.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=150&q=80" },
      { id: "s1-2", name: "Dungeness Crab Garlic Noodles", price: 34.00, description: "Half-crab served over buttery wok-fried garlic noodles.", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=150&q=80" },
      { id: "s1-3", name: "Seafood Cioppino", price: 38.00, description: "Classic San Francisco tomato-seafood stew with crab, shrimp, clams, and fish.", image: "https://images.unsplash.com/photo-1534080391025-a87b9980d826?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "s2",
    city: "san_francisco",
    name: "The Mission Taqueria",
    cuisine: "Mexican",
    rating: 4.7,
    ratingsCount: 780,
    priceRange: "$",
    coordinates: { lat: 37.7600, lng: -122.4190 },
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: true,
    tags: ["Quick Bite", "Spicy", "Late Night"],
    description: "Authentic, oversized Mission-style burritos wrapped in foil.",
    menu: [
      { id: "s2-1", name: "Super Mission Burrito", price: 12.95, description: "Huge flour tortilla filled with carne asada, rice, beans, sour cream, cheese, and guacamole.", image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?auto=format&fit=crop&w=150&q=80" },
      { id: "s2-2", name: "Street Taco Trio", price: 9.00, description: "Three double-corn tortilla tacos with al pastor, onions, cilantro, and spicy salsa verde.", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=150&q=80", spicy: true }
    ]
  },
  {
    id: "s3",
    city: "san_francisco",
    name: "Golden Gate Bakery & Dim Sum",
    cuisine: "Asian Bakery",
    rating: 4.6,
    ratingsCount: 521,
    priceRange: "$",
    coordinates: { lat: 37.7958, lng: -122.4065 },
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
    dineIn: false,
    takeaway: true,
    delivery: true,
    tags: ["AI Recommended", "Sweet", "Quick Bite"],
    description: "Chinatown hotspot famous for warm egg tarts and freshly steamed pork buns.",
    menu: [
      { id: "s3-1", name: "Famous Warm Egg Tart (3pcs)", price: 7.50, description: "Flaky puff pastry filled with warm, sweet egg custard.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80" },
      { id: "s3-2", name: "Baked BBQ Pork Buns (Cha Siu Bao)", price: 6.00, description: "Sweet yeast dough buns stuffed with savory roasted barbecue pork.", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=150&q=80" }
    ]
  },

  // --- PARIS ---
  {
    id: "p1",
    city: "paris",
    name: "Le Bistrot de la Tour",
    cuisine: "French",
    rating: 4.8,
    ratingsCount: 954,
    priceRange: "$$$",
    coordinates: { lat: 48.8550, lng: 2.2980 },
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: false,
    delivery: false,
    tags: ["AI Recommended", "Romantic", "Premium"],
    description: "Elegant neighborhood bistro offering fine French classics, footsteps from the Eiffel Tower.",
    menu: [
      { id: "p1-1", name: "Boeuf Bourguignon", price: 24.00, description: "Tender beef braised in red Burgundy wine, beef broth, carrots, garlic, and pearl onions.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=150&q=80" },
      { id: "p1-2", name: "Escargots de Bourgogne (6pcs)", price: 12.00, description: "Snails baked in their shells with rich garlic, parsley, and butter sauce.", image: "https://images.unsplash.com/photo-1534080391025-a87b9980d826?auto=format&fit=crop&w=150&q=80" },
      { id: "p1-3", name: "Crème Brûlée", price: 8.50, description: "Rich custard base topped with a layer of hardened caramelized sugar.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "p2",
    city: "paris",
    name: "La Parisienne Bakery",
    cuisine: "Bakery & Cafe",
    rating: 4.9,
    ratingsCount: 1410,
    priceRange: "$",
    coordinates: { lat: 48.8512, lng: 2.3015 },
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: true,
    tags: ["AI Recommended", "Quick Bite", "Sweet"],
    description: "Award-winning baguette maker offering fresh pastries and hot coffees.",
    menu: [
      { id: "p2-1", name: "Butter Croissant", price: 2.20, description: "Light, flaky, and buttery layers of laminated dough.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=150&q=80" },
      { id: "p2-2", name: "Pain au Chocolat", price: 2.40, description: "Traditional sweet pastry filled with dark chocolate bars.", image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=150&q=80" },
      { id: "p2-3", name: "Ham & Gruyere Baguette Sandwich", price: 6.50, description: "Famous award baguette with Parisian ham, gruyere cheese, and French butter.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80" }
    ]
  },
  {
    id: "p3",
    city: "paris",
    name: "Creperie de l'Ours",
    cuisine: "Crepes",
    rating: 4.7,
    ratingsCount: 423,
    priceRange: "$$",
    coordinates: { lat: 48.8630, lng: 2.2890 },
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=500&q=80",
    dineIn: true,
    takeaway: true,
    delivery: true,
    tags: ["Casual", "Sweet", "Vegetarian"],
    description: "Authentic Breton sweet crepes and savory buckwheat galettes.",
    menu: [
      { id: "p3-1", name: "La Complete Galette", price: 11.50, description: "Savory buckwheat crepe filled with egg, ham, and melted gruyere cheese.", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=150&q=80" },
      { id: "p3-2", name: "Nutella Strawberry Crepe", price: 7.50, description: "Sweet crepe loaded with creamy Nutella, fresh strawberries, and whipped cream.", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=150&q=80" }
    ]
  }
];
