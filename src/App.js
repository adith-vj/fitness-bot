import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Dumbbell, Menu, X, BookOpen, Apple, User } from 'lucide-react';


// Import utilities
import { DB } from './utils/database.js';
import { WORKOUT_TEMPLATES, FORM_TIPS } from './data/constants.js';
import { calculateNutrition, classifyIntent, extractExercise } from './utils/helpers.js';

// Import components
import OnboardingForm from './views/OnboardingForm.js';
import Dashboard from './views/Dashboard.js';
import NavButton from './components/NavButton.js';

// Import views
import ChatView from './views/ChatView.js';
import ProgressView from './views/ProgressView.js';
import WorkoutsView from './views/WorkoutsView.js';
import NutritionView from './views/NutritionView.js';
import ProfileView from './views/ProfileView.js';

console.log({
  OnboardingForm,
  Dashboard,
  ChatView,
  ProgressView,
  WorkoutsView,
  NutritionView,
  ProfileView,
  NavButton
});


export default function FitnessCoachBot() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('onboarding');
  const [chatMessages, setChatMessages] = useState([]);
  const [workoutLogs, setWorkoutLogs] = useState([]);
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load data on mount
  useEffect(() => {
    const savedUser = DB.getUser();
    const savedLogs = DB.getWorkoutLogs();
    const savedPlans = DB.getWorkoutPlans();
    const savedChat = DB.getChatHistory();
    
    if (savedUser) {
      setUser(savedUser);
      setCurrentView('dashboard');
    }
    setWorkoutLogs(savedLogs);
    setWorkoutPlans(savedPlans);
    setChatMessages(savedChat);
  }, []);

  // Save data when changed
  useEffect(() => {
    if (user) DB.saveUser(user);
  }, [user]);

  useEffect(() => {
    DB.saveWorkoutLogs(workoutLogs);
  }, [workoutLogs]);

  useEffect(() => {
    DB.saveWorkoutPlans(workoutPlans);
  }, [workoutPlans]);

  useEffect(() => {
    DB.saveChatHistory(chatMessages);
  }, [chatMessages]);

  // Add bot message
  const addBotMessage = (text, data = null) => {
    setChatMessages(prev => [...prev, {
      type: 'bot',
      text,
      data,
      timestamp: new Date().toISOString()
    }]);
  };

  // Add user message
  const addUserMessage = (text) => {
    setChatMessages(prev => [...prev, {
      type: 'user',
      text,
      timestamp: new Date().toISOString()
    }]);
  };

  // Handle chat message
  // Handle chat message (AI + local logic)
const handleSendMessage = async (message) => {
  addUserMessage(message);

  const intent = classifyIntent(message);

  // Known intents → use local logic
  switch (intent) {
    case 'workout_plan':
      return handleWorkoutPlanRequest(message);
    case 'form_tip':
      return handleFormTipRequest(message);
    case 'progress_summary':
      return handleProgressRequest();
    case 'nutrition_advice':
      return handleNutritionRequest();
    case 'help':
      return handleHelpRequest();
    default:
      break;
  }

  // Unknown intent → use LLaMA 3 via Groq
  try {
    const res = await fetch("http://localhost:5000/api/ai-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
  message,
  context: {
    userProfile: {
      name: user.name,
      age: user.age,
      gender: user.gender,
      goal: user.goal,
      experience: user.experience,
      equipment: user.equipment,
      activityLevel: user.activityLevel,
      weight: user.weight,
      height: user.height,
    },
    recentMessages: chatMessages.slice(-6) // send last 6 messages as context
  },
  systemPrompt: `
You are FitCoach AI — a certified fitness trainer and nutrition specialist.
Your goal is to give short, practical, and actionable replies. Always tailor
your response to the user's profile and fitness goals.

🔥 User Profile:
• Name: ${user.name}
• Goal: ${user.goal}
• Experience: ${user.experience}
• Equipment Available: ${user.equipment}
• Activity Level: ${user.activityLevel}
• Weight/Height: ${user.weight}kg / ${user.height}cm

🎯 Rules to follow:
1. Keep responses concise — no long paragraphs.
2. Give only actionable steps (sets, reps, rest, alternatives).
3. Don't use generic motivational clichés.
4. If user asks for form tips, break it down into steps.
5. If unclear, ask a clarifying question before generating a plan.

🎤 Style:
• Friendly and supportive, like a real coach.
• Use emojis sparingly and only to enhance clarity.

Example:
"Got it — here’s a quick leg workout you can do at home:
• Squats — 3×12
• Lunges — 3×10 each
• Glute bridges — 3×15
Rest: 60–90s. Tell me when you finish and I’ll track it."`
})

    });

    const data = await res.json();
    addBotMessage(data.response);
  } catch (err) {
    console.error(err);
    addBotMessage("Hmm... I couldn't reach my AI brain right now. Try again in a moment!");
  }
};


  // Handle workout plan request
  const handleWorkoutPlanRequest = (message) => {
    let template;
    
    if (user.experience === 'beginner' || message.toLowerCase().includes('beginner')) {
      template = WORKOUT_TEMPLATES.beginner_fullbody;
    } else if (message.toLowerCase().includes('home') || user.equipment === 'bodyweight') {
      template = WORKOUT_TEMPLATES.home_bodyweight;
    } else {
      template = WORKOUT_TEMPLATES.intermediate_ppl;
    }

    const workout = {
      id: Date.now(),
      ...template,
      createdAt: new Date().toISOString()
    };

    setWorkoutPlans(prev => [...prev, workout]);
    addBotMessage(`I've created a ${template.name} workout for you!`, { type: 'workout', workout });
  };

  // Handle form tip request
  const handleFormTipRequest = (message) => {
    const exercise = extractExercise(message);
    
    if (exercise && FORM_TIPS[exercise]) {
      const tip = FORM_TIPS[exercise];
      addBotMessage(`Here's how to perform ${exercise} with proper form:`, { type: 'form_tip', tip });
    } else {
      const availableExercises = Object.keys(FORM_TIPS).join(', ');
      addBotMessage(`I can provide form tips for: ${availableExercises}. Which exercise would you like help with?`);
    }
  };

  // Handle progress request
  const handleProgressRequest = () => {
    if (workoutLogs.length === 0) {
      addBotMessage("You haven't logged any workouts yet. Start tracking your progress by logging your first workout!");
      return;
    }

    const stats = {
      totalWorkouts: workoutLogs.length,
      lastWorkout: workoutLogs[workoutLogs.length - 1],
      weeklyWorkouts: workoutLogs.filter(log => {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return new Date(log.date) > weekAgo;
      }).length
    };

    addBotMessage(`Great progress! You've completed ${stats.totalWorkouts} workouts total and ${stats.weeklyWorkouts} this week.`, { type: 'progress', stats });
  };

  // Handle nutrition request
  const handleNutritionRequest = () => {
    const nutrition = calculateNutrition(user);
    addBotMessage("Here's your personalized nutrition plan:", { type: 'nutrition', nutrition });
  };

  // Handle help request
  const handleHelpRequest = () => {
    addBotMessage(`Here's what I can help you with:

📋 **Workout Plans**: Ask for "workout plan", "leg workout", "home workout"
💪 **Form Tips**: Ask "how to do squats", "deadlift form"
📈 **Progress**: Say "show my progress" or "workout stats"
🍎 **Nutrition**: Ask for "nutrition advice", "my macros", "meal plan"
📝 **Log Workout**: Use the Progress Tracker tab to log your workouts

Try asking me something like "Give me a beginner workout" or "How to do push-ups properly"`);
  };

  // Log workout
  const logWorkout = (exerciseName, sets, reps, weight) => {
    const log = {
      id: Date.now(),
      exercise: exerciseName,
      sets: parseInt(sets),
      reps: parseInt(reps),
      weight: parseFloat(weight) || 0,
      date: new Date().toISOString()
    };
    setWorkoutLogs(prev => [...prev, log]);
  };

  // Handle onboarding completion
  const handleOnboardingComplete = (newUser) => {
    setUser(newUser);
    setCurrentView('dashboard');
    addBotMessage(`Welcome ${newUser.name}! I'm your AI fitness coach. I can help you with workout plans, track progress, provide form tips, and give nutrition advice. Type "help" to see what I can do!`);
  };

  // Main render
  if (!user) {
    return <OnboardingForm onSubmit={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Dumbbell className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Fitness Coach Bot</h1>
                <p className="text-sm text-gray-600">Welcome back, {user.name}!</p>
              </div>
            </div>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>

            <nav className="hidden md:flex space-x-1">
              <NavButton icon={<Dumbbell />} label="Chat" active={currentView === 'chat'} onClick={() => setCurrentView('chat')} />
              <NavButton icon={<TrendingUp />} label="Progress" active={currentView === 'progress'} onClick={() => setCurrentView('progress')} />
              <NavButton icon={<BookOpen />} label="Workouts" active={currentView === 'workouts'} onClick={() => setCurrentView('workouts')} />
              <NavButton icon={<Apple />} label="Nutrition" active={currentView === 'nutrition'} onClick={() => setCurrentView('nutrition')} />
              <NavButton icon={<User />} label="Profile" active={currentView === 'profile'} onClick={() => setCurrentView('profile')} />
            </nav>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 space-y-2">
              <NavButton icon={<Dumbbell />} label="Chat" active={currentView === 'chat'} onClick={() => { setCurrentView('chat'); setMobileMenuOpen(false); }} fullWidth />
              <NavButton icon={<TrendingUp />} label="Progress" active={currentView === 'progress'} onClick={() => { setCurrentView('progress'); setMobileMenuOpen(false); }} fullWidth />
              <NavButton icon={<BookOpen />} label="Workouts" active={currentView === 'workouts'} onClick={() => { setCurrentView('workouts'); setMobileMenuOpen(false); }} fullWidth />
              <NavButton icon={<Apple />} label="Nutrition" active={currentView === 'nutrition'} onClick={() => { setCurrentView('nutrition'); setMobileMenuOpen(false); }} fullWidth />
              <NavButton icon={<User />} label="Profile" active={currentView === 'profile'} onClick={() => { setCurrentView('profile'); setMobileMenuOpen(false); }} fullWidth />
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && (
          <Dashboard 
            user={user}
            workoutLogs={workoutLogs}
            workoutPlans={workoutPlans}
            onNavigate={setCurrentView}
          />
        )}
        {currentView === 'chat' && (
          <ChatView 
            messages={chatMessages}
            onSendMessage={handleSendMessage}
          />
        )}
        {currentView === 'progress' && (
          <ProgressView 
            workoutLogs={workoutLogs}
            onLogWorkout={logWorkout}
            onDeleteLog={(id) => setWorkoutLogs(prev => prev.filter(log => log.id !== id))}
          />
        )}
        {currentView === 'workouts' && (
          <WorkoutsView 
            workoutPlans={workoutPlans}
            onNavigateToChat={() => setCurrentView('chat')}
          />
        )}
        {currentView === 'nutrition' && (
          <NutritionView user={user} />
        )}
        {currentView === 'profile' && (
          <ProfileView 
            user={user}
            workoutLogs={workoutLogs}
            workoutPlans={workoutPlans}
            onUpdateUser={setUser}
            onResetData={() => {
              localStorage.clear();
              window.location.reload();
            }}
          />
        )}
      </main>
    </div>
  );
}