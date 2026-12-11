# React Context API — Authentication State Demo

Implements the task steps:
1. **Create `AuthContext` with `React.createContext`** (`src/context/AuthContext.jsx`)
2. **Provide auth state in top-level component** (`AuthProvider` wrapping `App` in `src/App.jsx`)
3. **Consume context in `Login` and `Header` components** (`useAuth()` hook in `src/components/Login.jsx` and `src/components/Header.jsx`)
4. **Update UI based on auth status** (Header, Login card, and Protected Workspace view dynamically reflect login/logout state)
5. **Persist auth token in `localStorage`** (Token and user session are synced to `localStorage` and restored on reload)

## How to Run

```bash
npm install
npm run dev
```
