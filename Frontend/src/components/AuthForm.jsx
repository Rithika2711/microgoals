import { useState } from 'react'
import api from '../services/api'
import './AuthForm.css'

export default function AuthForm({ onLoginSuccess }) {
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    
    // Validate input fields
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all required fields')
      return
    }
    if (isSignup && !name.trim()) {
      setError('Full name is required for signup')
      return
    }
    
    setLoading(true)

    try {
      const endpoint = isSignup ? '/signup' : '/login'
      const payload = isSignup
        ? { name: name.trim(), email: email.trim(), password }
        : { email: email.trim(), password }

      console.log("📤 Sending request to:", endpoint, payload)
      
      const response = await api.post(endpoint, payload)
      
      console.log("✅ Response received:", response.data)

      localStorage.setItem('token', response.data.token)
      setSuccess(
        isSignup ? 'Account created successfully!' : 'Login successful!'
      )

      // Reset form
      setName('')
      setEmail('')
      setPassword('')

      // Call the callback after a short delay
      setTimeout(() => {
        onLoginSuccess()
      }, 500)
    } catch (err) {
      console.log("❌ ERROR RESPONSE:", err.response?.data)
      console.log("❌ ERROR STATUS:", err.response?.status)
      console.log("❌ ERROR FULL:", err)
      
      // Provide more specific error messages
      let errorMsg = 'An error occurred. Please try again.'
      
      if (err.response?.data?.message) {
        errorMsg = err.response.data.message
      } else if (err.response?.status === 409) {
        errorMsg = 'This email is already registered. Please use a different email.'
      } else if (err.response?.status === 401) {
        errorMsg = 'Email or password is incorrect.'
      } else if (err.response?.status === 400) {
        errorMsg = 'Please check your input and try again.'
      } else if (err.message === 'Network Error') {
        errorMsg = 'Cannot connect to the server. Please make sure the backend is running.'
      }
      
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🎯 MicroGoals</h1>
        <h2>{isSignup ? 'Create Account' : 'Login'}</h2>

        {error && <div className="error-alert">{error}</div>}
        {success && <div className="success-alert">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isSignup && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required={isSignup}
                disabled={loading}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Loading...' : isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <p className="toggle-form">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup)
              setError('')
              setSuccess('')
            }}
            className="toggle-btn"
          >
            {isSignup ? 'Login here' : 'Sign up here'}
          </button>
        </p>
      </div>
    </div>
  )
}
