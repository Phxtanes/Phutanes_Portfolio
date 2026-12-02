// src/components/ResumePage.jsx
import { RESUME_DATA, PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl } from "../utils/assets";

export default function ResumePage({ onNavigateToSection }) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = getAssetUrl(PERSONAL_INFO.contact.resumePdf);
    link.download = "Phutanes Trisiri-Resume.pdf";
    link.click();
  };

  return (
    <div className="resume-page-wrapper">
      <div className="container">
        {/* ==============================================================
            01. RESUME HERO / HEADER (Editorial Profile Header)
            ============================================================== */}
        <header className="resume-hero-header reveal-on-scroll is-visible">
          <div className="resume-hero-top">
            <div>
              <span className="resume-hero-badge">
                <i className="bi bi-file-earmark-person-fill"></i> CURRICULUM VITAE
              </span>
              <h1 className="resume-hero-name">{RESUME_DATA.header.name}</h1>
              <h2 className="resume-hero-role">{RESUME_DATA.header.role}</h2>
            </div>

            <button className="btn-resume-download" onClick={handleDownload}>
              <i className="bi bi-download"></i>
              <span>Download Resume PDF</span>
            </button>
          </div>

          <p className="resume-hero-summary">{RESUME_DATA.header.summary}</p>

          <div className="resume-meta-contact-bar">
            {RESUME_DATA.header.contacts.map((c, idx) => (
              <a
                key={idx}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                className="resume-meta-chip"
              >
                <i className={`bi ${c.icon}`}></i>
                <span>{c.value}</span>
              </a>
            ))}
          </div>
        </header>

        {/* ==============================================================
            02. WORK EXPERIENCE
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">01</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">WORK EXPERIENCE</h3>
              <p className="resume-section-subtitle">ประสบการณ์การทำงานจริงและการพัฒนาระบบระดับ Production</p>
            </div>
          </div>

          <div className="resume-experience-list">
            {RESUME_DATA.workExperiences.map((exp, idx) => (
              <div className="resume-experience-card" key={idx}>
                <div className="exp-card-top">
                  <div>
                    <h4 className="exp-card-role">{exp.role}</h4>
                    {exp.subInfo && <p className="exp-card-subinfo">{exp.subInfo}</p>}
                  </div>
                  <span className="exp-period-pill">{exp.period}</span>
                </div>

                <ul className="resume-bullets-list">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <i className="bi bi-arrow-right-short"></i>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ==============================================================
            03. EDUCATION
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">02</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">EDUCATION</h3>
              <p className="resume-section-subtitle">วุฒิการศึกษาและพื้นฐานทางวิชาการ</p>
            </div>
          </div>

          <div className="resume-education-card">
            <div className="edu-card-left">
              <div className="edu-icon-badge">
                <i className="bi bi-mortarboard-fill"></i>
              </div>
              <div>
                <h4 className="edu-degree">
                  {RESUME_DATA.education.degree}
                </h4>
                <div className="edu-uni-name">{RESUME_DATA.education.university}</div>
                <div className="edu-sub-meta">
                  <span>{RESUME_DATA.education.faculty}</span>
                  <span className="exp-dot">•</span>
                  <span>{RESUME_DATA.education.period}</span>
                </div>
              </div>
            </div>

            <div className="edu-gpax-badge">
              <span className="gpax-label">GPAX</span>
              <span className="gpax-value">{RESUME_DATA.education.gpax}</span>
            </div>
          </div>
        </section>

        {/* ==============================================================
            04. ADDITIONAL INFORMATION
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">03</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">ADDITIONAL INFORMATION</h3>
              <p className="resume-section-subtitle">ทักษะความเชี่ยวชาญทางเทคนิค ภาษา และกิจกรรม</p>
            </div>
          </div>

          <div className="resume-additional-grid">
            <div className="additional-info-card">
              <div className="additional-card-header">
                <i className="bi bi-code-square"></i>
                <h4>Technical Skills</h4>
              </div>
              <p className="additional-card-text">
                {RESUME_DATA.additionalInformation.technicalSkills}
              </p>
            </div>

            <div className="additional-info-card">
              <div className="additional-card-header">
                <i className="bi bi-translate"></i>
                <h4>Languages</h4>
              </div>
              <p className="additional-card-text">
                {RESUME_DATA.additionalInformation.languages}
              </p>
            </div>

            <div className="additional-info-card full-width">
              <div className="additional-card-header">
                <i className="bi bi-award"></i>
                <h4>Activities & Contributions</h4>
              </div>
              <p className="additional-card-text">
                {RESUME_DATA.additionalInformation.activities}
              </p>
            </div>
          </div>
        </section>

        {/* ==============================================================
            05. CALL TO ACTION / NAVIGATION
            ============================================================== */}
        <section className="resume-cta-section">
          <div className="resume-cta-card">
            <h2 className="resume-cta-heading">LET'S BUILD SOMETHING USEFUL.</h2>
            <p className="resume-cta-sub">
              พร้อมสำหรับการร่วมงานในตำแหน่ง Software Engineer / Full-Stack Developer เพื่อสร้างสรรค์ระบบงานที่มีคุณภาพ
            </p>

            <div className="resume-cta-actions">
              <button className="btn-primary-hero" onClick={handleDownload}>
                <i className="bi bi-download"></i>
                <span>Download Resume PDF</span>
              </button>

              <button
                className="btn-secondary-hero"
                onClick={() => onNavigateToSection("projects")}
              >
                <span>View All 4 Projects →</span>
              </button>

              <button
                className="btn-ghost-hero"
                onClick={() => onNavigateToSection("contact")}
              >
                <i className="bi bi-envelope"></i>
                <span>Contact Me</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
