import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

function UpdatePassword() {
  const { user, logout } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    currentPassword: "",
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
  });

  const [alert, setAlert] = useState({ msg: "", type: "" });
  const [progress, setProgress] = useState(100);
  const [passwordStrength, setPasswordStrength] = useState("");
  const navigate=useNavigate();

  useEffect(() => {
    if(!user){
      navigate('/');
    }
    if (user?.email) {
      setFormData((prev) => ({ ...prev, email: user.email }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "newPassword") {
      setPasswordStrength(checkStrength(value));
    }
  };

  const toggleShowPassword = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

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

  const showGlobalAlert = (msg, type = "success") => {
    setAlert({ msg, type });
    setProgress(100);
  };

  // Alert progress effect
  useEffect(() => {
    if (!alert.msg) return;

    const duration = 3000; // 3s
    const intervalTime = 50;
    const step = (intervalTime / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          setAlert({ msg: "", type: "" });
          return 0;
        }
        return prev - step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [alert]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.currentPassword === formData.newPassword) {
      showGlobalAlert("New password cannot be the same as current password", "error");
      return;
    }

    if (passwordStrength === "Weak") {
      showGlobalAlert("Please choose a stronger password", "error");
      return;
    }

    try {
      const response = await axios.put(
        "http://localhost:5000/api/updatepassword",
        { ...formData }
      );
      showGlobalAlert(response.data.msg, "success");
      setTimeout(() => logout(), 1500); // auto logout after 1.5 sec
    } catch (error) {
      showGlobalAlert(error.response?.data?.msg || "Something went wrong", "error");
    }
  };

  const getStrengthColor = () => {
    if (passwordStrength === "Weak") return "text-red-500";
    if (passwordStrength === "Medium") return "text-yellow-500";
    if (passwordStrength === "Strong") return "text-green-600";
    return "";
  };

  return (
    <>
      {/* Main Form */}
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-xl transform transition-transform duration-500 hover:scale-105">
          <h2 className="text-2xl font-bold text-center mb-8">Update Password</h2>
          <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
            {/* Current Password */}
            <div className="relative">
              <input
                type={showPassword.currentPassword ? "text" : "password"}
                name="currentPassword"
                placeholder="Current Password"
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg p-3 w-full pr-10 focus:ring-2 focus:ring-teal-400 focus:outline-none transition"
              />
              <div
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => toggleShowPassword("currentPassword")}
              >
                {showPassword.currentPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
              </div>
            </div>

            {/* New Password */}
            <div className="relative">
              <input
                type={showPassword.newPassword ? "text" : "password"}
                name="newPassword"
                placeholder="New Password"
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg p-3 w-full pr-10 focus:ring-2 focus:ring-teal-400 focus:outline-none transition"
              />
              <div
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => toggleShowPassword("newPassword")}
              >
                {showPassword.newPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
              </div>
              {passwordStrength && (
                <p className={`text-sm mt-1 ${getStrengthColor()}`}>
                  Password strength: {passwordStrength}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition-all"
            >
              Update Password
            </button>
          </form>
        </div>
      </div>

      {/* Global Alert with Progress */}
      {alert.msg && (
        <div
          className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 w-4/5 max-w-md rounded-lg border p-4 shadow-lg z-[9999] ${
            alert.type === "success"
              ? "bg-green-100 border-green-500 text-green-700"
              : "bg-red-100 border-red-500 text-red-700"
          }`}
        >
          <div className="flex items-center justify-between">
            <span>{alert.msg}</span>
          </div>
          <div className="h-1 bg-gray-300 mt-3 rounded">
            <div
              className="h-1 bg-blue-600 rounded"
              style={{ width: `${progress}%`, transition: "width 0.05s linear" }}
            ></div>
          </div>
        </div>
      )}
    </>
  );
}

export default UpdatePassword;
