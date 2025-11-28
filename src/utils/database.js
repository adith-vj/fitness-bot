// Database simulation using localStorage
export const DB = {
  saveUser: (user) => localStorage.setItem('fitnessUser', JSON.stringify(user)),
  getUser: () => JSON.parse(localStorage.getItem('fitnessUser') || 'null'),
  saveWorkoutLogs: (logs) => localStorage.setItem('workoutLogs', JSON.stringify(logs)),
  getWorkoutLogs: () => JSON.parse(localStorage.getItem('workoutLogs') || '[]'),
  saveWorkoutPlans: (plans) => localStorage.setItem('workoutPlans', JSON.stringify(plans)),
  getWorkoutPlans: () => JSON.parse(localStorage.getItem('workoutPlans') || '[]'),
  saveChatHistory: (history) => localStorage.setItem('chatHistory', JSON.stringify(history)),
  getChatHistory: () => JSON.parse(localStorage.getItem('chatHistory') || '[]')
};