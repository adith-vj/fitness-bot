import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { calculateNutrition } from '../utils/helpers.js';
import MealCard from '../components/MealCard.js';
import TipCard from '../components/TipCard.js';

const NutritionView = ({ user }) => {
  const nutrition = calculateNutrition(user);

  const macroData = [
    { name: 'Protein', value: nutrition.protein, color: '#ef4444' },
    { name: 'Carbs', value: nutrition.carbs, color: '#3b82f6' },
    { name: 'Fats', value: nutrition.fats, color: '#eab308' }
  ];

  const sampleMeals = {
    muscle_gain: {
      breakfast: "3 eggs, 2 slices whole wheat toast, avocado, banana",
      lunch: "8oz grilled chicken, 1 cup brown rice, mixed vegetables",
      dinner: "8oz salmon, sweet potato, broccoli",
      snacks: "Greek yogurt with berries, protein shake, almonds"
    },
    fat_loss: {
      breakfast: "2 eggs, spinach omelette, berries",
      lunch: "6oz grilled chicken, large salad with olive oil",
      dinner: "6oz lean beef, cauliflower rice, green beans",
      snacks: "Protein shake, apple with almond butter"
    },
    maintenance: {
      breakfast: "Oatmeal with protein powder, banana, walnuts",
      lunch: "Turkey sandwich on whole wheat, side salad",
      dinner: "6oz chicken breast, quinoa, roasted vegetables",
      snacks: "Greek yogurt, mixed nuts"
    }
  };

  const meals = sampleMeals[user.goal] || sampleMeals.maintenance;

  return (
    <div className="space-y-6">
      {/* Macro Overview */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Your Daily Nutrition Plan</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-indigo-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Daily Calories</p>
            <p className="text-2xl font-bold text-indigo-600">{nutrition.calories}</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Protein</p>
            <p className="text-2xl font-bold text-red-600">{nutrition.protein}g</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Carbs</p>
            <p className="text-2xl font-bold text-blue-600">{nutrition.carbs}g</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Fats</p>
            <p className="text-2xl font-bold text-yellow-600">{nutrition.fats}g</p>
          </div>
        </div>

        <div className="h-64 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={macroData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Your Goal: {user.goal.replace('_', ' ').toUpperCase()}</strong>
          </p>
          <p className="text-sm text-blue-800 mt-2">
            BMR: {nutrition.bmr} cal/day | TDEE: {nutrition.tdee} cal/day
          </p>
          {user.goal === 'muscle_gain' && (
            <p className="text-sm text-blue-800 mt-2">
              You're in a caloric surplus to support muscle growth. Focus on progressive overload in training.
            </p>
          )}
          {user.goal === 'fat_loss' && (
            <p className="text-sm text-blue-800 mt-2">
              You're in a caloric deficit for fat loss. Maintain high protein intake to preserve muscle mass.
            </p>
          )}
        </div>
      </div>

      {/* Sample Meal Plan */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Sample Meal Plan</h2>
        <div className="space-y-4">
          <MealCard title="Breakfast" meal={meals.breakfast} icon="🍳" />
          <MealCard title="Lunch" meal={meals.lunch} icon="🥗" />
          <MealCard title="Dinner" meal={meals.dinner} icon="🍽️" />
          <MealCard title="Snacks" meal={meals.snacks} icon="🥜" />
        </div>
      </div>

      {/* Nutrition Tips */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Nutrition Tips</h2>
        <div className="space-y-3">
          <TipCard tip="Drink at least 8 glasses of water daily" />
          <TipCard tip="Eat protein with every meal to support muscle recovery" />
          <TipCard tip="Time your carbs around workouts for better energy" />
          <TipCard tip="Don't fear healthy fats - they're essential for hormones" />
          <TipCard tip="Meal prep on Sundays to stay consistent during the week" />
        </div>
      </div>
    </div>
  );
};

export default NutritionView;