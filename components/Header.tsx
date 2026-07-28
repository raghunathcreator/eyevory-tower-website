"use client";

import { useState } from "react";
import Logo from "./Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <nav className="nav">
        <Logo />
        <div
          className="nav-links"
          style={
            menuOpen
              ? {
                  display: "flex",
                  position: "absolute",
                  top: "76px",
                  left: 0,
                  right: 0,
                  flexDirection: "column",
                  background: "#0b0d14",
                  padding: "24px 24px",
                  gap: "20px",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }
              : undefined
          }
        >
          <a href="#services">Services</a>
          <a href="#featured-work">Featured Work</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-right">
          <a href="mailto:director@eyevorytower.com" className="btn btn-ghost">
            Book a Call
          </a>
          <button
            className="burger"
            aria-label="Menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
