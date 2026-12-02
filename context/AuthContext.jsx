"use client";

// Simple DEMO login system. Users are saved in the browser (localStorage).
// Fine for learning, NOT secure for a real shop.

import { createContext, useContext, useEffect, useState } from "react";

/** @type {import("react").Context<any>} */
const AuthContext = createContext(null);

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem("bazar_users") || "[]");
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load the logged-in user when the site opens
  useEffect(() => {
    const saved = localStorage.getItem("bazar_current_user");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setUser(JSON.parse(saved));
  }, []);

  function register({ name, email, password, role }) {
    const users = readUsers();
    if (users.some((u) => u.email === email)) {
      return { ok: false, message: "This email is already registered." };
    }
    users.push({ name, email, password, role });
    localStorage.setItem("bazar_users", JSON.stringify(users));
    return { ok: true };
  }

  function login({ email, password, role }) {
    const found = readUsers().find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    if (!found) return { ok: false, message: "Wrong email, password or role." };
    const current = { name: found.name, email: found.email, role: found.role };
    localStorage.setItem("bazar_current_user", JSON.stringify(current));
    setUser(current);
    return { ok: true };
  }

  function logout() {
    localStorage.removeItem("bazar_current_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/** @returns {any} */
export function useAuth() {
  return useContext(AuthContext);
}