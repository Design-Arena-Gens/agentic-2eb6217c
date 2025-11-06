'use client'

import Link from 'next/link'

const exercises = [
  {
    name: 'Push-ups',
    category: 'strength',
    description: 'Classic upper body exercise targeting chest, shoulders, and triceps.',
    sets: '3 sets of 10-15 reps',
    calories: '30-50 per 10 minutes'
  },
  {
    name: 'Running',
    category: 'cardio',
    description: 'Excellent cardiovascular exercise that burns calories and improves endurance.',
    sets: '20-30 minutes',
    calories: '200-300 per 30 minutes'
  },
  {
    name: 'Squats',
    category: 'strength',
    description: 'Fundamental lower body exercise for legs and glutes.',
    sets: '3 sets of 12-15 reps',
    calories: '40-60 per 10 minutes'
  },
  {
    name: 'Plank',
    category: 'strength',
    description: 'Core strengthening exercise that builds stability and endurance.',
    sets: '3 sets of 30-60 seconds',
    calories: '20-30 per 10 minutes'
  },
  {
    name: 'Jumping Jacks',
    category: 'cardio',
    description: 'Full-body cardio exercise perfect for warm-ups.',
    sets: '3 sets of 30 reps',
    calories: '100-150 per 10 minutes'
  },
  {
    name: 'Lunges',
    category: 'strength',
    description: 'Lower body exercise targeting quads, hamstrings, and glutes.',
    sets: '3 sets of 10 reps per leg',
    calories: '35-50 per 10 minutes'
  },
  {
    name: 'Burpees',
    category: 'cardio',
    description: 'High-intensity full-body exercise combining strength and cardio.',
    sets: '3 sets of 10-15 reps',
    calories: '100-150 per 10 minutes'
  },
  {
    name: 'Yoga Flow',
    category: 'flexibility',
    description: 'Improves flexibility, balance, and mental well-being.',
    sets: '20-30 minutes',
    calories: '80-120 per 30 minutes'
  },
  {
    name: 'Bicycle Crunches',
    category: 'strength',
    description: 'Core exercise targeting abs and obliques.',
    sets: '3 sets of 15-20 reps',
    calories: '25-40 per 10 minutes'
  },
  {
    name: 'Mountain Climbers',
    category: 'cardio',
    description: 'Dynamic exercise combining cardio and core strength.',
    sets: '3 sets of 20-30 reps',
    calories: '80-100 per 10 minutes'
  },
  {
    name: 'Deadlifts',
    category: 'strength',
    description: 'Compound exercise for back, legs, and overall strength.',
    sets: '3 sets of 8-10 reps',
    calories: '50-70 per 10 minutes'
  },
  {
    name: 'Swimming',
    category: 'cardio',
    description: 'Low-impact full-body cardio exercise.',
    sets: '20-30 minutes',
    calories: '200-350 per 30 minutes'
  }
]

export default function Exercises() {
  return (
    <div className="container">
      <nav>
        <ul>
          <li><Link href="/">Dashboard</Link></li>
          <li><Link href="/workouts">Workouts</Link></li>
          <li><Link href="/exercises">Exercise Library</Link></li>
          <li><Link href="/nutrition">Nutrition</Link></li>
          <li><Link href="/progress">Progress</Link></li>
        </ul>
      </nav>

      <div className="page-content">
        <h1>Exercise Library</h1>
        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
          Browse our comprehensive collection of exercises. Click on any exercise to learn more about proper form and technique.
        </p>

        <div className="exercise-grid">
          {exercises.map((exercise, index) => (
            <div key={index} className="exercise-card">
              <h3>{exercise.name}</h3>
              <span className={`badge badge-${exercise.category}`}>
                {exercise.category.charAt(0).toUpperCase() + exercise.category.slice(1)}
              </span>
              <p style={{ color: '#666', margin: '1rem 0', fontSize: '0.95rem' }}>
                {exercise.description}
              </p>
              <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '0.75rem', marginTop: '0.75rem' }}>
                <p style={{ fontSize: '0.9rem', color: '#333', fontWeight: '600' }}>
                  {exercise.sets}
                </p>
                <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.25rem' }}>
                  Burns: {exercise.calories}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: '3rem' }}>
          <h2>Exercise Tips</h2>
          <ul style={{ color: '#666', lineHeight: '1.8', marginLeft: '1.5rem' }}>
            <li>Always warm up for 5-10 minutes before starting your workout</li>
            <li>Focus on proper form over speed or weight</li>
            <li>Stay hydrated throughout your workout</li>
            <li>Listen to your body and rest when needed</li>
            <li>Cool down and stretch after your workout</li>
            <li>Gradually increase intensity as you build strength</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
