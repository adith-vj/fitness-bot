import { FORM_TIPS } from '../data/constants.js';

// Nutrition Calculator
// ✅ Accurate Nutrition Calculator (CDC + ISSN standards)
export const calculateNutrition = (user) => {
  const { age, gender, weight, height, activityLevel, goal } = user;

  // Mifflin-St Jeor BMR Formula (most accurate non lab-tested)
  const bmr =
    gender === "male"
      ? (10 * weight) + (6.25 * height) - (5 * age) + 5
      : (10 * weight) + (6.25 * height) - (5 * age) - 161;

  // Activity factors (CDC data)
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  const tdee = bmr * (activityMultipliers[activityLevel] || 1.55);

  // ✅ Goal-based calorie strategy (CDC + ISSN)
  let calories = tdee;
  switch (goal) {
    case "fat_loss":      calories = tdee * 0.80; break;  // 20% deficit
    case "muscle_gain":   calories = tdee * 1.12; break;  // 10–15% surplus
    case "endurance":     calories = tdee * 1.05; break;  // slight surplus
    default:              calories = tdee;         break;  // maintenance
  }

  // ✅ Protein based on goal (ISSN athletic protein needs)
  let proteinPerKg;
  switch (goal) {
    case "fat_loss":      proteinPerKg = 2.2;  break; // preserve muscle during deficit
    case "muscle_gain":   proteinPerKg = 2.0;  break;
    case "endurance":     proteinPerKg = 1.6;  break;
    default:              proteinPerKg = 1.8;  break;
  }

  const protein = Math.round(weight * proteinPerKg);

  // ✅ Fat based on % of calories (CDC: 20–35% of calories)
  const fatPercentage =
    goal === "fat_loss" ? 0.25 : 0.30;

  const fats = Math.round((calories * fatPercentage) / 9);

  // ✅ Carbs = remaining calories after Protein & Fats
  const carbs = Math.round((calories - (protein * 4) - (fats * 9)) / 4);

  return {
    calories: Math.round(calories),
    protein,
    carbs,
    fats,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
  };
};


// NLP Intent Classifier
export const classifyIntent = (message) => {
  const msg = message.toLowerCase();
  
  if (msg.match(/workout|exercise|routine|train/)) return 'workout_plan';
  if (msg.match(/form|technique|how to do|proper/)) return 'form_tip';
  if (msg.match(/progress|track|log|stats/)) return 'progress_summary';
  if (msg.match(/nutrition|diet|macro|calorie|meal/)) return 'nutrition_advice';
  if (msg.match(/help|what can you do|commands/)) return 'help';
  
  return 'general';
};

// Extract exercise name from message
export const extractExercise = (message) => {
  const exercises = Object.keys(FORM_TIPS);
  for (let ex of exercises) {
    if (message.toLowerCase().includes(ex)) return ex;
  }
  return null;
};