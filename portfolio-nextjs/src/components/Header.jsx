"use client";
import { useState, useEffect } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 100);
      setMenuOpen(false);

      const sections = document.querySelectorAll("section[id]");
      sections.forEach((sec) => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 160;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (top >= offset && top < offset + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "techstack", label: "Skills" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className={`header${sticky ? " sticky" : ""}`}>
      <a href="#home" className="logo">
        Hay<span>~Honourise</span>
      </a>

      {/* Available badge */}
      <div className="available-badge">
        <span className="pulse-dot" />
        Available for work
      </div>

      <i
        id="menu-icon"
        className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`}
        onClick={() => setMenuOpen((p) => !p)}
      />

      <nav className={`navbar${menuOpen ? " active" : ""}`}>
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeSection === id ? "active" : ""}
            onClick={() => setMenuOpen(false)}
            title={label}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
