// src/components/Experience.jsx
import { RESUME_DATA } from "../data/portfolioData";

export default function Experience() {
  const experiences = RESUME_DATA.workExperiences;

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        {/* Section Header */}
        <div className="experience-header-row reveal-on-scroll is-visible">
          <span className="section-label">
            <i className="bi bi-briefcase"></i> EXPERIENCE
          </span>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            ประสบการณ์ทำงานด้านพัฒนาซอฟต์แวร์ ทั้งระบบภายในองค์กรและเว็บแอปพลิเคชันสำหรับภาครัฐและเอกชน
          </p>
        </div>

        {/* Experience Cards Stack (Matching Resume Page / Reference Design) */}
        <div className="experience-cards-stack">
          {experiences.map((exp, idx) => (
            <article
              className="experience-resume-card reveal-on-scroll is-visible"
              key={idx}
            >
              <div className="exp-resume-card-header">
                <div className="exp-resume-card-title-group">
                  <h3 className="exp-resume-role">{exp.role}</h3>
                  {exp.subInfo && (
                    <p className="exp-resume-subinfo">{exp.subInfo}</p>
                  )}
                </div>
                <span className="exp-resume-period-pill">{exp.period}</span>
              </div>

              {exp.bullets && exp.bullets.length > 0 && (
                <ul className="exp-resume-bullets-list">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <span className="exp-resume-arrow" aria-hidden="true">→</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
