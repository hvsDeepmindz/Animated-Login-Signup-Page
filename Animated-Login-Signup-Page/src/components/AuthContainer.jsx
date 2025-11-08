/* eslint-disable no-unused-vars */
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import { handleModeChange } from "../services/toolkit/authKit/authHandlers";

export default function AuthContainer() {
  const { mode } = useSelector((s) => s.authApp);
  const dispatch = useDispatch();
  return (
    <div className="w-full max-w-4xl bg-white/5 backdrop-blur rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
      <div className="relative hidden md:flex items-center justify-center p-10 bg-linear-to-br from-indigo-600 to-indigo-800">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center text-white max-w-xs"
        >
          <h2 className="text-3xl font-bold mb-3">Welcome Back</h2>
          <p className="mb-6">
            Sign in to access your account and continue where you left off.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => handleModeChange(dispatch, "login")}
              className={`px-5 py-2 rounded-full border ${
                mode === "login"
                  ? "bg-white text-indigo-700"
                  : "text-white/90 bg-white/10"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => handleModeChange(dispatch, "signup")}
              className={`px-5 py-2 rounded-full border ${
                mode === "signup"
                  ? "bg-white text-indigo-700"
                  : "text-white/90 bg-white/10"
              }`}
            >
              Sign Up
            </button>
          </div>
        </motion.div>
      </div>
      <div className="p-8 md:p-12 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-6 md:hidden">
            <h3 className="text-white text-xl font-semibold">
              {mode === "login" ? "Sign In" : "Create Account"}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => handleModeChange(dispatch, "login")}
                className={`px-3 py-1 rounded ${
                  mode === "login"
                    ? "bg-white text-indigo-700"
                    : "bg-white/10 text-white"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => handleModeChange(dispatch, "signup")}
                className={`px-3 py-1 rounded ${
                  mode === "signup"
                    ? "bg-white text-indigo-700"
                    : "bg-white/10 text-white"
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {mode === "login" ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
              >
                <LoginForm />
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
              >
                <SignupForm />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
