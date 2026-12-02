"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navClass = (href) => (pathname === href ? "nav-link active" : "nav-link");

  return (
    <header className="header">
      <Link href="/" className="logo">BAZAR</Link>

      <nav className="nav">
        <Link href="/" className={navClass("/")}>Home</Link>
        <Link href="/products" className={navClass("/products")}>Product</Link>
        {user ? (
          <button className="btn-pill" onClick={logout}>Logout</button>
        ) : (
          <Link href="/login" className="btn-pill">Login</Link>
        )}
      </nav>

      <div className="user-badge">
        <span className="user-icon">👤</span>
        <em>{user ? user.name : "Guest"}</em>
      </div>
    </header>
  );
}