// src/components/AboutMe.jsx
import { PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl, handleImageError } from "../utils/assets";

export default function AboutMe() {
  return (
    <section id="about" className="about-me-section">
      <div className="container">
        <div className="about-card-box reveal-on-scroll is-visible">
          <div className="about-grid">
            {/* 1. About Me Content (Appears FIRST before Profile) */}
            <div className="about-content">
              <span className="section-label light">
                <i className="bi bi-person-lines-fill"></i> ABOUT ME & EDUCATION
              </span>
              <h2 className="section-title light">
                Developer with Strong Computer Science Foundations
              </h2>

              <div className="about-paragraphs">
                <p className="about-story">
                  I recently graduated with a degree in Computer Science from the{" "}
                  <strong>University of the Thai Chamber of Commerce (UTCC)</strong>, with{" "}
                  <strong>Second-Class Honors (GPAX 3.52)</strong>. During my studies, I had the opportunity to work on real-world projects, gaining experience in web development, both frontend and backend, as well as working with databases and APIs.
                </p>

                <p className="about-story">
                  I enjoy <strong>finding ways to solve real problems through technology</strong>. I like understanding the challenges people face in their daily work and building systems that make their tasks easier. My goal is to create practical solutions that simplify workflows, reduce repetitive work, and help people work more efficiently.
                </p>
              </div>

              {/* Integrated Education Card */}
              <div className="about-education-card">
                <div className="about-edu-icon-circle">
                  <i className="bi bi-mortarboard-fill"></i>
                </div>
                <div className="about-edu-body">
                  <div className="about-edu-top-row">
                    <span className="about-edu-tag">UNIVERSITY EDUCATION</span>
                    <span className="about-edu-gpax">
                      <i className="bi bi-award-fill"></i> GPAX {PERSONAL_INFO.education.gpax}
                    </span>
                  </div>
                  <h4 className="about-edu-degree">{PERSONAL_INFO.education.degree}</h4>
                  <div className="about-edu-uni">
                    <i className="bi bi-building"></i>
                    <span>{PERSONAL_INFO.education.university}</span>
                  </div>
                  <div className="about-edu-meta">
                    <span>
                      <i className="bi bi-mortarboard"></i> {PERSONAL_INFO.education.faculty}
                    </span>
                    <span>•</span>
                    <span>
                      <i className="bi bi-calendar3"></i> {PERSONAL_INFO.education.period}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Profile Photo Frame & Social Icons (Appears AFTER About Me) */}
            <div className="about-visual">
              <div className="about-profile-composition">
                <div className="profile-arch-backdrop">
                  <div className="profile-arch-dots"></div>
                </div>

                {/* Main Photo Card */}
                <div className="about-profile-card">
                  <div className="about-profile-img-box">
                    <img
                      src={getAssetUrl(PERSONAL_INFO.contact.profileImg)}
                      alt={PERSONAL_INFO.name}
                      onError={(e) => handleImageError(e, PERSONAL_INFO.contact.altProfileImg)}
                    />
                  </div>
                </div>
              </div>

              {/* Social Connect Icons */}
              <div className="about-socials">
                <a
                  href={PERSONAL_INFO.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <i className="bi bi-github"></i>
                </a>

                <a
                  href={PERSONAL_INFO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <i className="bi bi-linkedin"></i>
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.contact.email}`}
                  className="social-btn"
                  aria-label="Email Me"
                  title="Send Email"
                >
                  <i className="bi bi-envelope-fill"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
