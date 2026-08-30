// src/components/Projects.jsx
import { useState } from "react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { resolveTechIcon } from "../utils/techIcons";
import CaseStudyModal from "./CaseStudyModal";

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeProject, setActiveProject] = useState(null);

  const filters = [
    { id: "all", label: "โปรเจกต์ทั้งหมด" },
    { id: "business", label: "ระบบธุรกิจ (Business Systems)" },
    { id: "government", label: "ระบบภาครัฐ & องค์กร" },
    { id: "web", label: "เว็บแอปพลิเคชัน (Web Apps)" },
    { id: "other", label: "งาน 3D & กราฟิกส์" },
  ];

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (selectedFilter === "all") return true;
    return p.categoryFilter === selectedFilter;
  });

  const handleNextProject = () => {
    if (!activeProject) return;
    const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === activeProject.id);
    const nextIndex = (currentIndex + 1) % PROJECTS_DATA.length;
    setActiveProject(PROJECTS_DATA[nextIndex]);
  };

  const handlePrevProject = () => {
    if (!activeProject) return;
    const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === activeProject.id);
    const prevIndex = (currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    setActiveProject(PROJECTS_DATA[prevIndex]);
  };

  const getCategoryIcon = (categoryFilter) => {
    switch (categoryFilter) {
      case "business":
        return "bi bi-diagram-3-fill";
      case "government":
        return "bi bi-shield-check";
      case "web":
        return "bi bi-globe2";
      case "other":
        return "bi bi-badge-3d-fill";
      default:
        return "bi bi-code-slash";
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="projects-header-row reveal-on-scroll is-visible">
          <span className="section-label light">
            <i className="bi bi-code-square"></i> PORTFOLIO & PROJECTS
          </span>
          <h2 className="section-title light">ผลงานและโปรเจกต์ที่พัฒนา</h2>
          <p className="section-subtitle light">
            รวบรวมผลงานระบบที่พัฒนาขึ้นจริง ครอบคลุมระบบบริหารธุรกิจ B2B CRM, ระบบบริการภาครัฐตามกฎหมาย, ระบบการเงิน FinTech และเว็บแอปพลิเคชัน Full-Stack
          </p>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            {filters.map((filter) => {
              const count =
                filter.id === "all"
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.categoryFilter === filter.id).length;
              return (
                <button
                  key={filter.id}
                  className={`filter-tab ${selectedFilter === filter.id ? "active" : ""}`}
                  onClick={() => setSelectedFilter(filter.id)}
                >
                  <span>{filter.label}</span>
                  <span className="filter-count-badge">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card animated-card"
              onClick={() => setActiveProject(project)}
            >
              {/* Sleek Modern Tech Banner */}
              <div
                className="project-tech-banner"
                style={{
                  "--project-accent": project.accentColor || "#1a46a0",
                }}
              >
                <div className="project-tech-grid-bg" />
                <div className="project-tech-watermark-icon">
                  <i className={getCategoryIcon(project.categoryFilter)}></i>
                </div>

                <div className="project-banner-header">
                  <div className="project-badge-pill">{project.badge}</div>
                  <div className="project-banner-year">
                    <i className="bi bi-calendar3"></i> {project.year}
                  </div>
                </div>

                <div className="project-banner-center">
                  <div className="project-icon-avatar">
                    <i className={getCategoryIcon(project.categoryFilter)}></i>
                  </div>
                  <div className="project-banner-sys-type">
                    <span>{project.type || "System Project"}</span>
                  </div>
                </div>
              </div>

              {/* Project Card Content */}
              <div className="project-card-body">
                <span className="project-meta-category">{project.category}</span>
                <h3 className="project-card-title">{project.title}</h3>
                {project.titleTh && (
                  <p className="project-card-title-th">{project.titleTh}</p>
                )}
                <p className="project-card-desc">{project.oneLiner}</p>

                <div className="project-card-role">
                  <i className="bi bi-person-badge"></i>
                  <span>บทบาท: <strong>{project.role}</strong></span>
                </div>

                {/* Tech Chips with Real Brand Icons */}
                <div className="project-tech-chips">
                  {project.tech?.map((tech) => {
                    const iconInfo = resolveTechIcon(tech);
                    return (
                      <span className="tech-chip" key={tech}>
                        {iconInfo.type === "image" ? (
                          <img
                            src={iconInfo.src}
                            alt={tech}
                            className="tech-chip-img"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        ) : (
                          <i className={`bi ${iconInfo.iconClass} tech-chip-bi`}></i>
                        )}
                        <span>{tech}</span>
                      </span>
                    );
                  })}
                </div>

                <div className="project-card-footer">
                  <span className="btn-view-case-study">
                    <span>ดูรายละเอียด Case Study</span>
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dedicated Deep-Dive Case Study Modal */}
      {activeProject && (
        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onNextProject={handleNextProject}
          onPrevProject={handlePrevProject}
        />
      )}
    </section>
  );
}

