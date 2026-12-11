import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// 3. Consume context in Header component
// 4. Update UI based on auth status
export default function Header() {
  const { isAuthenticated, user, logout } = useContext(AuthContext);

  return (
    <header className="header">
      <div className="logo">
        <h2>AuthContext Demo</h2>
        <span>React Context API + localStorage</span>
      </div>

      <div className="header-right">
        {isAuthenticated ? (
          <div className="auth-controls">
            <span className="badge badge-in">Logged In as {user?.name || user?.email}</span>
            <button type="button" className="btn btn-logout" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <span className="badge badge-out">Not Logged In</span>
        )}
      </div>
    </header>
  );
}
