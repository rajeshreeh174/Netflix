import { createContext, useContext, useState, useEffect } from 'react';
import {
  isAuthenticated,
  getUserData,
  clearUserSession,
  loginUser as authLogin,
  registerUser as authRegister,
} from '../services/auth';

/**
 * Authentication Context
 */
const AuthContext = createContext(null);

/**
 * AuthProvider component
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = () => {
      if (isAuthenticated()) {
        const userData = getUserData();
        setUser(userData);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  /**
   * Login function
   */
  const login = async (email, password) => {
    try {
      const { user: userData } = authLogin(email, password);
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Register function
   */
  const register = async (userData) => {
    try {
      const { user: newUser } = authRegister(userData);
      setUser(newUser);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Logout function
   */
  const logout = () => {
    clearUserSession();
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use AuthContext
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
