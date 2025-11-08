import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// Framer Motion animation variants
const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const UserAuth = () => {
  const [signup, setSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    fullName: "",
    email: "",
    password: "",
    mobileNumber: "",
  });

  const toggleAuth = () => {
    setSignup((prev) => !prev);
    setError("");
  };

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await login(loginData.email, loginData.password);
    
    if (result.success) {
      navigate("/jobs");
    } else {
      setError(result.error || "Login failed");
    }
    setLoading(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await register(registerData);
    
    if (result.success) {
      navigate("/jobs");
    } else {
      setError(result.error || "Registration failed");
    }
    setLoading(false);
  };

  // Common input styles for both forms
  const commonInputClasses =
    "w-full p-3 border border-white/20 rounded-lg bg-black bg-opacity-10 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white";

  return (
    <div className="min-h-screen flex bg-black text-white">
      {/* Form Container */}
      <div className="w-full flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          {signup ? (
            // Sign Up Form
            <motion.form
              key="signup"
              variants={formVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onSubmit={handleRegister}
              className="w-full max-w-md space-y-6 bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl"
            >
              <h2 className="text-2xl font-bold text-center">Create Account</h2>
              <p className="text-sm text-center text-white/70">
                Join us to search & apply to jobs on India&apos;s No.1 Job Site
              </p>

              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Input Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={registerData.fullName}
                    onChange={handleRegisterChange}
                    placeholder="What is your name?"
                    className={commonInputClasses}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">Email ID</label>
                  <input
                    type="email"
                    name="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    placeholder="Tell us your email"
                    className={commonInputClasses}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    placeholder="Minimum 6 characters"
                    className={commonInputClasses}
                    required
                    minLength={6}
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={registerData.mobileNumber}
                    onChange={handleRegisterChange}
                    placeholder="+91 XXXXX XXXXX"
                    className={commonInputClasses}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Registering..." : "Register"}
              </button>

              {/* Toggle to Sign In */}
              <p className="text-center text-sm">
                Already have an account?{" "}
                <button
                  type="button"
                  className="font-bold underline"
                  onClick={toggleAuth}
                >
                  Sign In
                </button>
              </p>
            </motion.form>
          ) : (
            // Sign In Form
            <motion.form
              key="signin"
              variants={formVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onSubmit={handleLogin}
              className="w-full max-w-md space-y-6 bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl"
            >
              <h2 className="text-2xl font-bold text-center">Sign In</h2>

              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Input Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Email ID</label>
                  <input
                    type="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    placeholder="Email ID"
                    className={commonInputClasses}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    placeholder="Password"
                    className={commonInputClasses}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>

              {/* Toggle to Sign Up */}
              <p className="text-center text-sm">
                Don't have an account?{" "}
                <button
                  type="button"
                  className="font-bold underline"
                  onClick={toggleAuth}
                >
                  Sign Up
                </button>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default UserAuth;