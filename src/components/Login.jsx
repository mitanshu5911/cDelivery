import React, { useContext, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {  useAuth } from "../context/AuthContext";
import { X } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ onClose, onLogin, onSwitchToSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [alert, setAlert] = useState(null); // global alert
  const [progress, setProgress] = useState(100);
  const [profilePresent,setProfilePresent] = useState();
  const { login,profile } = useAuth();

  // Auto dismiss alert with progress bar
  useEffect(() => {
    if (alert) {
      setProgress(100);
      const duration = 3000; // 3s
      const interval = 100;
      const step = 100 / (duration / interval);

      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev <= step) {
            clearInterval(timer);
            setAlert(null);
            // Only close login modal if success
            if (alert.type === "success") {
              onClose();
            }
            return 0;
          }
          return prev - step;
        });
      }, interval);

      return () => clearInterval(timer);
    }
  }, [alert, onClose]);

  const fetchProfileData = async (userEmail) => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/getProfileData",
          { params: { email: userEmail } }
        );
        
        if(response.data){
          profile(response.data);
        }        
        setProfilePresent(true);
        console.log(response.data);
        return response.data;
      } catch (error) {
        console.log("Problem in fetching your data :" + error);
        setProfilePresent(false);
      }
    };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });
      const { token, user } = response.data;

      if (token && user) {
        login(user, token);
        const profileData = await fetchProfileData(user.email); // Pass email and AWAIT the result
        setAlert({ type: "success", msg: "✅ Login successful!" });
        onLogin();
      
      if (!profileData) {
        navigate("/profile");
      }

      } else {
        setAlert({ type: "error", msg: "⚠️ Login failed. Please try again." });
      }
    } catch (err) {
      console.error(err);
      setAlert({
        type: "error",
        msg:
          (err.response && err.response.data.msg) ||
          "❌ Invalid credentials or server error!",
      });
    }
  };

  // Handle manual close (don’t force modal close unless success)
  const handleCloseAlert = () => {
    if (alert?.type === "success") {
      onClose();
    }
    setAlert(null);
  };

  return (
    <>
      {/* Modal */}
      <motion.div
        className="mt-20 fixed inset-0 flex items-center justify-center bg-transparent bg-opacity-50 z-50 "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6 w-96 relative"
          style={{ boxShadow: "0 15px 30px 15px rgba(0, 0, 0, 0.5)" }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>

          <h2 className="text-xl font-bold mb-4">Login</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Chitkara Email"
              className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span>
              <input
                type="checkbox"
                id="showPassword"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />{" "}
              Show Password
            </span>
            <button
              type="submit"
              className="bg-orange-600 text-white py-2 rounded-lg font-bold hover:bg-orange-700 transition"
            >
              Login
            </button>
          </form>

          {/* Signup link */}
          <p className="text-sm text-gray-600 mt-4 text-center">
            Don’t have an account?{" "}
            <button
              onClick={() => {
                onClose();
                onSwitchToSignup();
              }}
              className="text-orange-600 font-semibold hover:underline"
            >
              Sign up
            </button>
          </p>
        </motion.div>
      </motion.div>

      {/* Global Alert - same theme as Signup */}
      {alert && (
        <div
          className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 w-4/5 rounded-lg border p-4 shadow-lg z-[9999] ${
            alert.type === "success"
              ? "bg-green-100 border-green-500 text-green-700"
              : "bg-red-100 border-red-500 text-red-700"
          }`}
        >
          {/* Close button inside alert */}
          <button
            onClick={handleCloseAlert}
            className="absolute top-2 right-2 text-gray-600 hover:text-black"
          >
            <X size={16} />
          </button>
          <div className="flex items-center gap-1">
            
            <span>{alert.msg}</span>
          </div>
          {/* Progress bar */}
          <div className="h-1 bg-gray-300 mt-3 rounded">
            <div
              className="h-1 bg-blue-600 rounded"
              style={{ width: `${progress}%`, transition: "width 0.1s linear" }}
            ></div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
