import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// 3. Consume context in Login component
// 4. Update UI based on auth status
export default function Login() {
  const { isAuthenticated, user, token, login, logout } = useContext(AuthContext);
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (!result.ok) {
      setError(result.message);
    }
  };

  if (isAuthenticated) {
    return (
      <div className="card">
        <h3>Welcome, {user?.name}!</h3>
        <p className="info-text">
          You are logged in. Your token is saved in <code>localStorage</code> under the key{' '}
          <code>auth_token</code>.
        </p>

        <div className="details-box">
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Stored Token:</strong> <code>{token}</code>
          </p>
        </div>

        <button type="button" className="btn btn-logout" onClick={logout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Login</h3>
      <p className="info-text">Enter credentials to log in and persist your auth token.</p>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </div>
  );
}
