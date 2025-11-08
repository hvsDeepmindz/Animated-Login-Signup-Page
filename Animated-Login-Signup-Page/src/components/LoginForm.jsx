/* eslint-disable no-unused-vars */
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  handleLogin,
  handleInputChange,
} from "../services/toolkit/authKit/authHandlers";

export default function LoginForm() {
  const dispatch = useDispatch();
  const { email, password, loading, error } = useSelector((s) => s.authApp);
  const submit = (e) => {
    e.preventDefault();
    handleLogin(dispatch, email, password);
  };
  return (
    <form onSubmit={submit} className="bg-white/5 p-6 rounded-2xl shadow-md">
      <h2 className="text-white text-2xl font-bold mb-4">Sign In</h2>
      <div className="space-y-4">
        <input
          value={email}
          onChange={(e) => handleInputChange(dispatch, "email", e.target.value)}
          placeholder="Email"
          className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/60 focus:outline-none"
        />
        <input
          value={password}
          onChange={(e) =>
            handleInputChange(dispatch, "password", e.target.value)
          }
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/60 focus:outline-none"
        />
        {error && <div className="text-rose-400 text-sm">{error}</div>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold"
        >
          {loading ? "Signing..." : "Sign In"}
        </button>
      </div>
    </form>
  );
}
