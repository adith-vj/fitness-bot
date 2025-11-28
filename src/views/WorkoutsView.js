import React, { useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { FORM_TIPS } from '../data/constants.js';

const WorkoutsView = ({ workoutPlans, onNavigateToChat }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Workout Plans</h2>
        
        {workoutPlans.length === 0 ? (
          <div className="text-center py-8">
            <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 mb-4">No workout plans yet</p>
            <button
              onClick={onNavigateToChat}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Get Your First Plan
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workoutPlans.map(plan => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan)}
                className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 cursor-pointer transition-colors"
              >
                <h3 className="font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{plan.frequency}</p>
                <div className="flex items-center text-sm text-indigo-600">
                  <span>View Details</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Selected Plan Details */}
      {selectedPlan && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">{selectedPlan.name}</h2>
            <button
              onClick={() => setSelectedPlan(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-gray-600 mb-6">Frequency: {selectedPlan.frequency}</p>

          {selectedPlan.exercises && (
            <div className="space-y-3">
              {selectedPlan.exercises.map((ex, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-gray-900">{ex.name}</p>
                    <span className="text-sm text-gray-500 capitalize">{ex.muscleGroup}</span>
                  </div>
                  <p className="text-sm text-gray-600">{ex.sets} sets × {ex.reps} reps</p>
                  {ex.notes && <p className="text-sm text-gray-500 mt-2">{ex.notes}</p>}
                </div>
              ))}
            </div>
          )}

          {selectedPlan.days && (
            <div className="space-y-6">
              {Object.entries(selectedPlan.days).map(([day, exercises]) => (
                <div key={day}>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 capitalize">{day} Day</h3>
                  <div className="space-y-3">
                    {exercises.map((ex, i) => (
                      <div key={i} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold text-gray-900">{ex.name}</p>
                          <span className="text-sm text-gray-500 capitalize">{ex.muscleGroup}</span>
                        </div>
                        <p className="text-sm text-gray-600">{ex.sets} sets × {ex.reps} reps</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Form Tips Library */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Exercise Form Library</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(FORM_TIPS).map(([key, tip]) => (
            <div key={key} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-3xl">{tip.image}</span>
                <h3 className="font-bold text-gray-900 capitalize">{key}</h3>
              </div>
              <ul className="space-y-1 text-sm text-gray-600">
                {tip.tips.map((t, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkoutsView;