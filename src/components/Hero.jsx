// src/components/Hero.jsx
import { PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl } from "../utils/assets";
import DeveloperVisual from "./DeveloperVisual";

export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById("projects");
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
            <div className="hero-badge-tag">
              <span className="badge-terminal-icon">
                <i className="bi bi-terminal"></i>
              </span>
              <span className="badge-tag-text">HELLO, I'M PHUTANES</span>
            </div>

            <h1 className="hero-headline">
              I Build <span className="hero-br-desktop"><br /></span>
              <span className="hero-highlight-gradient">Digital Products</span> <span className="hero-br-desktop"><br /></span>
              that Solve Real <span className="hero-br-desktop"><br /></span>
              Problems.
            </h1>

            <p className="hero-description">
              {PERSONAL_INFO.subTagline}
            </p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="btn-primary-hero"
                onClick={scrollToProjects}
              >
                <span>View My Work</span>
                <i className="bi bi-arrow-right"></i>
              </a>

              <a
                href={getAssetUrl(PERSONAL_INFO.contact.resumePdf)}
                download="Phutanes Trisiri - Resume.pdf"
                className="btn-secondary-hero"
              >
                <i className="bi bi-download"></i>
                <span>Download Resume</span>
              </a>
            </div>

            {/* Statistics Row (Matching exact mockup layout) */}
            <div className="hero-stats">
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div className="stat-item" key={idx}>
                  <div className="stat-icon-circle">
                    <i className={`bi ${stat.icon}`}></i>
                  </div>
                  <span className="stat-value">{stat.value}</span>
                  <div className="stat-label">
                    <span>{stat.labelLine1 || stat.label.split(" ")[0]}</span>
                    <span>{stat.labelLine2 || stat.label.split(" ").slice(1).join(" ")}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Laptop Visual with Podium and Floating Cards */}
          <div className="hero-visual-column reveal-on-scroll is-visible">
            <DeveloperVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
