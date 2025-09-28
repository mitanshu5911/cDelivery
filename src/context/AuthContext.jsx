import React, { createContext, useContext, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

// Create the Auth context
export const AuthContext = createContext();

// Custom hook to access Auth context
export const useAuth = () => {
  return useContext(AuthContext);
};

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  // Initialize user from localStorage
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Error parsing user from localStorage:", error);
      return null;
    }
  });

  // Initialize token from localStorage
  const [token, setToken] = useState(() => {
    try {
      const storedToken = localStorage.getItem("token");
      return storedToken ? storedToken : null;
    } catch (error) {
      console.error("Error reading token from localStorage:", error);
      return null;
    }
  });

  // Login function
  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", tokenData);
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    console.log("Logging out user:", user, new Date().toISOString());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  // Memoized context value
  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      isAuthenticated: !!token,
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
