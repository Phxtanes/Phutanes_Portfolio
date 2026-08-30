// src/components/CaseStudyModal.jsx
import { useEffect, useRef } from "react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { resolveTechIcon } from "../utils/techIcons";

export default function CaseStudyModal({ project, onClose, onNextProject, onPrevProject }) {
  const modalRef = useRef(null);

  const currentIndex = project
    ? PROJECTS_DATA.findIndex((p) => p.id === project.id)
    : -1;
  const projectNumber = currentIndex !== -1 ? currentIndex + 1 : null;
  const totalProjects = PROJECTS_DATA.length;

  const prevProject =
    currentIndex > 0 ? PROJECTS_DATA[currentIndex - 1] : PROJECTS_DATA[PROJECTS_DATA.length - 1];
  const nextProject =
    currentIndex < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[currentIndex + 1] : PROJECTS_DATA[0];

  // Reset scroll to top smoothly whenever project changes
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [project?.id]);

  // Keyboard navigation: Escape to close, ArrowLeft for Prev, ArrowRight for Next
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && onNextProject) {
        onNextProject();
      } else if (e.key === "ArrowLeft" && onPrevProject) {
        onPrevProject();
      }
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onNextProject, onPrevProject]);

  if (!project) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("case-study-backdrop")) {
      onClose();
    }
  };

  // Helper icons for workflow steps
  const getWorkflowStepIcon = (idx) => {
    switch (idx) {
      case 0:
        return "bi bi-person-fill";
      case 1:
        return "bi bi-kanban-fill";
      case 2:
        return "bi bi-file-earmark-text-fill";
      case 3:
        return "bi bi-bar-chart-line-fill";
      default:
        return "bi bi-gear-fill";
    }
  };

  // Helper styles and icons for key features
  const getFeatureStyle = (idx) => {
    const styles = [
      { bg: "feat-icon-blue", icon: "bi bi-kanban-fill" },
      { bg: "feat-icon-purple", icon: "bi bi-shield-lock-fill" },
      { bg: "feat-icon-cyan", icon: "bi bi-stars" },
      { bg: "feat-icon-green", icon: "bi bi-chat-dots-fill" },
    ];
    return styles[idx % styles.length];
  };

  // Helper for project status
  const getStatusInfo = (p) => {
    switch (p.statusType) {
      case "demo":
        return {
          avatarClass: "meta-avatar-amber",
          iconClass: "bi bi-journal-code",
          textClass: "text-amber",
          dotClass: "status-dot-amber",
          label: p.statusText || "สร้างขึ้น (ไม่ได้ใช้งานจริง / Demo)",
        };
      case "in-development":
        return {
          avatarClass: "meta-avatar-blue",
          iconClass: "bi bi-hammer",
          textClass: "text-blue",
          dotClass: "status-dot-blue",
          label: p.statusText || "สร้างขึ้น (อยู่ในช่วงพัฒนา)",
        };
      case "grade-a":
        return {
          avatarClass: "meta-avatar-green",
          iconClass: "bi bi-award-fill",
          textClass: "text-emerald",
          dotClass: "status-dot-green",
          label: p.statusText || "สร้างขึ้นจริง ส่งงานจริง (ผ่านและได้เกรด A)",
        };
      case "completed":
        return {
          avatarClass: "meta-avatar-green",
          iconClass: "bi bi-check-circle-fill",
          textClass: "text-success",
          dotClass: "status-dot-green",
          label: p.statusText || "สร้างขึ้นจริง (ผ่านการประเมิน Capstone)",
        };
      case "live":
      default:
        return {
          avatarClass: "meta-avatar-green",
          iconClass: "bi bi-flag-fill",
          textClass: "text-success",
          dotClass: "status-dot-green",
          label: p.statusText || "พัฒนาและใช้งานจริง (Production)",
        };
    }
  };

  const statusInfo = getStatusInfo(project);

  return (
    <div
      className="case-study-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div className="case-study-modal" ref={modalRef}>
        {/* Top Control Bar (Clean Light Navigation) */}
        <div className="modal-top-actions">
          <div className="modal-top-left-meta">
            {projectNumber && (
              <div className="modal-counter-badge">
                <span>PROJECT</span>
                <strong>{String(projectNumber).padStart(2, "0")}</strong>
                <span>/ {String(totalProjects).padStart(2, "0")}</span>
              </div>
            )}
            <span className="modal-category-chip">{project.category}</span>
          </div>

          <div className="modal-nav-group">
            {onPrevProject && (
              <button
                className="modal-nav-btn"
                onClick={onPrevProject}
                aria-label="โปรเจกต์ก่อนหน้า"
                title={`โปรเจกต์ก่อนหน้า: ${prevProject?.title} (← ลูกศรซ้าย)`}
              >
                <i className="bi bi-chevron-left"></i>
              </button>
            )}

            {onNextProject && (
              <button
                className="modal-nav-btn"
                onClick={onNextProject}
                aria-label="โปรเจกต์ถัดไป"
                title={`โปรเจกต์ถัดไป: ${nextProject?.title} (→ ลูกศรขวา)`}
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            )}

            {/* Styled Close Button */}
            <button
              className="modal-close-btn"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              title="ปิดหน้าต่าง (Esc)"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>

        {/* Animated Project Content Container */}
        <div key={project.id} className="case-study-animated-content">
          {/* Case Study Hero Section */}
          <div className="case-study-hero">
            {/* Top Badges Row */}
            <div className="case-study-hero-badge-row">
              {project.badge && (
                <span className="case-study-featured-pill">
                  <i className="bi bi-star-fill"></i> {project.badge}
                </span>
              )}
              {project.year && (
                <span className="case-study-year-pill">
                  <i className="bi bi-calendar3"></i> {project.year}
                </span>
              )}
            </div>

            {/* Main Project Title & Subtitle */}
            <h2 className="case-study-title">{project.title}</h2>
            {project.titleTh && (
              <p className="case-study-subtitle-th">{project.titleTh}</p>
            )}

            {/* 4-Column Quick Metadata Cards Matrix */}
            <div className="case-study-meta-grid">
              {/* Card 1: Role */}
              <div className="meta-card">
                <div className="meta-avatar meta-avatar-blue">
                  <i className="bi bi-person-fill"></i>
                </div>
                <div className="meta-text-col">
                  <span className="meta-card-label">บทบาท (ROLE)</span>
                  <span className="meta-card-value" title={project.role}>
                    {project.role}
                  </span>
                </div>
              </div>

              {/* Card 2: Type */}
              <div className="meta-card">
                <div className="meta-avatar meta-avatar-purple">
                  <i className="bi bi-briefcase-fill"></i>
                </div>
                <div className="meta-text-col">
                  <span className="meta-card-label">ประเภทงาน (TYPE)</span>
                  <span className="meta-card-value" title={project.type}>
                    {project.type}
                  </span>
                </div>
              </div>

              {/* Card 3: Stack */}
              <div className="meta-card">
                <div className="meta-avatar meta-avatar-cyan">
                  <i className="bi bi-stack"></i>
                </div>
                <div className="meta-text-col">
                  <span className="meta-card-label">เทคโนโลยีหลัก (STACK)</span>
                  <div className="meta-tech-stack-list">
                    {project.tech?.slice(0, 3).map((t) => {
                      const iconInfo = resolveTechIcon(t);
                      return (
                        <div className="meta-tech-mini-item" key={t}>
                          {iconInfo.type === "image" ? (
                            <img
                              src={iconInfo.src}
                              alt={t}
                              className="meta-mini-img"
                              onError={(e) => {
                                e.target.style.display = "none";
                              }}
                            />
                          ) : (
                            <i className={`bi ${iconInfo.iconClass} meta-mini-bi`}></i>
                          )}
                          <span>{t}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Card 4: Status */}
              <div className="meta-card">
                <div className={`meta-avatar ${statusInfo.avatarClass}`}>
                  <i className={statusInfo.iconClass}></i>
                </div>
                <div className="meta-text-col">
                  <span className="meta-card-label">สถานะ (STATUS)</span>
                  <span className={`meta-card-value ${statusInfo.textClass}`}>
                    <span className={`status-dot ${statusInfo.dotClass}`}></span>
                    {statusInfo.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Tech Stack & Tools Showcase */}
            {project.tech && project.tech.length > 0 && (
              <div className="case-study-tech-showcase">
                <div className="tech-showcase-label">
                  <i className="bi bi-stack"></i> TECH STACK & TOOLS
                </div>
                <div className="tech-showcase-badges">
                  {project.tech.map((t) => {
                    const iconInfo = resolveTechIcon(t);
                    return (
                      <div className="tech-logo-pill" key={t}>
                        {iconInfo.type === "image" ? (
                          <img
                            src={iconInfo.src}
                            alt={t}
                            className="tech-logo-img"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        ) : (
                          <i className={`bi ${iconInfo.iconClass} tech-fallback-icon`}></i>
                        )}
                        <span className="tech-logo-name">{t}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Dossier Body Content */}
          <div className="case-study-body">
            {/* 2-Column Row: Overview (with Clean Chart SVG) + Business Requirements */}
            <div className="case-study-2col-row">
              {/* Left: Overview Card with Chart Graphic */}
              <div className="case-study-card overview-card">
                <h3 className="case-study-section-title text-primary-heading">
                  <i className="bi bi-info-circle-fill"></i> ภาพรวมโปรเจกต์ (Project Overview)
                </h3>
                <p className="case-study-text">{project.overview}</p>

                {/* Clean Minimalist Vector Chart Illustration */}
                <div className="overview-chart-container">
                  <svg
                    viewBox="0 0 380 95"
                    className="overview-chart-svg"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Dotted Guide Lines */}
                    <line x1="10" y1="20" x2="370" y2="20" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="10" y1="50" x2="370" y2="50" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="10" y1="80" x2="370" y2="80" stroke="#E2E8F0" strokeWidth="1" />

                    {/* Gradient Area */}
                    <path
                      d="M 15 75 Q 80 70, 130 45 T 250 35 T 350 20 L 350 80 L 15 80 Z"
                      fill="url(#chartAreaGrad)"
                    />

                    {/* Main Line */}
                    <path
                      d="M 15 75 Q 80 70, 130 45 T 250 35 T 350 20"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Data Points */}
                    <circle cx="130" cy="45" r="3.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="250" cy="35" r="3.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="350" cy="20" r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />

                    {/* Mini Pie / Donut Chart in Corner */}
                    <g transform="translate(315, 68)">
                      <circle cx="0" cy="0" r="14" fill="#E0F2FE" />
                      <path d="M 0 0 L 0 -14 A 14 14 0 0 1 14 0 Z" fill="#0284C7" />
                      <path d="M 0 0 L 14 0 A 14 14 0 0 1 0 14 Z" fill="#38BDF8" />
                      <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
                    </g>
                  </svg>
                </div>
              </div>

              {/* Right: Business Requirements */}
              {project.businessRequirements && project.businessRequirements.length > 0 && (
                <div className="case-study-card requirements-card">
                  <h3 className="case-study-section-title text-primary-heading">
                    <i className="bi bi-card-checklist"></i> ความต้องการและขอบเขตของระบบ (Business Requirements)
                  </h3>
                  <ul className="case-study-check-list">
                    {project.businessRequirements.map((req, idx) => (
                      <li key={idx}>
                        <i className="bi bi-check-circle-fill icon-check-green"></i>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* End-to-End Workflow Section */}
            {project.workflow && project.workflow.length > 0 && (
              <div className="case-study-card workflow-section-card">
                <h3 className="case-study-section-title text-primary-heading">
                  <i className="bi bi-diagram-3-fill"></i> ขั้นตอนการทำงานตั้งแต่ต้นจนจบ (End-to-End Workflow)
                </h3>
                <div className="case-study-workflow-pipeline">
                  {project.workflow.map((wf, idx) => {
                    const stepNumStr = String(wf.step || idx + 1).padStart(2, "0");
                    const isLast = idx === project.workflow.length - 1;
                    return (
                      <div className="pipeline-card" key={idx}>
                        <div className="pipeline-header-row">
                          <div className={`pipeline-step-badge step-color-${(idx % 4) + 1}`}>
                            {stepNumStr}
                          </div>
                          <div className="pipeline-step-title">{wf.name}</div>
                          {!isLast && (
                            <div className="pipeline-connector-arrow">
                              <i className="bi bi-arrow-right"></i>
                            </div>
                          )}
                        </div>
                        <div className="pipeline-card-body">
                          <div className={`pipeline-mini-icon-avatar step-color-${(idx % 4) + 1}`}>
                            <i className={getWorkflowStepIcon(idx)}></i>
                          </div>
                          <p className="pipeline-step-desc">{wf.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Solutions & Key Features (4-Column Grid) */}
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <div className="case-study-card features-section-card">
                <h3 className="case-study-section-title text-primary-heading">
                  <i className="bi bi-lightning-charge-fill"></i> โมดูลและฟีเจอร์สำคัญ (Solutions & Key Features)
                </h3>
                <div className="features-4col-grid">
                  {project.keyFeatures.map((feat, idx) => {
                    const style = getFeatureStyle(idx);
                    return (
                      <div className="feature-item-card" key={idx}>
                        <div className={`feature-icon-badge ${style.bg}`}>
                          <i className={style.icon}></i>
                        </div>
                        <div className="feature-content">
                          <h6>{feat.title}</h6>
                          <p>{feat.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Technical Architecture Breakdown (4-Column Grid) */}
            {project.technicalImplementation && (
              <div className="case-study-card arch-section-card">
                <h3 className="case-study-section-title text-primary-heading">
                  <i className="bi bi-layers-fill"></i> สถาปัตยกรรมทางเทคนิค (Technical Architecture Breakdown)
                </h3>
                <div className="tech-arch-modern-grid">
                  {project.technicalImplementation.frontend && (
                    <div className="arch-layer-card">
                      <div className="arch-layer-header">
                        <i className="bi bi-display"></i>
                        <span>FRONTEND ARCHITECTURE</span>
                      </div>
                      <p>{project.technicalImplementation.frontend}</p>
                    </div>
                  )}
                  {project.technicalImplementation.backend && (
                    <div className="arch-layer-card">
                      <div className="arch-layer-header">
                        <i className="bi bi-hdd-network"></i>
                        <span>BACKEND & APIS</span>
                      </div>
                      <p>{project.technicalImplementation.backend}</p>
                    </div>
                  )}
                  {project.technicalImplementation.database && (
                    <div className="arch-layer-card">
                      <div className="arch-layer-header">
                        <i className="bi bi-database"></i>
                        <span>DATABASE & STORAGE</span>
                      </div>
                      <p>{project.technicalImplementation.database}</p>
                    </div>
                  )}
                  {project.technicalImplementation.integration && (
                    <div className="arch-layer-card">
                      <div className="arch-layer-header">
                        <i className="bi bi-shield-check"></i>
                        <span>SECURITY & INTEGRATIONS</span>
                      </div>
                      <p>{project.technicalImplementation.integration}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Bottom 2-Column Section: Contributions (Left) vs Challenges & Impact (Right) */}
            <div className="case-study-2col-row bottom-row">
              {/* Left: Contributions */}
              {project.myResponsibility && project.myResponsibility.length > 0 && (
                <div className="case-study-card contributions-card">
                  <h3 className="case-study-section-title text-primary-heading">
                    <i className="bi bi-person-fill"></i> บทบาทและความรับผิดชอบของฉัน (My Contributions)
                  </h3>
                  <ul className="case-study-check-list responsibility-list">
                    {project.myResponsibility.map((resp, idx) => (
                      <li key={idx}>
                        <i className="bi bi-check-circle-fill icon-check-blue"></i>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Right Stack: Challenges (Top) & Impact (Bottom) */}
              <div className="case-study-right-stack">
                {/* Engineering Challenges & Solutions */}
                {project.challenges && (
                  <div className="case-study-card challenge-card">
                    <h3 className="case-study-section-title text-challenge">
                      <i className="bi bi-shield-exclamation"></i> ความท้าทายทางวิศวกรรมและการแก้ปัญหา (Challenges & Solutions)
                    </h3>
                    <p className="case-study-text">{project.challenges}</p>
                  </div>
                )}

                {/* Business Results & Impact */}
                {project.result && (
                  <div className="case-study-card impact-card">
                    <h3 className="case-study-section-title text-impact">
                      <i className="bi bi-trophy-fill"></i> ผลลัพธ์และคุณค่าทางธุรกิจ (Results & Impact)
                    </h3>
                    <p className="case-study-text">{project.result}</p>
                  </div>
                )}

                {/* What I Learned (Optional if present) */}
                {project.whatILearned && (
                  <div className="case-study-card learned-card">
                    <h3 className="case-study-section-title text-learned">
                      <i className="bi bi-lightbulb-fill"></i> สิ่งที่ได้เรียนรู้และพัฒนา (Key Learnings)
                    </h3>
                    <p className="case-study-text">{project.whatILearned}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
