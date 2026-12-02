"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Customer" });
  const [error, setError] = useState("");

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const result = register(form);
    if (result.ok) router.push("/login");
    else setError(result.message);
  }

  return (
    <div className="auth-page">
      <form className="auth-card wide" onSubmit={handleSubmit}>
        <h1>Create Account</h1>

        <label>Full Name</label>
        <input name="name" required value={form.name} onChange={update} />

        <label>Email</label>
        <input name="email" type="email" required value={form.email} onChange={update} />

        <label>Password</label>
        <input name="password" type="password" required value={form.password} onChange={update} />

        <label>Register as</label>
        <select name="role" value={form.role} onChange={update}>
          <option>Customer</option>
          <option>Seller</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn-auth">Register</button>

        <p className="switch">
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}