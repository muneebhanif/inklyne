import React, { createContext, useState, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [accessToken, setAccessToken] = useState(localStorage.getItem('accessToken'));

  const API_BASE_URL = "http://localhost:5000/api";

  // Create axios instance with auth interceptor
  const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
  });

  // Add auth interceptor
  api.interceptors.request.use((config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  });

  // Add response interceptor for token refresh
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401 && error.response?.data?.message === 'Access token expired') {
        try {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true });
          if (response.data.success) {
            setAccessToken(response.data.data.accessToken);
            localStorage.setItem('accessToken', response.data.data.accessToken);
            // Retry the original request
            error.config.headers.Authorization = `Bearer ${response.data.data.accessToken}`;
            return axios(error.config);
          }
        } catch (refreshError) {
          // Refresh failed, logout user
          logout();
        }
      }
      return Promise.reject(error);
    }
  );

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, {
        name,
        email,
        password,
      });
      
      if (response.data.success) {
        setUser(response.data.data.user);
        setAccessToken(response.data.data.accessToken);
        localStorage.setItem('accessToken', response.data.data.accessToken);
        toast.success("Account created successfully!");
        return { success: true };
      } else {
        toast.error(response.data.message || "Registration failed");
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      // Don't log sensitive error details to console
      const message = error.response?.data?.message || "Registration failed. Please try again.";
      toast.error(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password,
      });
      
      if (response.data.success) {
        setUser(response.data.data.user);
        setAccessToken(response.data.data.accessToken);
        localStorage.setItem('accessToken', response.data.data.accessToken);
        toast.success("Login successful!");
        return { success: true, user: response.data.data.user };
      } else {
        toast.error(response.data.message || "Login failed");
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      // Don't log sensitive error details to console
      const message = error.response?.data?.message || "Login failed. Please try again.";
      toast.error(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const adminLogin = async (email, password) => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/admin-login`, {
        email,
        password,
      });
      
      if (response.data.success) {
        setUser(response.data.data.user);
        setAccessToken(response.data.data.accessToken);
        localStorage.setItem('accessToken', response.data.data.accessToken);
        toast.success("Admin login successful!");
        return { success: true, user: response.data.data.user };
      } else {
        toast.error(response.data.message || "Admin login failed");
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      // Don't log sensitive error details to console
      const message = error.response?.data?.message || "Admin login failed. Please try again.";
      toast.error(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem('accessToken');
    toast.success("Logged out successfully!");
  };

  const value = {
    user,
    loading,
    accessToken,
    api,
    register,
    login,
    adminLogin,
    logout,
    refreshToken: async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true });
        if (response.data.success) {
          setAccessToken(response.data.data.accessToken);
          localStorage.setItem('accessToken', response.data.data.accessToken);
          return response.data.data.accessToken;
        }
      } catch (error) {
        logout();
        throw error;
      }
    }
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
