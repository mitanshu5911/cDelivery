import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
// import { FileX, User } from "lucide-react";
import { User, Menu, X } from "lucide-react";
import Login from "../../components/Login";
import Signup from "../../components/Signup";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  //  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Components", path: "/components" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Settings", path: "/settings" },
  ];

  // const handleLogin = () => {
  //   setIsLoggedIn(true);
  // }
  
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768); // Tailwind md breakpoint = 768px

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    


<>
  {isMobile ? 
  (
    <header className="sticky top-0 z-50 h-20 w-full bg-orange-600 px-6 flex items-center justify-between">
      {/* BRAND */}
      <NavLink to="/">
        <div className="flex items-center">
          <h1 className="text-red-700 text-3xl font-bold">C</h1>
          <h2 className="text-white text-xl font-bold">Delivery</h2>
        </div>
      </NavLink>

      {/* -------- DESKTOP HEADER -------- */}
      <div className="hidden md:flex w-full items-center justify-between ml-10">
        {!isAuthenticated ? (
          <div className="ml-auto">
            <button
              onClick={() => setShowModal(true)}
              className="bg-white text-orange-600 px-4 py-2 rounded-lg font-bold hover:bg-orange-100 transition flex items-center gap-2"
            >
              <User size={18} /> Login
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center w-full gap-16">
            {/* Left side (2 items) */}
            <div className="flex gap-6">
              {navItems.slice(0, 2).map((item, idx) => (
                <NavLink
                  key={idx}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-semibold transition ${
                      isActive ? "text-yellow-300" : "text-white"
                    } hover:text-yellow-200`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            <div className="w-40"></div>

            {/* Right side (2 items) */}
            <div className="flex gap-6">
              {navItems.slice(2, 4).map((item, idx) => (
                <NavLink
                  key={idx}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-semibold transition ${
                      isActive ? "text-yellow-300" : "text-white"
                    } hover:text-yellow-200`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* -------- MOBILE HEADER -------- */}
      <div className="flex md:hidden">
        {!isAuthenticated ? (
          <button
            onClick={() => setShowModal(true)}
            className="bg-white text-orange-600 px-3 py-1.5 rounded-lg font-bold hover:bg-orange-100 transition flex items-center gap-2"
          >
            <User size={16} /> Login
          </button>
        ) : (
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="text-white"
          >
            {showMobileMenu ? <X size={26} /> : <Menu size={26} />}
          </button>
        )}
      </div>

      {/* -------- MOBILE OFFCANVAS -------- */}
      <AnimatePresence>
        {showMobileMenu && isAuthenticated && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute top-20 left-0 w-full bg-orange-700 text-white flex flex-col gap-6 p-6 md:hidden shadow-lg"
          >
            {navItems.map((item, idx) => (
              <NavLink
                key={idx}
                to={item.path}
                className={({ isActive }) =>
                  `font-semibold ${
                    isActive ? "text-yellow-300" : "text-white"
                  } hover:text-yellow-200`
                }
                onClick={() => setShowMobileMenu(false)}
              >
                {item.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* -------- MODALS -------- */}
      <AnimatePresence>
        {showModal && (
          <Login
            onClose={() => setShowModal(false)}
            onLogin={() => {
              setIsLoggedIn(true);
              setShowModal(false);
            }}
            onSwitchToSignup={() => {
              setShowSignup(true);
              setShowModal(false);
            }}
          />
        )}
        {showSignup && (
          <Signup
            onClose={() => setShowSignup(false)}
            onOpenLogin={() => {
              setShowSignup(false);
              setShowModal(true);
            }}
          />
        )}
      </AnimatePresence>
    </header>
  ):(
    <header className="sticky top-0 z-50 h-20 w-full mb-1 bg-orange-600 rounded-b-full px-20 flex items-center justify-between">
      <div className="flex items-center justify-between w-full relative">
        {/* Logo */}
        <motion.div
          initial={{ x: 0 }}
          animate={isAuthenticated ? { x: "41vw" } : { x: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="flex items-center absolute left-0"
        >
          <NavLink to="/">
            <div className="flex">
              <h1 className="text-red-700 text-4xl font-bold ">C</h1>
              <h2 className="text-white text-2xl mt-2 font-bold">Delivery</h2>
            </div>
          </NavLink>
        </motion.div>

        {/* Navigation Items */}
        {!isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className=" flex items-center justify-center w-full gap-10"
          >
            {navItems.map((item, idx) => (
              <NavLink
                key={idx}
                to={item.path}
                className={({ isActive }) =>
                  `font-semibold transition ${
                    isActive ? "text-yellow-300" : "text-white"
                  } hover:text-yellow-200`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </motion.div>
        )}

        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex items-center justify-center w-full gap-16"
          >
            {/* Left side (2 items) */}
            <div className="flex gap-6">
              {navItems.slice(0, 2).map((item, idx) => (
                <NavLink
                  key={idx}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-semibold transition ${
                      isActive ? "text-yellow-300" : "text-white"
                    } hover:text-yellow-200`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* Spacer for centered logo */}
            <div className="w-40"></div>

            {/* Right side (2 items) */}
            <div className="flex gap-6">
              {navItems.slice(2, 4).map((item, idx) => (
                <NavLink
                  key={idx}
                  to={item.path}
                  className={({ isActive }) =>
                    `font-semibold transition ${
                      isActive ? "text-yellow-300" : "text-white"
                    } hover:text-yellow-200`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}

        {/* Login Button (only when logged out) */}
        <motion.div
          initial={{ x: 0, opacity: 1 }}
          animate={
            isLoggedIn ? { x: "50vw", opacity: 0 } : { x: 0, opacity: 1 }
          }
          transition={{ duration: 1, ease: "easeInOut" }}
          className="ml-auto"
        >
          {!isAuthenticated && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-white text-orange-600 px-4 py-2 rounded-lg font-bold hover:bg-orange-100 transition flex items-center gap-2"
            >
              <User size={18} /> Login
            </button>
          )}
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {showModal && (
            <Login
              onClose={() => setShowModal(false)}
              onLogin={() => {
                setIsLoggedIn(true);
                setShowModal(false);
              }}
              onSwitchToSignup={() => {
                setShowSignup(true);
                setShowModal(false);
              }}
            />
          )}
          {showSignup && (
            <Signup
              onClose={() => setShowSignup(false)}
              onOpenLogin={() => {
                setShowSignup(false);
                setShowModal(true); // open login after signup success
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </header>
  )}
</>
  );
};

export default Header;
