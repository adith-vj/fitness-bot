import React, { useState, useRef, useEffect } from 'react';
import { Send, Dumbbell } from 'lucide-react';

const ChatView = ({ messages, onSendMessage }) => {
  const [inputMessage, setInputMessage] = useState('');
  const chatEndRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputMessage.trim()) return;
    onSendMessage(inputMessage);
    setInputMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm h-[calc(100vh-200px)] flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold text-gray-900">AI Fitness Coach</h2>
        <p className="text-sm text-gray-600">Ask me anything about workouts, nutrition, or form!</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            <Dumbbell className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>Start a conversation! Try asking:</p>
            <div className="mt-4 space-y-2">
              <p className="text-sm">"Give me a workout plan"</p>
              <p className="text-sm">"How to do squats properly?"</p>
              <p className="text-sm">"Show my nutrition plan"</p>
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
              msg.type === 'user'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-900'
            }`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
              
              {/* Workout Data */}
              {msg.data?.type === 'workout' && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="font-semibold mb-2">{msg.data.workout.name}</p>
                  <p className="text-sm opacity-75 mb-3">Frequency: {msg.data.workout.frequency}</p>
                  {msg.data.workout.exercises && (
                    <div className="space-y-2">
                      {msg.data.workout.exercises.map((ex, i) => (
                        <div key={i} className="bg-white bg-opacity-20 rounded-lg p-2 text-sm">
                          <p className="font-medium">{ex.name}</p>
                          <p className="opacity-75">{ex.sets} sets × {ex.reps} reps</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {msg.data.workout.days && (
                    <div className="space-y-3">
                      {Object.entries(msg.data.workout.days).map(([day, exercises]) => (
                        <div key={day}>
                          <p className="font-semibold mb-2 capitalize">{day} Day</p>
                          <div className="space-y-2">
                            {exercises.map((ex, i) => (
                              <div key={i} className="bg-white bg-opacity-20 rounded-lg p-2 text-sm">
                                <p className="font-medium">{ex.name}</p>
                                <p className="opacity-75">{ex.sets} sets × {ex.reps} reps</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Form Tip Data */}
              {msg.data?.type === 'form_tip' && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-2xl mb-2">{msg.data.tip.image}</p>
                  <p className="font-semibold mb-2">{msg.data.tip.title}</p>
                  <ul className="space-y-1 text-sm">
                    {msg.data.tip.tips.map((tip, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nutrition Data */}
              {msg.data?.type === 'nutrition' && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <p className="opacity-75">Daily Calories</p>
                      <p className="text-xl font-bold">{msg.data.nutrition.calories}</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <p className="opacity-75">Protein</p>
                      <p className="text-xl font-bold">{msg.data.nutrition.protein}g</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <p className="opacity-75">Carbs</p>
                      <p className="text-xl font-bold">{msg.data.nutrition.carbs}g</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-3">
                      <p className="opacity-75">Fats</p>
                      <p className="text-xl font-bold">{msg.data.nutrition.fats}g</p>
                    </div>
                  </div>
                  <p className="text-sm mt-3 opacity-75">BMR: {msg.data.nutrition.bmr} | TDEE: {msg.data.nutrition.tdee}</p>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <button
            onClick={handleSend}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;