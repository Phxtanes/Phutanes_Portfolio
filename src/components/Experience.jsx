// src/components/Experience.jsx
import { EXPERIENCE_DATA } from "../data/portfolioData";
import { resolveTechIcon } from "../utils/techIcons";

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto" }} className="reveal-on-scroll">
          <span className="section-label">
            <i className="bi bi-clock-history"></i> CAREER & BACKGROUND
          </span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            ประวัติการทำงานและประสบการณ์จริงในการพัฒนาระบบระดับ Production จากการฝึกงานใน Software House และพื้นฐานทางวิทยาการคอมพิวเตอร์ที่เข้มข้น
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline-wrapper">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <div className="timeline-item reveal-on-scroll" key={idx}>
              <div className="timeline-marker" />

              <div className={`experience-card ${idx === 0 ? "highlighted" : ""}`}>
                <div className="experience-card-header">
                  <div>
                    <h3 className="exp-role-title">{exp.role}</h3>
                    <div className="exp-company-period">
                      <span className="exp-company">{exp.company}</span>
                      <span>•</span>
                      <span>{exp.year} ({exp.period})</span>
                    </div>
                  </div>
                  <span className="exp-badge">{exp.badge}</span>
                </div>

                <p className="exp-summary">{exp.summaryTh || exp.summary}</p>

                <h4 className="exp-responsibilities-title">หน้าที่และความรับผิดชอบหลัก (Key Responsibilities):</h4>
                <ul className="exp-responsibilities-list">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx}>
                      <i className="bi bi-check2-circle"></i>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: "16px" }}>
                  <div className="exp-tech-tags">
                    {exp.technologies.map((tech) => {
                      const iconInfo = resolveTechIcon(tech);
                      return (
                        <span className="exp-tech-tag" key={tech}>
                          {iconInfo.type === "image" ? (
                            <img
                              src={iconInfo.src}
                              alt={tech}
                              className="exp-tech-icon-img"
                              onError={(e) => {
                                e.target.style.display = "none";
                              }}
                            />
                          ) : (
                            <i className={`bi ${iconInfo.iconClass} exp-tech-icon-bi`}></i>
                          )}
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

