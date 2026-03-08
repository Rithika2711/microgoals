import { useState } from 'react'
import './GoalItem.css'

export default function GoalItem({ goal, onUpdate, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleToggle = () => {
    onUpdate(goal._id, { completed: !goal.completed })
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      setIsDeleting(true)
      try {
        await onDelete(goal._id)
      } finally {
        setIsDeleting(false)
      }
    }
  }

  return (
    <div className={`goal-item ${goal.completed ? 'completed' : ''}`}>
      <div className="goal-content">
        <input
          type="checkbox"
          checked={goal.completed}
          onChange={handleToggle}
          className="goal-checkbox"
          aria-label={`Mark ${goal.title} as ${
            goal.completed ? 'incomplete' : 'complete'
          }`}
        />
        <span className="goal-title">{goal.title}</span>
      </div>

      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="delete-btn"
        title="Delete goal"
      >
        {isDeleting ? '...' : '🗑️'}
      </button>
    </div>
  )
}
