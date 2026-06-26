import { RESTAURANTS, CITIES } from './db.js';
import { getDistance, getCurrentPosition } from './gps.js';

/**
 * Simulates an AI recommendation engine by analyzing context and filtering dishes.
 */
export function getAIRecommendations(cityKey, weather, timeOfDay, travelContext, preferences) {
  const currentPos = getCurrentPosition();
  const city = CITIES[cityKey] || CITIES.tokyo;
  
  // Filter restaurants in the active city
  let cityRestaurants = RESTAURANTS.filter(r => r.city === cityKey);
  
  let recommendations = [];
  let greeting = "";
  let intro = "";
  
  // Define greeting based on time of day
  if (timeOfDay === 'morning') {
    greeting = `Good morning in ${city.name}! ☀️`;
  } else if (timeOfDay === 'afternoon') {
    greeting = `Good afternoon in ${city.name}! 🌤️`;
  } else if (timeOfDay === 'evening') {
    greeting = `Good evening in ${city.name}! 🌆`;
  } else {
    greeting = `Late night in ${city.name}! 🌙`;
  }

  // Define weather intro
  if (weather === 'rainy') {
    intro = `It's looking a bit damp outside. Let's find some cozy comfort food to warm you up.`;
  } else if (weather === 'cold') {
    intro = `Brr, it is chilly today! A hearty, warm meal is exactly what you need.`;
  } else if (weather === 'hot') {
    intro = `It is scorching hot today. We recommend something light, refreshing, or a cool drink to beat the heat.`;
  } else {
    intro = `The weather is absolutely perfect! Excellent day to explore local culinary gems.`;
  }

  // Context descriptions
  let contextNote = "";
  if (travelContext === 'couple') {
    contextNote = " Since you are traveling as a couple, we have focused on places with romantic vibes or shareable platters.";
  } else if (travelContext === 'family') {
    contextNote = " As you are with family, we selected spacious, kid-friendly spots that have something for everyone.";
  } else {
    contextNote = " Since you are on a solo adventure, these selections are perfect for counter dining, quick bites, or immersive local spots.";
  }

  // Scan all dishes across city restaurants and rank them based on tags & weather/time mapping
  let scoredDishes = [];
  
  cityRestaurants.forEach(rest => {
    const dist = getDistance(currentPos.lat, currentPos.lng, rest.coordinates.lat, rest.coordinates.lng);
    
    rest.menu.forEach(dish => {
      let score = 50; // base score
      
      // Distance penalty (closer is better)
      score -= dist * 2;
      
      // Preference matching
      if (preferences === 'vegetarian') {
        if (rest.tags.includes('Vegetarian') || dish.name.toLowerCase().includes('matcha') || dish.name.toLowerCase().includes('croissant') || dish.name.toLowerCase().includes('crepe') || dish.name.toLowerCase().includes('margherita') || dish.name.toLowerCase().includes('gelato')) {
          score += 40;
        } else {
          score -= 30; // demote meat dishes
        }
      } else if (preferences === 'spicy') {
        if (dish.spicy || rest.tags.includes('Spicy')) {
          score += 40;
        }
      } else if (preferences === 'sweet') {
        if (rest.tags.includes('Sweet') || dish.name.toLowerCase().includes('tart') || dish.name.toLowerCase().includes('cake') || dish.name.toLowerCase().includes('gelato') || dish.name.toLowerCase().includes('crepe')) {
          score += 45;
        }
      } else if (preferences === 'healthy') {
        if (rest.tags.includes('Healthy') || dish.name.toLowerCase().includes('salad') || dish.name.toLowerCase().includes('mackerel') || dish.name.toLowerCase().includes('tea')) {
          score += 35;
        }
      }
      
      // Weather matching
      if (weather === 'rainy' || weather === 'cold') {
        if (dish.name.toLowerCase().includes('ramen') || dish.name.toLowerCase().includes('soup') || dish.name.toLowerCase().includes('chowder') || dish.name.toLowerCase().includes('stew') || dish.name.toLowerCase().includes('bourguignon')) {
          score += 30;
        }
        if (dish.name.toLowerCase().includes('gelato') || dish.name.toLowerCase().includes('ice')) {
          score -= 20; // demote cold foods
        }
      } else if (weather === 'hot') {
        if (dish.name.toLowerCase().includes('gelato') || dish.name.toLowerCase().includes('matcha') || dish.name.toLowerCase().includes('sushi') || dish.name.toLowerCase().includes('taco')) {
          score += 25;
        }
        if (dish.name.toLowerCase().includes('ramen') || dish.name.toLowerCase().includes('stew')) {
          score -= 20;
        }
      }
      
      // Time of day matching
      if (timeOfDay === 'morning') {
        if (rest.cuisine.includes('Bakery') || rest.cuisine.includes('Cafe') || dish.name.toLowerCase().includes('croissant') || dish.name.toLowerCase().includes('egg') || dish.name.toLowerCase().includes('matcha')) {
          score += 30;
        } else {
          score -= 15; // lunch/dinner foods are less ideal for breakfast
        }
      } else if (timeOfDay === 'night') {
        if (rest.tags.includes('Late Night')) {
          score += 25;
        }
      }
      
      // Context matching
      if (travelContext === 'couple' && rest.tags.includes('Romantic')) {
        score += 20;
      }
      if (travelContext === 'family' && rest.tags.includes('Kid Friendly')) {
        score += 20;
      }
      if (rest.tags.includes('AI Recommended')) {
        score += 15;
      }

      scoredDishes.push({
        restaurant: rest,
        dish: dish,
        score: score,
        distance: dist
      });
    });
  });

  // Sort by score descending
  scoredDishes.sort((a, b) => b.score - a.score);
  
  // Pick top 2 unique dishes
  const selected = [];
  const selectedRestIds = new Set();
  
  for (let item of scoredDishes) {
    if (selected.length >= 2) break;
    // Prefer showing different restaurants if possible
    if (!selectedRestIds.has(item.restaurant.id) || selected.length === 1) {
      selected.push(item);
      selectedRestIds.add(item.restaurant.id);
    }
  }

  // Generate personalized advisory narrative based on the top selection
  let adviceText = `${greeting} ${intro}${contextNote} `;
  
  if (selected.length > 0) {
    const top = selected[0];
    const topRest = top.restaurant;
    const topDish = top.dish;
    
    adviceText += `My primary recommendation is the **${topDish.name}** at ***${topRest.name}*** (just ${top.distance.toFixed(1)} km away). `;
    
    if (weather === 'rainy' || weather === 'cold') {
      adviceText += `It is the ultimate hot, comforting treat for a day like this! `;
    } else if (preferences === 'spicy' && topDish.spicy) {
      adviceText += `It packs a fantastic kick that matches your spicy craving perfectly. `;
    } else if (preferences === 'sweet') {
      adviceText += `It is the perfect artisanal sweet reward for your travels. `;
    } else {
      adviceText += `It is highly rated by travelers and exemplifies local culinary traditions. `;
    }
    
    adviceText += `I also suggest checking out ***${selected[1].restaurant.name}*** for the **${selected[1].dish.name}** as a wonderful alternative.`;
  } else {
    adviceText += "No specific matches found for your active filter combo, but feel free to explore our full list of highly rated nearby dining spots!";
  }

  return {
    adviceText,
    recommendedItems: selected.map(item => ({
      restaurantId: item.restaurant.id,
      restaurantName: item.restaurant.name,
      dishId: item.dish.id,
      dishName: item.dish.name,
      price: item.dish.price,
      image: item.dish.image || item.restaurant.image,
      score: item.score,
      distance: item.distance
    }))
  };
}
