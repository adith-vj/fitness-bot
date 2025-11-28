import React from 'react';
import { Dumbbell, TrendingUp, Apple, BookOpen } from 'lucide-react';
import StatCard from '../components/StatCard';
import { calculateNutrition } from '../utils/helpers';

const Dashboard = ({ user, workoutLogs, workoutPlans, onNavigate }) => {
  const nutrition = calculateNutrition(user);
  const recentLogs = workoutLogs.slice(-5).reverse();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={<Dumbbell />} label="Total Workouts" value={workoutLogs.length} color="indigo" />
        <StatCard icon={<TrendingUp />} label="This Week" value={workoutLogs.filter(log => {
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          return new Date(log.date) > weekAgo;
        }).length} color="green" />
        <StatCard icon={<Apple />} label="Daily Calories" value={nutrition.calories} color="orange" />
        <StatCard icon={<BookOpen />} label="Workout Plans" value={workoutPlans.length} color="blue" />
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Workouts</h2>
        {recentLogs.length === 0 ? (
          <p className="text-gray-500">No workouts logged yet. Start your fitness journey today!</p>
        ) : (
          <div className="space-y-3">
            {recentLogs.map(log => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{log.exercise}</p>
                  <p className="text-sm text-gray-500">{new Date(log.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{log.sets} × {log.reps}</p>
                  {log.weight > 0 && <p className="text-sm text-gray-500">{log.weight} kg</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigate('chat')}
          className="bg-indigo-600 text-white p-6 rounded-xl shadow-sm hover:bg-indigo-700 transition-colors"
        >
          <Dumbbell className="w-8 h-8 mb-2" />
          <h3 className="font-bold text-lg">Get Workout Plan</h3>
          <p className="text-sm opacity-90">Chat with AI coach</p>
        </button>
        <button
          onClick={() => onNavigate('progress')}
          className="bg-green-600 text-white p-6 rounded-xl shadow-sm hover:bg-green-700 transition-colors"
        >
          <TrendingUp className="w-8 h-8 mb-2" />
          <h3 className="font-bold text-lg">Log Workout</h3>
          <p className="text-sm opacity-90">Track your progress</p>
        </button>
        <button
          onClick={() => onNavigate('nutrition')}
          className="bg-orange-600 text-white p-6 rounded-xl shadow-sm hover:bg-orange-700 transition-colors"
        >
          <Apple className="w-8 h-8 mb-2" />
          <h3 className="font-bold text-lg">View Nutrition</h3>
          <p className="text-sm opacity-90">See your macros</p>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;