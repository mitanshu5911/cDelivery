import axios from "axios";
import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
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

  const [studentProfile, setStudentProfile] = useState(() => {
    try {
      const s = localStorage.getItem("studentProfile");
      return s ? JSON.parse(s) : null;
    } catch (e) {
      console.error("Error parsing studentProfile:", e);
      return null;
    }
  });

  // useEffect(() => {
  //   if (token) {
  //     axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  //   } else {
  //     delete axios.defaults.headers.common["Authorization"];
  //   }
  // }, [token]);
  // Login function
  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", tokenData);
     axios.defaults.headers.common["Authorization"] = `Bearer ${tokenData}`;
  };
  
  
  const profile = (data) =>{
    setStudentProfile(data??null);
    if(data) localStorage.setItem("studentProfile", JSON.stringify(data));
    else localStorage.removeItem("studentProfile");
  }
  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    setStudentProfile(null);
    console.log("Logging out user:", user, new Date().toISOString());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("studentProfile");
     delete axios.defaults.headers.common["Authorization"];
    navigate("/");
  };

  // Memoized context value
  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      studentProfile,
      profile,
      isAuthenticated: !!token,
    }),
    [user, token, studentProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
