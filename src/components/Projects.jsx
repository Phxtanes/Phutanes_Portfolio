// src/components/Projects.jsx
import { useState } from "react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { resolveTechIcon } from "../utils/techIcons";
import ProjectGallery from "./ProjectGallery";
import ImageLightbox from "./ImageLightbox";

export default function Projects() {
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    project: null,
    initialIndex: 0,
  });

  const handleOpenLightbox = (project, index = 0) => {
    setLightboxState({
      isOpen: true,
      project,
      initialIndex: index,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState({
      isOpen: false,
      project: null,
      initialIndex: 0,
    });
  };

  const handleNextLightbox = () => {
    if (!lightboxState.project?.screenshots) return;
    const len = lightboxState.project.screenshots.length;
    setLightboxState((prev) => ({
      ...prev,
      initialIndex: (prev.initialIndex + 1) % len,
    }));
  };

  const handlePrevLightbox = () => {
    if (!lightboxState.project?.screenshots) return;
    const len = lightboxState.project.screenshots.length;
    setLightboxState((prev) => ({
      ...prev,
      initialIndex: (prev.initialIndex - 1 + len) % len,
    }));
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="projects-header-row reveal-on-scroll is-visible">
          <span className="section-label">
            <i className="bi bi-code-square"></i> SELECTED WORK
          </span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            รวมผลงานระบบที่ได้ลงมือพัฒนาจริง โดยเน้นการแก้ปัญหาจากกระบวนการทำงาน เพื่อให้ผู้ใช้งานทำงานได้ง่ายและสะดวกรวดเร็วขึ้น
          </p>
        </div>

        {/* Refined Project Showcase Cards (Consistent 2-Column: Left 42% Info / Right 58% Visual & Tech) */}
        <div className="projects-showcase-list">
          {PROJECTS_DATA.map((project) => (
            <article
              key={project.id}
              className="project-showcase-card reveal-on-scroll is-visible"
            >
              {/* ==============================================================
                  LEFT COLUMN (42%): Project Information & Responsibilities
                  ============================================================== */}
              <div className="project-info-col">
                {/* Meta Row: Type, Period & Access Status */}
                <div className="project-meta-row">
                  <span className="project-type-tag">{project.projectType}</span>
                  <span className="project-period-tag">
                    <i className="bi bi-calendar3"></i> {project.period}
                  </span>
                  {project.id === "utcc-lost-found" ? (
                    <span className="project-nda-tag tag-capstone" title="University Capstone Project">
                      <i className="bi bi-mortarboard-fill"></i> Capstone Project
                    </span>
                  ) : (
                    <span className="project-nda-tag" title="Enterprise / Organization Internal System">
                      <i className="bi bi-shield-lock-fill"></i> Internal NDA
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="project-card-title">{project.title}</h3>

                {/* Company & Role */}
                <div className="project-company-row">
                  <span className="project-company-name">
                    <i className="bi bi-building"></i> {project.company}
                  </span>
                  {project.position && (
                    <span className="project-position-name">
                      <i className="bi bi-person-badge"></i> {project.position}
                    </span>
                  )}
                </div>

                {project.employment && (
                  <div className="project-employment-pill">
                    <i className="bi bi-info-circle"></i>
                    <span>{project.employment}</span>
                  </div>
                )}

                {/* Description / Overview */}
                <div className="project-overview-block">
                  <p className="project-overview-desc">
                    {project.storyDescription || project.description || project.overview}
                  </p>
                </div>

                {/* Key Responsibilities */}
                {project.responsibilities && project.responsibilities.length > 0 && (
                  <div className="project-responsibilities-block">
                    <h4 className="project-subheading">Key Responsibilities</h4>
                    <ul className="project-responsibilities-list">
                      {project.responsibilities.map((item, rIdx) => (
                        <li key={rIdx}>
                          <i className="bi bi-check2"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Action Link: View Screenshots */}
                <div className="project-actions-row">
                  <button
                    type="button"
                    className="btn-view-screenshots"
                    onClick={() => handleOpenLightbox(project, 0)}
                    title="คลิกเพื่อขยายดูภาพหน้าจอขนาดใหญ่"
                  >
                    <i className="bi bi-images"></i>
                    <span>View Screenshots</span>
                    <i className="bi bi-arrows-fullscreen btn-arrow-icon"></i>
                  </button>
                </div>
              </div>

              {/* ==============================================================
                  RIGHT COLUMN (58%): Screenshot Gallery + Caption + Technologies Used
                  ============================================================== */}
              <div className="project-visual-col">
                {/* 1. Screenshot Gallery Frame */}
                <div className="project-gallery-container">
                  <ProjectGallery
                    project={project}
                    onOpenLightbox={handleOpenLightbox}
                  />
                </div>

                {/* 2. Screenshot Caption */}
                <div className="project-screenshot-caption">
                  <i className="bi bi-info-circle"></i>
                  <span>{project.caption || "ภาพสถาปัตยกรรมระบบและส่วนการทำงาน • คลิกเพื่อดูขนาดเต็ม"}</span>
                </div>

                {/* 3. Technologies Used (Directly below Screenshot Gallery) */}
                <div className="project-tech-section">
                  <span className="project-tech-heading">TECHNOLOGIES USED</span>
                  <div className="project-tech-badges">
                    {project.tech?.map((tech) => {
                      const iconInfo = resolveTechIcon(tech);
                      return (
                        <span className="project-tech-badge" key={tech}>
                          {iconInfo.type === "image" ? (
                            <img
                              src={iconInfo.src}
                              alt={tech}
                              className="project-tech-icon-img"
                              onError={(e) => {
                                e.target.style.display = "none";
                              }}
                            />
                          ) : (
                            <i className={`bi ${iconInfo.iconClass} project-tech-icon-bi`}></i>
                          )}
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox for Zooming Screenshots */}
      <ImageLightbox
        isOpen={lightboxState.isOpen}
        images={lightboxState.project?.screenshots || []}
        currentIndex={lightboxState.initialIndex}
        projectTitle={lightboxState.project?.title || ""}
        onClose={handleCloseLightbox}
        onNext={handleNextLightbox}
        onPrev={handlePrevLightbox}
      />
    </section>
  );
}
