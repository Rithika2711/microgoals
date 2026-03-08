import { useState } from 'react'
import api from '../services/api'
import './CreateGoalForm.css'

export default function CreateGoalForm({ onGoalCreated }) {
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!title.trim()) {
      setError('Goal title is required')
      return
    }

    setLoading(true)

    try {
      const response = await api.post('/create', { title: title.trim() })
      setSuccess('Goal created successfully!')
      setTitle('')

      // Call the callback to refresh goals list
      setTimeout(() => {
        onGoalCreated(response.data.data)
        setSuccess('')
      }, 1000)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to create goal. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="create-goal-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What goal do you want to achieve?"
          disabled={loading}
          maxLength="100"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Goal'}
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}
    </form>
  )
}
