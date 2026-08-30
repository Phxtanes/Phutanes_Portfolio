// src/components/Footer.jsx

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e, targetView, targetSection) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(targetView, targetSection);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Left Monogram */}
        <a
          href="#hero"
          className="nav-brand"
          onClick={(e) => handleLinkClick(e, "portfolio", "hero")}
        >
          <div className="brand-icon" style={{ width: "36px", height: "36px", fontSize: "0.95rem" }}>
            &lt;/&gt;
          </div>
          <div className="brand-text">
            <span className="brand-name" style={{ fontSize: "0.95rem" }}>PHUTANES</span>
            <span className="brand-title" style={{ fontSize: "0.65rem" }}>DEVELOPER</span>
          </div>
        </a>

        {/* Center Copyright */}
        <div className="footer-copyright">
          © {new Date().getFullYear()} Phutanes Trisiri. phutanes.tri@gmail.com.
        </div>

        {/* Right Nav Links & Back to Top */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <nav className="footer-nav">
            <a
              href="#hero"
              className="footer-link"
              onClick={(e) => handleLinkClick(e, "portfolio", "hero")}
            >
              Home
            </a>
            <a
              href="#about"
              className="footer-link"
              onClick={(e) => handleLinkClick(e, "portfolio", "about")}
            >
              About
            </a>
            <a
              href="#projects"
              className="footer-link"
              onClick={(e) => handleLinkClick(e, "portfolio", "projects")}
            >
              Projects
            </a>
            <a
              href="#resume"
              className="footer-link"
              onClick={(e) => handleLinkClick(e, "resume")}
            >
              Resume
            </a>
            <a
              href="#contact"
              className="footer-link"
              onClick={(e) => handleLinkClick(e, "portfolio", "contact")}
            >
              Contact
            </a>
          </nav>

          <button className="btn-back-to-top" onClick={scrollToTop} aria-label="Scroll back to top">
            <i className="bi bi-arrow-up"></i>
          </button>
        </div>
      </div>
    </footer>
  );
}
