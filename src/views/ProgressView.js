import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ProgressView = ({ workoutLogs, onLogWorkout, onDeleteLog }) => {
  const [logForm, setLogForm] = useState({
    exercise: '',
    sets: '',
    reps: '',
    weight: ''
  });

  const handleLogSubmit = (e) => {
    e.preventDefault();
    onLogWorkout(logForm.exercise, logForm.sets, logForm.reps, logForm.weight);
    setLogForm({ exercise: '', sets: '', reps: '', weight: '' });
  };

  // Prepare chart data
  const chartData = workoutLogs
    .slice(-10)
    .map(log => ({
      date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      weight: log.weight,
      volume: log.sets * log.reps * (log.weight || 1)
    }));

  return (
    <div className="space-y-6">
      {/* Log Workout Form */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Log Workout</h2>
        <form onSubmit={handleLogSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              required
              value={logForm.exercise}
              onChange={(e) => setLogForm({...logForm, exercise: e.target.value})}
              placeholder="Exercise name"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <input
              type="number"
              required
              min="1"
              value={logForm.sets}
              onChange={(e) => setLogForm({...logForm, sets: e.target.value})}
              placeholder="Sets"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <input
              type="number"
              required
              min="1"
              value={logForm.reps}
              onChange={(e) => setLogForm({...logForm, reps: e.target.value})}
              placeholder="Reps"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <input
              type="number"
              step="0.5"
              min="0"
              value={logForm.weight}
              onChange={(e) => setLogForm({...logForm, weight: e.target.value})}
              placeholder="Weight (kg)"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Log Workout</span>
          </button>
        </form>
      </div>

      {/* Progress Charts */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Progress Over Time</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="weight" stroke="#4f46e5" strokeWidth={2} name="Weight (kg)" />
                <Line type="monotone" dataKey="volume" stroke="#10b981" strokeWidth={2} name="Volume" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Workout History */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Workout History</h2>
        {workoutLogs.length === 0 ? (
          <p className="text-gray-500">No workouts logged yet. Start tracking your progress!</p>
        ) : (
          <div className="space-y-2">
            {workoutLogs.slice().reverse().map(log => (
              <div key={log.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{log.exercise}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(log.date).toLocaleDateString()} • {log.sets} sets × {log.reps} reps
                    {log.weight > 0 && ` @ ${log.weight} kg`}
                  </p>
                </div>
                <button
                  onClick={() => onDeleteLog(log.id)}
                  className="text-red-600 hover:text-red-700 p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressView;