"use client";

import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">EcoNova</h1>

        <ul className="nav-links">
          <li><Link href="#about">About</Link></li>
          <li><Link href="#projects">Projects</Link></li>
          <li><Link href="#features">Features</Link></li>
          <li><Link href="#volunteer">Volunteer</Link></li>
          <li><Link href="#contact">Contact</Link></li>
        </ul>

        <div className="login-button">
          <Link href="/login">Login</Link>
        </div>
      </div>
    </nav>
  );
}
