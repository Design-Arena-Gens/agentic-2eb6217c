'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Home() {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    weeklyGoal: 5,
    caloriesBurned: 0,
    activeMinutes: 0
  })

  useEffect(() => {
    const saved = localStorage.getItem('fitnessStats')
    if (saved) {
      setStats(JSON.parse(saved))
    }
  }, [])

  const progress = (stats.totalWorkouts / stats.weeklyGoal) * 100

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
        <h1>Fitness Tracker Dashboard</h1>
        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
          Welcome to your personal fitness journey! Track your workouts, monitor your progress, and achieve your goals.
        </p>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.totalWorkouts}</h3>
            <p>Workouts This Week</p>
          </div>
          <div className="stat-card">
            <h3>{stats.caloriesBurned}</h3>
            <p>Calories Burned</p>
          </div>
          <div className="stat-card">
            <h3>{stats.activeMinutes}</h3>
            <p>Active Minutes</p>
          </div>
          <div className="stat-card">
            <h3>{Math.round(progress)}%</h3>
            <p>Weekly Goal</p>
          </div>
        </div>

        <h2>Weekly Goal Progress</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${Math.min(progress, 100)}%` }}>
            {stats.totalWorkouts} / {stats.weeklyGoal}
          </div>
        </div>

        <h2>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <Link href="/workouts">
            <button>Log New Workout</button>
          </Link>
          <Link href="/exercises">
            <button>Browse Exercises</button>
          </Link>
          <Link href="/nutrition">
            <button>Track Nutrition</button>
          </Link>
        </div>

        <div className="card" style={{ marginTop: '2rem' }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Today's Tip</h3>
          <p style={{ color: '#666' }}>
            Stay consistent! Even 20 minutes of exercise daily can make a significant difference in your overall health and fitness levels.
          </p>
        </div>
      </div>
    </div>
  )
}
