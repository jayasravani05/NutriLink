/**
 * Nutrition database - mapping common food items to nutrition data
 */
const nutritionDatabase = {
  // Dairy
  'milk': { calories: 150, protein: 8, carbs: 12, fat: 8, fiber: 0, sugar: 12, sodium: 120 },
  'yogurt': { calories: 100, protein: 10, carbs: 12, fat: 2.5, fiber: 0, sugar: 9, sodium: 75 },
  'cheese': { calories: 110, protein: 7, carbs: 1, fat: 9, fiber: 0, sugar: 0, sodium: 180 },
  
  // Grains
  'bread': { calories: 80, protein: 4, carbs: 15, fat: 1, fiber: 2, sugar: 1, sodium: 150 },
  'rice': { calories: 200, protein: 4, carbs: 45, fat: 0.5, fiber: 1, sugar: 0, sodium: 0 },
  'pasta': { calories: 200, protein: 7, carbs: 42, fat: 1, fiber: 2, sugar: 1, sodium: 0 },
  
  // Proteins
  'chicken': { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, sodium: 74 },
  'egg': { calories: 70, protein: 6, carbs: 0, fat: 5, fiber: 0, sugar: 0, sodium: 70 },
  'tofu': { calories: 80, protein: 8, carbs: 2, fat: 4.5, fiber: 1, sugar: 0, sodium: 10 },
  
  // Vegetables
  'tomato': { calories: 22, protein: 1, carbs: 5, fat: 0.2, fiber: 1.5, sugar: 3, sodium: 5 },
  'carrot': { calories: 41, protein: 1, carbs: 10, fat: 0.2, fiber: 2.8, sugar: 5, sodium: 69 },
  'broccoli': { calories: 55, protein: 4, carbs: 11, fat: 0.6, fiber: 2.6, sugar: 2, sodium: 50 },
  
  // Fruits
  'apple': { calories: 95, protein: 0.5, carbs: 25, fat: 0.3, fiber: 4, sugar: 19, sodium: 2 },
  'banana': { calories: 105, protein: 1.3, carbs: 27, fat: 0.4, fiber: 3, sugar: 14, sodium: 1 },
  'orange': { calories: 62, protein: 1.2, carbs: 15, fat: 0.2, fiber: 3, sugar: 12, sodium: 0 }
};

/**
 * Parse OCR text to extract nutrition information
 */
const parseNutritionInfo = (ocrText) => {
  const text = ocrText.toLowerCase();
  const nutritionInfo = {
    productName: extractProductName(text),
    servingSize: extractServingSize(text),
    calories: extractNumber(text, ['calories', 'kcal']),
    protein: extractNumber(text, ['protein']),
    carbs: extractNumber(text, ['carbohydrates', 'carbs', 'total carbohydrate']),
    fat: extractNumber(text, ['total fat', 'fat']),
    fiber: extractNumber(text, ['fiber', 'dietary fiber']),
    sugar: extractNumber(text, ['sugars', 'sugar']),
    sodium: extractNumber(text, ['sodium']),
    ingredients: extractIngredients(text),
    allergens: extractAllergens(text)
  };

  // If direct extraction failed, try to match with database
  if (!nutritionInfo.calories) {
    for (const [food, data] of Object.entries(nutritionDatabase)) {
      if (text.includes(food)) {
        nutritionInfo.productName = nutritionInfo.productName || food.charAt(0).toUpperCase() + food.slice(1);
        nutritionInfo.servingSize = nutritionInfo.servingSize || '100g';
        Object.assign(nutritionInfo, data);
        break;
      }
    }
  }

  // Fallback to generic values if nothing found
  if (!nutritionInfo.calories) {
    nutritionInfo.productName = 'Unknown Product';
    nutritionInfo.servingSize = '100g';
    nutritionInfo.calories = 200;
    nutritionInfo.protein = 8;
    nutritionInfo.carbs = 30;
    nutritionInfo.fat = 5;
    nutritionInfo.fiber = 2;
    nutritionInfo.sugar = 5;
    nutritionInfo.sodium = 150;
  }

  return nutritionInfo;
};

/**
 * Extract product name from OCR text
 */
const extractProductName = (text) => {
  // Try to find brand names or product titles
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  if (lines.length > 0) {
    return lines[0].trim().substring(0, 50); // First line, max 50 chars
  }
  return 'Unknown Product';
};

/**
 * Extract serving size from text
 */
const extractServingSize = (text) => {
  const servingMatch = text.match(/serving size[:\s]+([^\n]+)/i);
  if (servingMatch) return servingMatch[1].trim();
  
  const gramMatch = text.match(/(\d+)\s*g/i);
  if (gramMatch) return `${gramMatch[1]}g`;
  
  return '100g';
};

/**
 * Extract numeric value for a nutrient
 */
const extractNumber = (text, keywords) => {
  for (const keyword of keywords) {
    const pattern = new RegExp(`${keyword}[:\\s]*([\\d.]+)`, 'i');
    const match = text.match(pattern);
    if (match) {
      return parseFloat(match[1]);
    }
  }
  return null;
};

/**
 * Extract ingredients list
 */
const extractIngredients = (text) => {
  const ingredientsMatch = text.match(/ingredients?[:\s]+([^\n]+(?:\n[^\n]+)*)/i);
  if (ingredientsMatch) {
    const ingredientsList = ingredientsMatch[1]
      .split(/[,;]/)
      .map(i => i.trim())
      .filter(i => i.length > 0 && i.length < 50)
      .slice(0, 10); // Max 10 ingredients
    return ingredientsList;
  }
  return [];
};

/**
 * Extract allergen information
 */
const extractAllergens = (text) => {
  const commonAllergens = ['milk', 'eggs', 'peanuts', 'tree nuts', 'soy', 'wheat', 'fish', 'shellfish'];
  const foundAllergens = [];
  
  for (const allergen of commonAllergens) {
    if (text.includes(allergen)) {
      foundAllergens.push(allergen.charAt(0).toUpperCase() + allergen.slice(1));
    }
  }
  
  return foundAllergens;
};

module.exports = { parseNutritionInfo, nutritionDatabase };
