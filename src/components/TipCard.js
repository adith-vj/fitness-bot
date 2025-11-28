import React from 'react';

const TipCard = ({ tip }) => (
  <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
    <span className="text-green-600 mt-0.5">✓</span>
    <p className="text-sm text-gray-700">{tip}</p>
  </div>
);

export default TipCard;