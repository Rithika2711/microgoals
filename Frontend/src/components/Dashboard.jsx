import { useState, useEffect } from 'react'
import api from '../services/api'
import AuthForm from './AuthForm'
import GoalsList from './GoalsList'
import CreateGoalForm from './CreateGoalForm'
import './Dashboard.css'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      fetchCurrentUser()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchCurrentUser = async () => {
    try {
      const response = await api.get('/me')
      setUser(response.data.data)
      setError(null)
    } catch (err) {
      console.log('Not authenticated')
      localStorage.removeItem('token')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setUser(null)
    setError(null)
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!user) {
    return <AuthForm onLoginSuccess={fetchCurrentUser} />
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🎯 MicroGoals</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          <section className="create-goal-section">
            <h2>Add a New Goal</h2>
            <CreateGoalForm onGoalCreated={() => {}} />
          </section>

          <section className="goals-section">
            <h2>Your Goals</h2>
            <GoalsList userId={user._id} />
          </section>
        </div>
      </main>

      {error && <div className="error-message">{error}</div>}
    </div>
  )
}
