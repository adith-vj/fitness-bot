// Workout Templates
export const WORKOUT_TEMPLATES = {
  'beginner_fullbody': {
    name: 'Full Body Beginner',
    frequency: '3x per week',
    exercises: [
      { name: 'Bodyweight Squats', sets: 3, reps: 12, muscleGroup: 'legs' },
      { name: 'Push-ups', sets: 3, reps: 10, muscleGroup: 'chest' },
      { name: 'Dumbbell Rows', sets: 3, reps: 12, muscleGroup: 'back' },
      { name: 'Plank', sets: 3, reps: '30s', muscleGroup: 'core' },
      { name: 'Lunges', sets: 3, reps: 10, muscleGroup: 'legs' }
    ]
  },
  'intermediate_ppl': {
    name: 'Push Pull Legs',
    frequency: '6x per week',
    days: {
      push: [
        { name: 'Bench Press', sets: 4, reps: 8, muscleGroup: 'chest' },
        { name: 'Overhead Press', sets: 3, reps: 10, muscleGroup: 'shoulders' },
        { name: 'Incline Dumbbell Press', sets: 3, reps: 12, muscleGroup: 'chest' },
        { name: 'Tricep Dips', sets: 3, reps: 12, muscleGroup: 'triceps' },
        { name: 'Lateral Raises', sets: 3, reps: 15, muscleGroup: 'shoulders' }
      ],
      pull: [
        { name: 'Deadlifts', sets: 4, reps: 6, muscleGroup: 'back' },
        { name: 'Pull-ups', sets: 3, reps: 8, muscleGroup: 'back' },
        { name: 'Barbell Rows', sets: 3, reps: 10, muscleGroup: 'back' },
        { name: 'Face Pulls', sets: 3, reps: 15, muscleGroup: 'rear delts' },
        { name: 'Bicep Curls', sets: 3, reps: 12, muscleGroup: 'biceps' }
      ],
      legs: [
        { name: 'Squats', sets: 4, reps: 8, muscleGroup: 'legs' },
        { name: 'Romanian Deadlifts', sets: 3, reps: 10, muscleGroup: 'hamstrings' },
        { name: 'Leg Press', sets: 3, reps: 12, muscleGroup: 'legs' },
        { name: 'Leg Curls', sets: 3, reps: 12, muscleGroup: 'hamstrings' },
        { name: 'Calf Raises', sets: 4, reps: 15, muscleGroup: 'calves' }
      ]
    }
  },
  'home_bodyweight': {
    name: 'Home Bodyweight Circuit',
    frequency: '4x per week',
    exercises: [
      { name: 'Jump Squats', sets: 3, reps: 15, muscleGroup: 'legs' },
      { name: 'Push-ups', sets: 3, reps: 15, muscleGroup: 'chest' },
      { name: 'Mountain Climbers', sets: 3, reps: 20, muscleGroup: 'core' },
      { name: 'Burpees', sets: 3, reps: 10, muscleGroup: 'full body' },
      { name: 'Plank to Downward Dog', sets: 3, reps: 12, muscleGroup: 'core' }
    ]
  }
};

// Form Tips Database
export const FORM_TIPS = {
  'squat': {
    title: 'Squat Form Guide',
    tips: [
      'Feet shoulder-width apart, toes slightly pointed out',
      'Keep chest up and core engaged throughout',
      'Lower until thighs are parallel to ground (or deeper if mobility allows)',
      'Push through heels to stand, keeping knees aligned with toes',
      'Avoid letting knees cave inward'
    ],
    image: '🏋️'
  },
  'deadlift': {
    title: 'Deadlift Form Guide',
    tips: [
      'Stand with feet hip-width apart, bar over mid-foot',
      'Hinge at hips, keep back straight and core tight',
      'Grip bar just outside legs, shoulders over the bar',
      'Drive through heels, keeping bar close to body',
      'Stand tall at top, squeeze glutes'
    ],
    image: '💪'
  },
  'bench press': {
    title: 'Bench Press Form Guide',
    tips: [
      'Lie flat on bench, feet firmly on floor',
      'Grip bar slightly wider than shoulder-width',
      'Lower bar to mid-chest, elbows at 45° angle',
      'Press bar up in slight arc toward face',
      'Keep shoulder blades retracted throughout'
    ],
    image: '🏋️‍♂️'
  },
  'push-up': {
    title: 'Push-up Form Guide',
    tips: [
      'Hands slightly wider than shoulders',
      'Body in straight line from head to heels',
      'Lower chest to ground, elbows at 45°',
      'Push back up, fully extending arms',
      'Keep core tight, don\'t let hips sag'
    ],
    image: '💪'
  },
  'plank': {
    title: 'Plank Form Guide',
    tips: [
      'Forearms on ground, elbows under shoulders',
      'Body in straight line from head to heels',
      'Engage core and glutes',
      'Don\'t let hips sag or pike up',
      'Keep neck neutral, look at floor'
    ],
    image: '🧘'
  }
};