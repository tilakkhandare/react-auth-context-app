# React Context API Authentication App

## Implemented Steps
1. **Create `AuthContext` with `React.createContext`** (`src/context/AuthContext.jsx`)
2. **Provide auth state in top-level component** (`AuthProvider` in `src/App.jsx`)
3. **Consume context in `Login` and `Header` components** (`useContext(AuthContext)` in `src/components/Login.jsx` and `src/components/Header.jsx`)
4. **Update UI based on auth status** (Both `Header` and `Login` dynamically switch between logged-in and logged-out views)
5. **Persist auth token in `localStorage`** (`auth_token` and `auth_user` are saved in `localStorage` and restored on page reload)

## Run Instructions
```bash
npm install
npm run dev
```
