import React from 'react';

const MealCard = ({ title, meal, icon }) => (
  <div className="border border-gray-200 rounded-lg p-4">
    <div className="flex items-center space-x-2 mb-2">
      <span className="text-2xl">{icon}</span>
      <h3 className="font-bold text-gray-900">{title}</h3>
    </div>
    <p className="text-gray-600">{meal}</p>
  </div>
);

export default MealCard;