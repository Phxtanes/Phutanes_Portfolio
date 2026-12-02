// src/components/Footer.jsx

export default function Footer({ currentView, onNavigate, onOpenResume }) {
  const scrollToTop = (e) => {
    if (e) e.preventDefault();
    const isResume = currentView === "resume" || window.location.hash === "#resume" || window.location.hash === "#resume1";
    if (isResume && onNavigate) {
      onNavigate("portfolio", "hero");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLinkClick = (e, targetView, targetSection) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetView, targetSection);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Top Row: Brand & Navigation + Back to Top */}
        <div className="footer-top-row">
          {/* Brand */}
          <a
            href="#hero"
            className="footer-brand"
            onClick={(e) => handleLinkClick(e, "portfolio", "hero")}
            aria-label="Back to top"
          >
            <div className="footer-brand-icon">
              &lt;/&gt;
            </div>
            <div className="footer-brand-text">
              <span className="footer-brand-name">PHUTANES</span>
              <span className="footer-brand-title">Software Developer</span>
            </div>
          </a>

          {/* Navigation Links and Back to Top Button */}
          <div className="footer-actions">
            <nav className="footer-nav" aria-label="Footer Navigation">
              <a
                href="#projects"
                className="footer-link"
                onClick={(e) => handleLinkClick(e, "portfolio", "projects")}
              >
                Projects
              </a>
              <a
                href="#about"
                className="footer-link"
                onClick={(e) => handleLinkClick(e, "portfolio", "about")}
              >
                About
              </a>
              <button
                type="button"
                className="footer-link footer-link-btn"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenResume) onOpenResume();
                }}
                title="เปิดดูเรซูเม่ (Modal)"
              >
                Resume
              </button>
            </nav>

            <button
              type="button"
              className="footer-back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
            >
              <i className="bi bi-arrow-up"></i>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Row: Copyright & Location */}
        <div className="footer-bottom-row">
          <span className="footer-copyright">
            © {new Date().getFullYear()} Phutanes Trisiri. All rights reserved.
          </span>
          <span className="footer-location">
            Bangkok, Thailand
          </span>
        </div>
      </div>
    </footer>
  );
}
