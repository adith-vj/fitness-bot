import React, { useState } from 'react';
import { Edit } from 'lucide-react';
import ProfileRow from '../components/ProfileRow.js';

const ProfileView = ({ user, workoutLogs, workoutPlans, onUpdateUser, onResetData }) => {
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(user);

  const handleSave = () => {
    onUpdateUser(editForm);
    setEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Your Profile</h2>
          <button
            onClick={() => editing ? handleSave() : setEditing(true)}
            className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700"
          >
            <Edit className="w-4 h-4" />
            <span>{editing ? 'Save' : 'Edit'}</span>
          </button>
        </div>

        {editing ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <input
                  type="number"
                  value={editForm.age}
                  onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={editForm.weight}
                  onChange={(e) => setEditForm({...editForm, weight: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={editForm.height}
                  onChange={(e) => setEditForm({...editForm, height: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Goal</label>
                <select
                  value={editForm.goal}
                  onChange={(e) => setEditForm({...editForm, goal: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="fat_loss">Fat Loss</option>
                  <option value="muscle_gain">Muscle Gain</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="endurance">Endurance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                <select
                  value={editForm.experience}
                  onChange={(e) => setEditForm({...editForm, experience: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => setEditing(false)}
              className="text-gray-600 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <ProfileRow label="Name" value={user.name} />
            <ProfileRow label="Age" value={`${user.age} years`} />
            <ProfileRow label="Gender" value={user.gender} />
            <ProfileRow label="Weight" value={`${user.weight} kg`} />
            <ProfileRow label="Height" value={`${user.height} cm`} />
            <ProfileRow label="Goal" value={user.goal.replace('_', ' ')} />
            <ProfileRow label="Experience" value={user.experience} />
            <ProfileRow label="Equipment" value={user.equipment.replace('_', ' ')} />
            <ProfileRow label="Activity Level" value={user.activityLevel.replace('_', ' ')} />
          </div>
        )}
      </div>

      {/* Stats Summary */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Stats</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-indigo-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Total Workouts</p>
            <p className="text-2xl font-bold text-indigo-600">{workoutLogs.length}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Workout Plans</p>
            <p className="text-2xl font-bold text-green-600">{workoutPlans.length}</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">This Week</p>
            <p className="text-2xl font-bold text-orange-600">
              {workoutLogs.filter(log => {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return new Date(log.date) > weekAgo;
              }).length}
            </p>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Member Since</p>
            <p className="text-sm font-bold text-blue-600">
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-red-200">
        <h2 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h2>
        <p className="text-sm text-gray-600 mb-4">
          Reset all data including profile, workout logs, and chat history. This action cannot be undone.
        </p>
        <button
          onClick={onResetData}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Reset All Data
        </button>
      </div>
    </div>
  );
};

export default ProfileView;