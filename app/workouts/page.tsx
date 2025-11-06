'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface Workout {
  id: number
  date: string
  type: string
  duration: number
  calories: number
  notes: string
}

export default function Workouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    type: 'Cardio',
    duration: '',
    calories: '',
    notes: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('workouts')
    if (saved) {
      setWorkouts(JSON.parse(saved))
    }
  }, [])

  const saveWorkout = () => {
    const newWorkout: Workout = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      type: formData.type,
      duration: parseInt(formData.duration),
      calories: parseInt(formData.calories),
      notes: formData.notes
    }

    const updated = [...workouts, newWorkout]
    setWorkouts(updated)
    localStorage.setItem('workouts', JSON.stringify(updated))

    // Update stats
    const stats = JSON.parse(localStorage.getItem('fitnessStats') || '{"totalWorkouts":0,"weeklyGoal":5,"caloriesBurned":0,"activeMinutes":0}')
    stats.totalWorkouts += 1
    stats.caloriesBurned += newWorkout.calories
    stats.activeMinutes += newWorkout.duration
    localStorage.setItem('fitnessStats', JSON.stringify(stats))

    setFormData({ type: 'Cardio', duration: '', calories: '', notes: '' })
    setShowForm(false)
  }

  const deleteWorkout = (id: number) => {
    const workout = workouts.find(w => w.id === id)
    if (workout) {
      const stats = JSON.parse(localStorage.getItem('fitnessStats') || '{"totalWorkouts":0,"weeklyGoal":5,"caloriesBurned":0,"activeMinutes":0}')
      stats.totalWorkouts = Math.max(0, stats.totalWorkouts - 1)
      stats.caloriesBurned = Math.max(0, stats.caloriesBurned - workout.calories)
      stats.activeMinutes = Math.max(0, stats.activeMinutes - workout.duration)
      localStorage.setItem('fitnessStats', JSON.stringify(stats))
    }

    const updated = workouts.filter(w => w.id !== id)
    setWorkouts(updated)
    localStorage.setItem('workouts', JSON.stringify(updated))
  }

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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>My Workouts</h1>
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add Workout'}
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ marginTop: '2rem' }}>
            <h2>Log New Workout</h2>
            <div className="form-group">
              <label>Workout Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option>Cardio</option>
                <option>Strength Training</option>
                <option>Yoga</option>
                <option>HIIT</option>
                <option>Cycling</option>
                <option>Swimming</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Duration (minutes)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({...formData, duration: e.target.value})}
                placeholder="30"
              />
            </div>
            <div className="form-group">
              <label>Calories Burned</label>
              <input
                type="number"
                value={formData.calories}
                onChange={(e) => setFormData({...formData, calories: e.target.value})}
                placeholder="250"
              />
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="How did you feel? Any achievements?"
                rows={3}
              />
            </div>
            <button onClick={saveWorkout}>Save Workout</button>
          </div>
        )}

        <h2>Workout History</h2>
        {workouts.length === 0 ? (
          <div className="card">
            <p style={{ color: '#666' }}>No workouts logged yet. Start by adding your first workout!</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Duration</th>
                <th>Calories</th>
                <th>Notes</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {workouts.slice().reverse().map(workout => (
                <tr key={workout.id}>
                  <td>{workout.date}</td>
                  <td>{workout.type}</td>
                  <td>{workout.duration} min</td>
                  <td>{workout.calories} cal</td>
                  <td>{workout.notes}</td>
                  <td>
                    <button
                      onClick={() => deleteWorkout(workout.id)}
                      style={{ background: '#dc3545', padding: '0.5rem 1rem' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
