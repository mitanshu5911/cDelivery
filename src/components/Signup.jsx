import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import axios from "axios";

const Signup = ({ onClose, onOpenLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("weak");
  const [alert, setAlert] = useState(null); // global alert
  const [progress, setProgress] = useState(100);

  // Password strength checker
  const checkStrength = (pwd) => {
    if (!pwd) return "";
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;

    if (strength <= 1) return "Weak";
    if (strength === 2) return "Medium";
    return "Strong";
  };

  useEffect(() => {
    setPasswordStrength(checkStrength(password));
  }, [password]);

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
            // Only close signup & open login if SUCCESS
            if (alert.type === "success") {
              onClose();
              onOpenLogin();
            }
            setAlert(null);
            return 0;
          }
          return prev - step;
        });
      }, interval);

      return () => clearInterval(timer);
    }
  }, [alert, onClose, onOpenLogin]);

  const handleSignup = async (e) => {
    e.preventDefault();
    if(passwordStrength !=="Strong"){
      setAlert({
        type: "error",
        msg:
          "Please fill Strong password!!! (user not registered)"
      });
      return;
    }
    try {
      const response = await axios.post("http://localhost:5000/api/signup", {
        name,
        email,
        password,
      });
      setAlert({ type: "success", msg: response.data.msg || "✅ Signup successful!" });
    } catch (error) {
      setAlert({
        type: "error",
        msg:
          (error.response && error.response.data.msg) ||
          "Something went wrong. Please try again.",
      });
    }
  };

  // Handle manual close (don’t force login unless success)
  const handleCloseAlert = () => {
    if (alert?.type === "success") {
      onClose();
      onOpenLogin();
    }
    setAlert(null);
  };

  return (
    <>
      {/* Modal */}
      <motion.div
        className="mt-20 fixed inset-0 flex items-center justify-center bg-opacity-50 z-50"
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

          <h2 className="text-xl font-bold mb-4">Sign Up</h2>

          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value.toLowerCase())}
              className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
            <div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password (8-14 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 w-full"
                minLength={8}
                maxLength={14}
                required
              />
              <div className="text-sm mt-1">
                Password strength:{" "}
                <span
                  className={
                    passwordStrength === "Weak"
                      ? "text-red-500"
                      : passwordStrength === "Medium"
                      ? "text-yellow-500"
                      : "text-green-600"
                  }
                >
                  {passwordStrength}
                </span>
              </div>
            </div>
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
              Create Account
            </button>
          </form>
        </motion.div>
      </motion.div>

      {/* Global Alert - bottom of page (80% width, centered) */}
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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 
              1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 
              1.566zM8 5c.535 0 .954.462.9.995l-.35 
              3.507a.552.552 0 0 1-1.1 0L7.1 
              5.995A.905.905 0 0 1 8 5zm.002 
              6a1 1 0 1 1 0 2 1 1 0 
              0 1 0-2z" />
            </svg>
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

export default Signup;
