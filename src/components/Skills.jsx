// src/components/Skills.jsx
import { SKILLS_DATA, WHAT_I_DO } from "../data/portfolioData";
import { getAssetUrl, handleImageError } from "../utils/assets";

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="skills-header-row reveal-on-scroll is-visible">
          <span className="section-label">
            <i className="bi bi-stack"></i> TECHNICAL EXPERTISE
          </span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Core technologies and tools used to build modern enterprise web applications and business systems.
          </p>
        </div>

        {/* Integrated Compact "What I Do" Capabilities Strip */}
        <div className="skills-capabilities-grid reveal-on-scroll is-visible" aria-label="What I Do">
          {WHAT_I_DO.map((item) => (
            <div className="skills-capability-item" key={item.id}>
              <div className="skills-capability-icon" aria-hidden="true">
                <i className={`bi ${item.icon}`}></i>
              </div>
              <div className="skills-capability-content">
                <h3 className="skills-capability-title">{item.title}</h3>
                <p className="skills-capability-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 5 Compact Category Sections */}
        <div className="skills-categories-wrapper">
          {SKILLS_DATA.categories.map((category, catIdx) => (
            <div
              className="skills-category-group reveal-on-scroll is-visible"
              key={category.id}
            >
              {/* Category Header */}
              <div className="category-header-row">
                <h3 className="category-heading">{category.title}</h3>
                {category.shortDesc && (
                  <span className="category-desc">{category.shortDesc}</span>
                )}
              </div>

              {/* Compact Responsive Technology Grid (4-5 col Desktop, 3 col Tablet, 2 col Mobile) */}
              <div className="compact-tech-grid">
                {category.skills.map((skill, sIdx) => (
                  <div className="compact-tech-card" key={sIdx}>
                    <div className="tech-card-icon-frame">
                      {skill.icon ? (
                        <img
                          src={getAssetUrl(skill.icon)}
                          alt={skill.name}
                          loading="lazy"
                          className="tech-card-brand-img"
                          onError={(e) => handleImageError(e, "assets/react-icon.png")}
                        />
                      ) : (
                        <i className={`bi ${skill.fallbackBiIcon || "bi-cpu"} tech-card-brand-bi`}></i>
                      )}
                    </div>
                    <span className="tech-card-brand-name">{skill.name}</span>
                  </div>
                ))}
              </div>

              {/* Thin Divider between categories (except last) */}
              {catIdx !== SKILLS_DATA.categories.length - 1 && (
                <div className="category-divider" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
