import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import jwt_decode from 'jwt-decode';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);

  // Check if token is valid
  const isTokenValid = (token) => {
    if (!token) return false;
    
    try {
      const decoded = jwt_decode(token);
      const currentTime = Date.now() / 1000;
      
      return decoded.exp > currentTime;
    } catch (error) {
      return false;
    }
  };

  // Check authentication status
  const checkAuth = useCallback(async () => {
    if (token && isTokenValid(token)) {
      setLoading(true);
      try {
        const config = {
          headers: {
            'x-auth-token': token
          }
        };
        
        const res = await axios.get('/api/auth/me', config);
        setUser(res.data);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    } else if (token) {
      // Token is invalid, remove it
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    }
  }, [token]);

  // Register user
  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', userData);
      
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      toast.success('Registration successful!');
      
      return true;
    } catch (error) {
      const message = 
        error.response && error.response.data.message 
          ? error.response.data.message 
          : 'Registration failed. Please try again.';
      
      toast.error(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Login user
  const login = async (userData) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', userData);
      const receivedToken = res.data.token;
      
      localStorage.setItem('token', receivedToken);
      setToken(receivedToken);
      
      // Immediately fetch user data after setting token
      if (receivedToken) {
        try {
          const config = {
            headers: {
              'x-auth-token': receivedToken
            }
          };
          
          const userRes = await axios.get('/api/auth/me', config);
          setUser(userRes.data);
          toast.success('Login successful!');
          return true;
        } catch (userError) {
          console.error('Failed to fetch user data:', userError);
          toast.error('Login successful but failed to load user data');
          return false;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      const message = error.response && error.response.data.errors 
        ? error.response.data.errors[0].msg 
        : 'Login failed. Please check your credentials.';
      
      toast.error(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    toast.info('You have been logged out');
  };

  // Set axios default headers
  if (token) {
    axios.defaults.headers.common['x-auth-token'] = token;
  } else {
    delete axios.defaults.headers.common['x-auth-token'];
  }

  const value = {
    user,
    token,
    isAuthenticated: !!user,
    loading,
    register,
    login,
    logout,
    checkAuth
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
