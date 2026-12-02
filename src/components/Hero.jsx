// src/components/Hero.jsx
import { PERSONAL_INFO, RESUME_DATA } from "../data/portfolioData";
import { getAssetUrl } from "../utils/assets";
import DeveloperVisual from "./DeveloperVisual";

export default function Hero() {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Hero Content */}
          <div className="hero-content reveal-on-scroll is-visible">
            {/* Name & Role */}
            <h1 className="hero-name-heading">{PERSONAL_INFO.name.toUpperCase()}</h1>
            <h2 className="hero-role-heading">SOFTWARE DEVELOPER</h2>

            {/* Summary Description */}
            <p className="hero-summary-paragraph">
              {RESUME_DATA.header.summary}
            </p>

            {/* Action Buttons */}
            <div className="hero-actions">
              <a
                href="#projects"
                className="btn-primary-hero"
                onClick={(e) => scrollToSection(e, "projects")}
              >
                <span>View Projects</span>
                <i className="bi bi-arrow-right"></i>
              </a>

              <a
                href={getAssetUrl(PERSONAL_INFO.contact.resumePdf)}
                download="Phutanes Trisiri-Resume.pdf"
                className="btn-secondary-hero"
              >
                <i className="bi bi-download"></i>
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="btn-text-contact"
                onClick={(e) => scrollToSection(e, "contact")}
              >
                <span>Contact Me</span>
                <i className="bi bi-chevron-right"></i>
              </a>
            </div>

            {/* Quick Contact Chips Row (Pills) */}
            <div className="hero-contact-bar">
              <a href={`tel:${PERSONAL_INFO.contact.phone.replace(/[^0-9]/g, "")}`} className="hero-contact-chip">
                <i className="bi bi-telephone-fill"></i>
                <span>{PERSONAL_INFO.contact.phone}</span>
              </a>
              <a href={`mailto:${PERSONAL_INFO.contact.email}`} className="hero-contact-chip">
                <i className="bi bi-envelope-fill"></i>
                <span>{PERSONAL_INFO.contact.email}</span>
              </a>
              <a href={PERSONAL_INFO.contact.github} target="_blank" rel="noopener noreferrer" className="hero-contact-chip">
                <i className="bi bi-github"></i>
                <span>{PERSONAL_INFO.contact.github.replace("https://", "")}</span>
              </a>
              <a href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hero-contact-chip">
                <i className="bi bi-linkedin"></i>
                <span>LinkedIn Profile</span>
              </a>
              <span className="hero-contact-chip hero-location-chip">
                <i className="bi bi-geo-alt-fill"></i>
                <span>{PERSONAL_INFO.contact.location}</span>
              </span>
            </div>
          </div>

          {/* Right Column (45%): Developer Visual */}
          <div className="hero-visual-column reveal-on-scroll is-visible">
            <DeveloperVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
