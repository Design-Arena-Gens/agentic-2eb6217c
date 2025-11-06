'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface ProgressEntry {
  id: number
  date: string
  weight: number
  bodyFat: number
  measurements: {
    chest: number
    waist: number
    hips: number
    arms: number
  }
  notes: string
}

export default function Progress() {
  const [entries, setEntries] = useState<ProgressEntry[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    weight: '',
    bodyFat: '',
    chest: '',
    waist: '',
    hips: '',
    arms: '',
    notes: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('progress')
    if (saved) {
      setEntries(JSON.parse(saved))
    }
  }, [])

  const saveEntry = () => {
    const newEntry: ProgressEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      weight: parseFloat(formData.weight),
      bodyFat: parseFloat(formData.bodyFat),
      measurements: {
        chest: parseFloat(formData.chest),
        waist: parseFloat(formData.waist),
        hips: parseFloat(formData.hips),
        arms: parseFloat(formData.arms)
      },
      notes: formData.notes
    }

    const updated = [...entries, newEntry]
    setEntries(updated)
    localStorage.setItem('progress', JSON.stringify(updated))

    setFormData({ weight: '', bodyFat: '', chest: '', waist: '', hips: '', arms: '', notes: '' })
    setShowForm(false)
  }

  const deleteEntry = (id: number) => {
    const updated = entries.filter(e => e.id !== id)
    setEntries(updated)
    localStorage.setItem('progress', JSON.stringify(updated))
  }

  const latestEntry = entries[entries.length - 1]
  const firstEntry = entries[0]
  const weightChange = latestEntry && firstEntry ? latestEntry.weight - firstEntry.weight : 0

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
          <h1>Progress Tracker</h1>
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add Entry'}
          </button>
        </div>

        {latestEntry && (
          <>
            <h2>Current Stats</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{latestEntry.weight}</h3>
                <p>Weight (lbs)</p>
              </div>
              <div className="stat-card">
                <h3>{latestEntry.bodyFat}%</h3>
                <p>Body Fat</p>
              </div>
              <div className="stat-card">
                <h3>{weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)}</h3>
                <p>Weight Change (lbs)</p>
              </div>
              <div className="stat-card">
                <h3>{entries.length}</h3>
                <p>Total Entries</p>
              </div>
            </div>
          </>
        )}

        {showForm && (
          <div className="card" style={{ marginTop: '2rem' }}>
            <h2>Log Progress Entry</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Weight (lbs)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                  placeholder="150"
                />
              </div>
              <div className="form-group">
                <label>Body Fat (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.bodyFat}
                  onChange={(e) => setFormData({...formData, bodyFat: e.target.value})}
                  placeholder="18.5"
                />
              </div>
            </div>

            <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem', color: '#667eea' }}>Body Measurements (inches)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Chest</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.chest}
                  onChange={(e) => setFormData({...formData, chest: e.target.value})}
                  placeholder="38"
                />
              </div>
              <div className="form-group">
                <label>Waist</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.waist}
                  onChange={(e) => setFormData({...formData, waist: e.target.value})}
                  placeholder="32"
                />
              </div>
              <div className="form-group">
                <label>Hips</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.hips}
                  onChange={(e) => setFormData({...formData, hips: e.target.value})}
                  placeholder="36"
                />
              </div>
              <div className="form-group">
                <label>Arms</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.arms}
                  onChange={(e) => setFormData({...formData, arms: e.target.value})}
                  placeholder="14"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="How are you feeling? Any observations?"
                rows={3}
              />
            </div>
            <button onClick={saveEntry}>Save Entry</button>
          </div>
        )}

        <h2>Progress History</h2>
        {entries.length === 0 ? (
          <div className="card">
            <p style={{ color: '#666' }}>No progress entries yet. Start tracking your journey!</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Weight</th>
                <th>Body Fat</th>
                <th>Chest</th>
                <th>Waist</th>
                <th>Hips</th>
                <th>Arms</th>
                <th>Notes</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {entries.slice().reverse().map(entry => (
                <tr key={entry.id}>
                  <td>{entry.date}</td>
                  <td>{entry.weight} lbs</td>
                  <td>{entry.bodyFat}%</td>
                  <td>{entry.measurements.chest}"</td>
                  <td>{entry.measurements.waist}"</td>
                  <td>{entry.measurements.hips}"</td>
                  <td>{entry.measurements.arms}"</td>
                  <td>{entry.notes}</td>
                  <td>
                    <button
                      onClick={() => deleteEntry(entry.id)}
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

        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>Progress Tips</h2>
          <ul style={{ color: '#666', lineHeight: '1.8', marginLeft: '1.5rem' }}>
            <li>Weigh yourself at the same time each day for consistency</li>
            <li>Take progress photos monthly to see visual changes</li>
            <li>Remember that muscle weighs more than fat</li>
            <li>Focus on how you feel, not just the numbers</li>
            <li>Celebrate non-scale victories like increased strength or endurance</li>
            <li>Be patient - sustainable progress takes time</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
