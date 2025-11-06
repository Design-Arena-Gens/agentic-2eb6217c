'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface Meal {
  id: number
  date: string
  type: string
  name: string
  calories: number
  protein: number
  carbs: number
  fats: number
}

export default function Nutrition() {
  const [meals, setMeals] = useState<Meal[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    type: 'Breakfast',
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('meals')
    if (saved) {
      setMeals(JSON.parse(saved))
    }
  }, [])

  const todayMeals = meals.filter(m => m.date === new Date().toLocaleDateString())
  const totalCalories = todayMeals.reduce((sum, m) => sum + m.calories, 0)
  const totalProtein = todayMeals.reduce((sum, m) => sum + m.protein, 0)
  const totalCarbs = todayMeals.reduce((sum, m) => sum + m.carbs, 0)
  const totalFats = todayMeals.reduce((sum, m) => sum + m.fats, 0)

  const saveMeal = () => {
    const newMeal: Meal = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      type: formData.type,
      name: formData.name,
      calories: parseInt(formData.calories),
      protein: parseInt(formData.protein),
      carbs: parseInt(formData.carbs),
      fats: parseInt(formData.fats)
    }

    const updated = [...meals, newMeal]
    setMeals(updated)
    localStorage.setItem('meals', JSON.stringify(updated))

    setFormData({ type: 'Breakfast', name: '', calories: '', protein: '', carbs: '', fats: '' })
    setShowForm(false)
  }

  const deleteMeal = (id: number) => {
    const updated = meals.filter(m => m.id !== id)
    setMeals(updated)
    localStorage.setItem('meals', JSON.stringify(updated))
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
          <h1>Nutrition Tracker</h1>
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add Meal'}
          </button>
        </div>

        <h2>Today's Summary</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{totalCalories}</h3>
            <p>Calories</p>
          </div>
          <div className="stat-card">
            <h3>{totalProtein}g</h3>
            <p>Protein</p>
          </div>
          <div className="stat-card">
            <h3>{totalCarbs}g</h3>
            <p>Carbs</p>
          </div>
          <div className="stat-card">
            <h3>{totalFats}g</h3>
            <p>Fats</p>
          </div>
        </div>

        {showForm && (
          <div className="card" style={{ marginTop: '2rem' }}>
            <h2>Log New Meal</h2>
            <div className="form-group">
              <label>Meal Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snack</option>
              </select>
            </div>
            <div className="form-group">
              <label>Meal Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Chicken Salad"
              />
            </div>
            <div className="form-group">
              <label>Calories</label>
              <input
                type="number"
                value={formData.calories}
                onChange={(e) => setFormData({...formData, calories: e.target.value})}
                placeholder="450"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Protein (g)</label>
                <input
                  type="number"
                  value={formData.protein}
                  onChange={(e) => setFormData({...formData, protein: e.target.value})}
                  placeholder="25"
                />
              </div>
              <div className="form-group">
                <label>Carbs (g)</label>
                <input
                  type="number"
                  value={formData.carbs}
                  onChange={(e) => setFormData({...formData, carbs: e.target.value})}
                  placeholder="40"
                />
              </div>
              <div className="form-group">
                <label>Fats (g)</label>
                <input
                  type="number"
                  value={formData.fats}
                  onChange={(e) => setFormData({...formData, fats: e.target.value})}
                  placeholder="15"
                />
              </div>
            </div>
            <button onClick={saveMeal}>Save Meal</button>
          </div>
        )}

        <h2>Today's Meals</h2>
        {todayMeals.length === 0 ? (
          <div className="card">
            <p style={{ color: '#666' }}>No meals logged today. Start tracking your nutrition!</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Name</th>
                <th>Calories</th>
                <th>Protein</th>
                <th>Carbs</th>
                <th>Fats</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {todayMeals.map(meal => (
                <tr key={meal.id}>
                  <td>{meal.type}</td>
                  <td>{meal.name}</td>
                  <td>{meal.calories}</td>
                  <td>{meal.protein}g</td>
                  <td>{meal.carbs}g</td>
                  <td>{meal.fats}g</td>
                  <td>
                    <button
                      onClick={() => deleteMeal(meal.id)}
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
          <h2>Nutrition Guidelines</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
            <div>
              <h3 style={{ color: '#667eea', fontSize: '1.2rem' }}>Protein</h3>
              <p style={{ color: '#666' }}>0.8-1g per pound of body weight for muscle building</p>
            </div>
            <div>
              <h3 style={{ color: '#667eea', fontSize: '1.2rem' }}>Carbohydrates</h3>
              <p style={{ color: '#666' }}>45-65% of daily calories for energy</p>
            </div>
            <div>
              <h3 style={{ color: '#667eea', fontSize: '1.2rem' }}>Fats</h3>
              <p style={{ color: '#666' }}>20-35% of daily calories for hormone production</p>
            </div>
            <div>
              <h3 style={{ color: '#667eea', fontSize: '1.2rem' }}>Hydration</h3>
              <p style={{ color: '#666' }}>Drink 8-10 glasses of water daily</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
