import React from 'react';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Login from './components/Login';

// 2. Provide auth state in top-level component
export default function App() {
  return (
    <AuthProvider>
      <div className="container">
        <Header />
        <main className="main-content">
          <Login />
        </main>
      </div>
    </AuthProvider>
  );
}
