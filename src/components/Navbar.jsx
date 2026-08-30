// src/components/Navbar.jsx
import { useState, useEffect } from "react";

export default function Navbar({ activeSection, currentView, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Home", type: "section" },
    { id: "what-i-do", label: "What I Do", type: "section" },
    { id: "about", label: "About", type: "section" },
    { id: "projects", label: "Projects", type: "section" },
    { id: "skills", label: "Skills", type: "section" },
    { id: "process", label: "Process", type: "section" },
    { id: "experience", label: "Experience", type: "section" },
    { id: "resume", label: "Resume", type: "page" },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (link.type === "page" && link.id === "resume") {
      onNavigate("resume");
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.location.hash = "resume";
      return;
    }

    // Section navigation
    onNavigate("portfolio", link.id);
  };

  const isLinkActive = (link) => {
    if (link.id === "resume") {
      return currentView === "resume";
    }
    return currentView === "portfolio" && activeSection === link.id;
  };

  return (
    <header className={`site-navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-container">
        {/* Brand Monogram */}
        <a
          href="#hero"
          className="nav-brand"
          onClick={(e) => handleNavClick(e, { id: "hero", type: "section" })}
        >
          <div className="brand-icon">&lt;/&gt;</div>
          <div className="brand-text">
            <span className="brand-name">PHUTANES</span>
            <span className="brand-title">DEVELOPER</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="nav-menu">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${isLinkActive(link) ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Final CTA Button */}
        <div className="nav-actions">
          <a
            href="#contact"
            className="btn-nav-cta"
            onClick={(e) => handleNavClick(e, { id: "contact", type: "section" })}
          >
            <i className="bi bi-chat-dots-fill"></i>
            <span>Contact Me</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <i className={`bi ${mobileMenuOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${isLinkActive(link) ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-nav-cta"
            style={{ width: "fit-content", marginTop: "8px" }}
            onClick={(e) => handleNavClick(e, { id: "contact", type: "section" })}
          >
            <i className="bi bi-chat-dots-fill"></i>
            <span>Contact Me</span>
          </a>
        </div>
      )}
    </header>
  );
}
