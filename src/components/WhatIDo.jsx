// src/components/WhatIDo.jsx
import { WHAT_I_DO } from "../data/portfolioData";
import { resolveTechIcon } from "../utils/techIcons";

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="what-i-do-section">
      <div className="container">
        <div className="what-i-do-header reveal-on-scroll is-visible">
          <span className="section-label">
            <i className="bi bi-gear-wide-connected"></i> CORE CAPABILITIES
          </span>
          <h2 className="section-title">What I Do</h2>
        </div>

        <div className="what-i-do-grid">
          {WHAT_I_DO.map((item) => (
            <article className="capability-card reveal-on-scroll is-visible" key={item.id}>
              <div className="capability-card-top">
                <div className="capability-icon-box" aria-hidden="true">
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <h3 className="capability-title">{item.title}</h3>
              </div>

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
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <i className={`bi ${iconInfo.iconClass} capability-tag-bi`} aria-hidden="true"></i>
                      )}
                      <span>{tag}</span>
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
