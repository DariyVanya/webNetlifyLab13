import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const AuthContext = createContext();

const STORAGE_USERS_KEY = 'tl-auth-users';
const STORAGE_ACTIVE_USER_KEY = 'tl-auth-active-user';

const DEFAULT_USERS = [
  { id: 'demo', email: 'demo@traffic.app', password: 'demo123', role: 'user', name: 'Demo User' },
  { id: 'admin', email: 'admin@traffic.app', password: 'admin123', role: 'admin', name: 'Admin' },
];

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USERS_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_USERS;
    } catch (error) {
      console.error('Cannot read saved users:', error);
      return DEFAULT_USERS;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACTIVE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Cannot read saved active user:', error);
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_ACTIVE_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
    }
  }, [user]);

  const login = useCallback(
    (email, password) => {
      const normalized = email.trim().toLowerCase();
      const found = users.find(
        (u) => u.email.toLowerCase() === normalized && u.password === password
      );

      if (!found) {
        return { success: false, message: 'Невірний логін або пароль' };
      }

      setUser(found);
      return { success: true, user: found };
    },
    [users]
  );

  const register = useCallback(
    (email, password, name = '') => {
      const normalized = email.trim().toLowerCase();

      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return { success: false, message: 'Користувач з таким email вже існує' };
      }

      const newUser = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        email: normalized,
        password,
        role: 'user',
        name: name || normalized.split('@')[0],
      };

      setUsers((prev) => [...prev, newUser]);
      setUser(newUser);
      return { success: true, user: newUser };
    },
    [users]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [login, logout, register, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

