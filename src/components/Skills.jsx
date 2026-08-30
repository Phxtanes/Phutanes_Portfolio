// src/components/Skills.jsx
import { useState } from "react";
import { SKILLS_DATA } from "../data/portfolioData";
import { getAssetUrl, handleImageError } from "../utils/assets";

export default function Skills() {
  const [activeTechCategory, setActiveTechCategory] = useState("all");

  const techCategories = [
    { id: "all", label: "All Stack" },
    { id: "Frontend", label: "Frontend" },
    { id: "Backend", label: "Backend" },
    { id: "Database", label: "Database & AI" },
    { id: "DevOps", label: "DevOps & Tools" },
  ];

  const filteredTech = SKILLS_DATA.prominentTech.filter((tech) => {
    if (activeTechCategory === "all") return true;
    if (activeTechCategory === "Frontend") {
      return ["Frontend", "Styling", "Language"].includes(tech.category);
    }
    if (activeTechCategory === "Backend") {
      return ["Backend", "Language"].includes(tech.category);
    }
    if (activeTechCategory === "Database") {
      return ["Database", "AI / Vector DB"].includes(tech.category);
    }
    if (activeTechCategory === "DevOps") {
      return ["DevOps", "Version Control", "Enterprise Auth", "API Testing", "UI/UX Design"].includes(tech.category);
    }
    return tech.category === activeTechCategory;
  });

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="reveal-on-scroll is-visible">
          <span className="section-label">
            <i className="bi bi-stack"></i> TECHNICAL EXPERTISE
          </span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            ภาพรวมทักษะความเชี่ยวชาญทางเทคนิค ภาษาโปรแกรมมิ่ง เฟรมเวิร์ก และระบบฐานข้อมูลสมัยใหม่ที่ใช้ในการพัฒนาระบบระดับ Production
          </p>
        </div>

        {/* Split Layout: Categorized Lists (Left) vs Visual Icons Grid (Right) */}
        <div className="skills-split-layout">
          {/* Left Column: Categorized Breakdown */}
          <div className="skills-left-column reveal-on-scroll is-visible">
            {SKILLS_DATA.categories.map((cat) => (
              <div className="skill-category-box" key={cat.id}>
                <div className="category-box-header">
                  <i className={`bi ${cat.icon}`}></i>
                  <h4>{cat.title}</h4>
                </div>
                <div className="skills-items-list">
                  {cat.skills.map((skill, idx) => (
                    <div className="skill-item-row" key={idx}>
                      <div className="skill-item-info">
                        <span className="skill-item-name">{skill.name}</span>
                        {skill.desc && <span className="skill-item-desc">{skill.desc}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Prominent Technology Icon Cards */}
          <div className="skills-right-column reveal-on-scroll is-visible">
            <div className="tech-stack-header-row">
              <h4 className="tech-stack-heading">
                <i className="bi bi-cpu"></i>
                <span>Core Technology Stack</span>
                <span className="tech-count-pill">{SKILLS_DATA.prominentTech.length} Techs</span>
              </h4>

              {/* Sub-Filter Tabs */}
              <div className="tech-sub-filters">
                {techCategories.map((cat) => (
                  <button
                    key={cat.id}
                    className={`tech-filter-btn ${activeTechCategory === cat.id ? "active" : ""}`}
                    onClick={() => setActiveTechCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tech-icons-grid">
              {filteredTech.map((tech, idx) => (
                <div className="tech-card-large animated-card" key={idx}>
                  <div className="tech-card-icon">
                    <img
                      src={getAssetUrl(tech.icon)}
                      alt={tech.name}
                      loading="lazy"
                      onError={(e) => handleImageError(e, "assets/react-icon.png")}
                    />
                  </div>
                  <span className="tech-card-name">{tech.name}</span>
                  <span className="tech-card-cat">{tech.category}</span>
                </div>
              ))}

              {/* Add / Placeholder Box Slot */}
              {/* <div
                className="tech-card-large tech-card-placeholder"
                title="Add new technology in portfolioData.js"
              >
                <div className="tech-card-icon placeholder-icon">
                  <i className="bi bi-plus-lg"></i>
                </div>
                <span className="tech-card-name">+ Add Tech</span>
                <span className="tech-card-cat">Custom Stack</span>
              </div> */}
            </div>
          </div>
        </div>

        {/* Soft Skills & Work Ethic */}
        <div className="soft-skills-container reveal-on-scroll is-visible">
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
            <h4 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy)" }}>
              Professional & Engineering Mindset
            </h4>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "4px" }}>
              Core strengths that facilitate smooth stakeholder communication and project delivery.
            </p>
          </div>

          <div className="soft-skills-grid">
            {SKILLS_DATA.softSkills.map((soft, idx) => (
              <div className="soft-skill-card" key={idx}>
                <i className={`bi ${soft.icon}`}></i>
                <div>
                  <h5>{soft.name}</h5>
                  <p>{soft.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
