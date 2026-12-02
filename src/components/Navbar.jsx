// src/components/Navbar.jsx
import { useState, useEffect } from "react";

export default function Navbar({ activeSection, currentView, onNavigate, onOpenResume }) {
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

  // Navigation Order: Home | About | Projects | Experience | Skills | Contact
  const navLinks = [
    { id: "hero", label: "Home", type: "section" },
    { id: "about", label: "About", type: "section" },
    { id: "projects", label: "Projects", type: "section" },
    { id: "experience", label: "Experience", type: "section" },
    { id: "skills", label: "Skills", type: "section" },
    { id: "contact", label: "Contact", type: "section" },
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

        {/* Distinct Resume & CTA Action Buttons */}
        <div className="nav-actions">
          {/* Resume button that directly opens the Resume Modal */}
          <button
            type="button"
            className="nav-link-resume"
            onClick={onOpenResume}
            title="เปิดดูเรซูเม่ (Modal)"
          >
            <span>Resume</span>
            <span className="nav-resume-arrow">→</span>
          </button>

          <a
            href="#contact"
            className="btn-nav-cta"
            onClick={(e) => handleNavClick(e, { id: "contact", type: "section" })}
          >
            <i className="bi bi-chat-dots-fill"></i>
            <span>Contact</span>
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

          <button
            type="button"
            className="nav-link-resume mobile-drawer-resume"
            onClick={() => {
              setMobileMenuOpen(false);
              if (onOpenResume) onOpenResume();
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <i className="bi bi-file-earmark-pdf-fill" style={{ color: "#2563eb" }}></i>
              <span>Resume</span>
            </span>
            <span className="nav-resume-arrow">→</span>
          </button>

          <a
            href="#contact"
            className="btn-nav-cta"
            style={{ width: "fit-content", marginTop: "4px" }}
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
