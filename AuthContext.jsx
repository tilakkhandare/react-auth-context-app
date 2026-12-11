import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create AuthContext with React.createContext
export const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {}
});

const TOKEN_STORAGE_KEY = 'auth_token';
const USER_STORAGE_KEY = 'auth_user';

export function AuthProvider({ children }) {
  // 5. Persist auth token in localStorage (initialize from localStorage)
  const [token, setToken] = useState(() => {
    try {
      return window.localStorage.getItem(TOKEN_STORAGE_KEY) || null;
    } catch (e) {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const raw = window.localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  // Sync token changes to localStorage
  useEffect(() => {
    try {
      if (token) {
        window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      } else {
        window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    } catch (e) {
      console.error('localStorage error:', e);
    }
  }, [token]);

  // Sync user changes to localStorage
  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (e) {
      console.error('localStorage error:', e);
    }
  }, [user]);

  const login = (email, password) => {
    if (!email || !password) {
      return { ok: false, message: 'Email and password are required.' };
    }

    const cleanEmail = email.trim();
    const userName = cleanEmail.split('@')[0] || 'User';
    const fakeToken = 'jwt_' + Math.random().toString(36).substring(2) + '_' + Date.now();

    const userData = {
      name: userName,
      email: cleanEmail
    };

    setToken(fakeToken);
    setUser(userData);
    return { ok: true };
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = Boolean(token);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
