// src/components/WhatIDo.jsx
import { WHAT_I_DO } from "../data/portfolioData";
import { resolveTechIcon } from "../utils/techIcons";

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="what-i-do-section">
      <div className="container">
        <div className="reveal-on-scroll">
          <span className="section-label">
            <i className="bi bi-gear-wide-connected"></i> Core Capabilities
          </span>
          <h2 className="section-title">What I Do</h2>
          <p className="section-subtitle">
            ออกแบบและพัฒนาเว็บแอปพลิเคชัน, ระบบ Backend ที่มีเสถียรภาพ และโครงสร้างฐานข้อมูล เพื่อตอบสนองการทำงานจริงของธุรกิจอย่างมีประสิทธิภาพ
          </p>
        </div>

        <div className="what-i-do-grid">
          {WHAT_I_DO.map((item) => (
            <div className="capability-card reveal-on-scroll" key={item.id}>
              <div className="capability-icon-box">
                <i className={`bi ${item.icon}`}></i>
              </div>
              <h3 className="capability-title">{item.title}</h3>
              <p className="capability-desc">{item.description}</p>
              <div className="capability-tags">
                {item.tags.map((tag) => {
                  const iconInfo = resolveTechIcon(tag);
                  return (
                    <span className="capability-tag" key={tag}>
                      {iconInfo.type === "image" ? (
                        <img
                          src={iconInfo.src}
                          alt={tag}
                          className="capability-tag-img"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      ) : (
                        <i className={`bi ${iconInfo.iconClass} capability-tag-bi`}></i>
                      )}
                      <span>{tag}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
