"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "", role: "Customer" });
  const [error, setError] = useState("");

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = login(form);
    if (result.ok) router.push("/products");
    else setError(result.message);
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>

        <input name="email" type="email" placeholder="Email" required
          value={form.email} onChange={update} />
        <input name="password" type="password" placeholder="Password" required
          value={form.password} onChange={update} />
        <select name="role" value={form.role} onChange={update}>
          <option>Customer</option>
          <option>Seller</option>
          <option>Admin</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn-auth">Login</button>

        <p className="switch">
          Dont have an account? <Link href="/register">Register / Sign Up</Link>
        </p>
      </form>
    </div>
  );
}