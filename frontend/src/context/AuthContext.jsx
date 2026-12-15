import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let active = true;
    authService.getCurrentUser().then((storedUser) => {
      if (active) {
        setUser(storedUser);
        setIsInitializing(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const { user: nextUser } = await authService.login(credentials);
    setUser(nextUser);
    return nextUser;
  }, []);

  const loginDemo = useCallback(async () => {
    const { user: demoUser } = await authService.loginDemoUser();
    setUser(demoUser);
    return demoUser;
  }, []);

  const register = useCallback(async (payload) => {
    const { user: createdUser } = await authService.register(payload);
    setUser(createdUser);
    return createdUser;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      login,
      loginDemo,
      register,
      logout,
    }),
    [user, isInitializing, login, loginDemo, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return context;
}
