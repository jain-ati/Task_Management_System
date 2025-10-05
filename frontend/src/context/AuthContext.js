import React, { createContext, useState, useEffect } from 'react';
import { loginUser, signupUser, getCurrentUser } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkUserLoggedIn();
  }, []);

  const checkUserLoggedIn = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const userData = await getCurrentUser();
        setUser(userData);
      }
    } catch (error) {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const { token, user } = await loginUser(email, password);
      localStorage.setItem('token', token);
      setUser(user);
      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  const signup = async (name, email, password) => {
    try {
      setError(null);
      const { token, user } = await signupUser(name, email, password);
      localStorage.setItem('token', token);
      setUser(user);
      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};