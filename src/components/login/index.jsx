import { useState } from 'react'
import Logo from '../../assets/logo.png'
import './Login.css'



function Login() {
  const [count, setCount] = useState(0)

  return (
    <div className="login">
      <div className="login-desc">
        <img src={Logo} alt="DMV logo" />
        <h1>Message Platform Admin</h1>

        <h2>Admin Control Center</h2>
        <p>Manage providers, customers, bookings, reviews, and platform safety from one secure dashboard.</p>

        <ul>
          <li>Provide & Customer Monitoring</li>
          <li>Review & Rating Moderation</li>
          <li>Fraud & Risk Management</li>
        </ul>
      </div>
      <div className="login-form-container">
        <form className="login-form">
          <h2>Admin login</h2>
          <p>Secure access for platform administrators only</p>
          
          <label htmlFor="emailaddress">Email Address</label>
          <input type="text" id="emailaddress" name="emailaddress" placeholder="Enter your email address" />

          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" placeholder="Enter your password" />
          
          <a href="/forgot-password">Forgot password?</a>
          <button type="submit">Login</button>

          <p className="pg-bottom">This area is restricted to authorized administrators.</p>
        </form>
      </div>
    </div>
  )
}

export default Login