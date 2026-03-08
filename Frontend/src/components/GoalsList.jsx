import { useState, useEffect } from 'react'
import api from '../services/api'
import GoalItem from './GoalItem'
import './GoalsList.css'

export default function GoalsList() {
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchGoals()
  }, [])

  const fetchGoals = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.get('/goals/all')
      setGoals(response.data.data || [])
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to fetch goals. Please try again.'
      )
      setGoals([])
    } finally {
      setLoading(false)
    }
  }

  const handleGoalUpdated = async (goalId, updatedData) => {
    try {
      const response = await api.put(`/${goalId}`, updatedData)
      // Update the goals list with the new data
      setGoals(
        goals.map((goal) =>
          goal._id === goalId ? response.data.data : goal
        )
      )
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to update goal. Please try again.'
      )
    }
  }

  const handleGoalDeleted = async (goalId) => {
    try {
      await api.delete(`/${goalId}`)
      setGoals(goals.filter((goal) => goal._id !== goalId))
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to delete goal. Please try again.'
      )
    }
  }

  if (loading) {
    return <div className="goals-loading">Loading your goals...</div>
  }

  if (error) {
    return (
      <div className="goals-error">
        <p>{error}</p>
        <button onClick={fetchGoals}>Retry</button>
      </div>
    )
  }

  if (goals.length === 0) {
    return (
      <div className="goals-empty">
        <p>No goals yet! Create one to get started 🚀</p>
      </div>
    )
  }

  const completedGoals = goals.filter((goal) => goal.completed)
  const pendingGoals = goals.filter((goal) => !goal.completed)

  return (
    <div className="goals-container">
      {pendingGoals.length > 0 && (
        <div className="goals-section">
          <h3>Pending Goals ({pendingGoals.length})</h3>
          <div className="goals-list">
            {pendingGoals.map((goal) => (
              <GoalItem
                key={goal._id}
                goal={goal}
                onUpdate={handleGoalUpdated}
                onDelete={handleGoalDeleted}
              />
            ))}
          </div>
        </div>
      )}

      {completedGoals.length > 0 && (
        <div className="goals-section completed-section">
          <h3>Completed Goals ({completedGoals.length})</h3>
          <div className="goals-list">
            {completedGoals.map((goal) => (
              <GoalItem
                key={goal._id}
                goal={goal}
                onUpdate={handleGoalUpdated}
                onDelete={handleGoalDeleted}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
