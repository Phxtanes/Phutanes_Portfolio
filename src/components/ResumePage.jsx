// src/components/ResumePage.jsx
import { useState } from "react";
import { RESUME_DATA, PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl, handleImageError } from "../utils/assets";

export default function ResumePage({ onOpenCaseStudy, onNavigateToSection }) {
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(null);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = getAssetUrl(PERSONAL_INFO.contact.resumePdf);
    link.download = "Phutanes Trisiri - Resume.pdf";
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
                <i className="bi bi-file-earmark-person-fill"></i> PROFESSIONAL PROFILE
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
            02. PROFESSIONAL EXPERIENCE (01)
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">{RESUME_DATA.experience.sectionNum}</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">{RESUME_DATA.experience.title}</h3>
              <p className="resume-section-subtitle">ประสบการณ์การพัฒนาระบบซอฟต์แวร์ระดับองค์กรจริง</p>
            </div>
          </div>

          <div className="resume-experience-card">
            <div className="exp-card-top">
              <div>
                <h4 className="exp-card-role">{RESUME_DATA.experience.role}</h4>
                <div className="exp-card-meta">
                  <span className="exp-card-company">{RESUME_DATA.experience.company}</span>
                  <span className="exp-dot">•</span>
                  <span className="exp-card-year">{RESUME_DATA.experience.year}</span>
                </div>
              </div>
              <span className="exp-status-pill">Production CRM Platform</span>
            </div>

            <p className="exp-card-description">{RESUME_DATA.experience.description}</p>

            <ul className="resume-bullets-list">
              {RESUME_DATA.experience.bullets.map((bullet, idx) => (
                <li key={idx}>
                  <i className="bi bi-arrow-right-short"></i>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ==============================================================
            03. SELECTED PROFESSIONAL PROJECT (02)
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">{RESUME_DATA.selectedWork.sectionNum}</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">{RESUME_DATA.selectedWork.title}</h3>
              <p className="resume-section-subtitle">ผลงานและระบบเด่นระดับองค์กร (Flagship System)</p>
            </div>
          </div>

          <div className="resume-featured-project-card">
            <div className="featured-project-grid">
              {/* Project Mockup Visual / Tech Banner (No raw image) */}
              <div className="featured-project-media resume-tech-banner">
                <div className="project-tech-grid-bg" />
                <div className="project-tech-watermark-icon">
                  <i className="bi bi-diagram-3-fill"></i>
                </div>
                <div className="featured-banner-center">
                  <div className="project-icon-avatar large">
                    <i className="bi bi-building-gear"></i>
                  </div>
                  <span className="featured-badge-pill">Enterprise B2B CRM</span>
                </div>
                <div className="featured-banner-foot">
                  <span className="project-banner-tech-tag">Nuxt 3</span>
                  <span className="project-banner-tech-tag">Express</span>
                  <span className="project-banner-tech-tag">MySQL</span>
                  <span className="project-banner-tech-tag">Milvus (RAG)</span>
                </div>
              </div>

              {/* Project Info & Breakdown */}
              <div className="featured-project-info">
                <span className="featured-tagline">B2B CRM & SALES PLATFORM</span>
                <h4 className="featured-project-name">{RESUME_DATA.selectedWork.name}</h4>
                <p className="featured-project-sub">{RESUME_DATA.selectedWork.subName}</p>

                <div className="featured-meta-block">
                  <span className="featured-block-label">MY ROLE</span>
                  <div className="featured-chips-row">
                    {RESUME_DATA.selectedWork.roles.map((r) => (
                      <span className="featured-role-chip" key={r}>
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="featured-meta-block">
                  <span className="featured-block-label">WHAT I WORKED ON</span>
                  <div className="featured-chips-row">
                    {RESUME_DATA.selectedWork.modulesWorkedOn.map((m) => (
                      <span className="featured-module-chip" key={m}>
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="featured-action-row">
                  <button
                    className="btn-open-case-study"
                    onClick={() => onOpenCaseStudy(RESUME_DATA.selectedWork.projectId)}
                  >
                    <span>VIEW FULL CASE STUDY</span>
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            04. ENGINEERING CAPABILITIES (03)
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">{RESUME_DATA.engineeringCapabilities.sectionNum}</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">{RESUME_DATA.engineeringCapabilities.title}</h3>
              <p className="resume-section-subtitle">จำแนกตามสายงานเทคโนโลยีและความเชี่ยวชาญ</p>
            </div>
          </div>

          <div className="engineering-caps-grid">
            {RESUME_DATA.engineeringCapabilities.groups.map((group) => (
              <div className="capability-editorial-card" key={group.num}>
                <div className="capability-card-header">
                  <span className="capability-group-num">{group.num} / {group.name}</span>
                  <i className={`bi ${group.icon} capability-group-icon`}></i>
                </div>
                <ul className="capability-editorial-items">
                  {group.items.map((item, idx) => (
                    <li key={idx}>
                      <span className="item-bullet-dash">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ==============================================================
          05. VISUAL SECTION: "BEYOND THE CODE" (Dark Navy Canvas)
          ============================================================== */}
      <section className="beyond-the-code-section">
        <div className="container">
          <div className="beyond-header reveal-on-scroll is-visible">
            <span className="section-label light">
              <i className="bi bi-bezier2"></i> {RESUME_DATA.howIWork.label}
            </span>
            <h2 className="beyond-title">{RESUME_DATA.howIWork.heading}</h2>
            <p className="beyond-subtitle">
              การเปลี่ยนโจทย์และความท้าทายทางธุรกิจสู่ระบบซอฟต์แวร์ Production ที่เสถียรผ่านกระบวนการทางวิศวกรรมที่เป็นระบบ
            </p>
          </div>

          {/* Interactive Process Pipeline */}
          <div className="beyond-workflow-pipeline">
            <div className="beyond-pipeline-track" />
            <div className="beyond-nodes-grid">
              {RESUME_DATA.howIWork.steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`beyond-node-card ${activeWorkflowIndex === idx ? "active" : ""}`}
                  onMouseEnter={() => setActiveWorkflowIndex(idx)}
                  onMouseLeave={() => setActiveWorkflowIndex(null)}
                >
                  <div className="node-step-badge">0{idx + 1}</div>
                  <h5 className="node-step-name">{step.name}</h5>
                  <p className="node-step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* ==============================================================
            06. BUSINESS & PRODUCT KNOWLEDGE (04)
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">{RESUME_DATA.businessKnowledge.sectionNum}</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">{RESUME_DATA.businessKnowledge.title}</h3>
              <p className="resume-section-subtitle">เชื่อมโยงเป้าหมายทางธุรกิจเข้ากับสถาปัตยกรรมซอฟต์แวร์</p>
            </div>
          </div>

          <div className="business-product-grid">
            {RESUME_DATA.businessKnowledge.items.map((item, idx) => (
              <div className="business-item-card" key={idx}>
                <h4 className="business-card-title">{item.title}</h4>
                <p className="business-card-desc">{item.desc}</p>

                {item.flow && (
                  <div className="sales-flow-diagram">
                    {item.flow.map((stage, sIdx) => (
                      <div key={sIdx} className="sales-stage-step">
                        <span className="sales-stage-pill">{stage}</span>
                        {sIdx !== item.flow.length - 1 && (
                          <i className="bi bi-arrow-right sales-arrow"></i>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ==============================================================
            07. TECHNICAL HIGHLIGHT / ARCHITECTURE PIPELINE
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num"><i className="bi bi-diagram-3-fill"></i></span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">FULL-STACK DELIVERY PIPELINE</h3>
              <p className="resume-section-subtitle">กระบวนการพัฒนาและส่งมอบซอฟต์แวร์แบบครบวงจร</p>
            </div>
          </div>

          <div className="arch-pipeline-container">
            <div className="arch-pipeline-grid">
              {RESUME_DATA.architecturePipeline.map((step, idx) => (
                <div className="arch-pipeline-step" key={idx}>
                  <div className="arch-step-icon">
                    <i className={`bi ${step.icon}`}></i>
                  </div>
                  <span className="arch-step-name">{step.name}</span>
                  <span className="arch-step-tech">{step.tech}</span>
                  {idx !== RESUME_DATA.architecturePipeline.length - 1 && (
                    <div className="arch-step-connector">
                      <i className="bi bi-chevron-right connector-desktop"></i>
                      <i className="bi bi-chevron-down connector-mobile"></i>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==============================================================
            08. EDUCATION (05)
            ============================================================== */}
        <section className="resume-section">
          <div className="resume-section-heading">
            <span className="resume-section-num">{RESUME_DATA.education.sectionNum}</span>
            <div className="resume-heading-text">
              <h3 className="resume-section-title">{RESUME_DATA.education.title}</h3>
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
                  {RESUME_DATA.education.degree} in {RESUME_DATA.education.major}
                </h4>
                <div className="edu-uni-name">{RESUME_DATA.education.university}</div>
                <div className="edu-sub-meta">
                  <span>{RESUME_DATA.education.status}</span>
                  <span className="exp-dot">•</span>
                  <span>Expected Graduation: {RESUME_DATA.education.expectedGraduation}</span>
                </div>
              </div>
            </div>

            <div className="edu-gpax-badge">
              <span className="gpax-label">GPAX</span>
              <span className="gpax-value">{RESUME_DATA.education.gpax}</span>
              <span className="gpax-honor">{RESUME_DATA.education.honors}</span>
            </div>
          </div>
        </section>

        {/* ==============================================================
            09. RESUME CTA: "LET'S BUILD SOMETHING USEFUL."
            ============================================================== */}
        <section className="resume-cta-section">
          <div className="resume-cta-card">
            <h2 className="resume-cta-heading">LET'S BUILD SOMETHING USEFUL.</h2>
            <p className="resume-cta-sub">
              Available for software engineering roles, B2B platform development, and collaborations.
            </p>

            <div className="resume-cta-actions">
              <button className="btn-primary-hero" onClick={handleDownload}>
                <i className="bi bi-download"></i>
                <span>DOWNLOAD RESUME ↓</span>
              </button>

              <button
                className="btn-secondary-hero"
                onClick={() => onNavigateToSection("projects")}
              >
                <span>VIEW MY PROJECTS →</span>
              </button>

              <button
                className="btn-secondary-hero"
                style={{ background: "var(--white)", borderColor: "var(--primary-blue)", color: "var(--primary-blue)" }}
                onClick={() => onNavigateToSection("contact")}
              >
                <span>CONTACT ME →</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
