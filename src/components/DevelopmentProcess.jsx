// src/components/DevelopmentProcess.jsx
import { DEVELOPMENT_PROCESS } from "../data/portfolioData";

export default function DevelopmentProcess() {
  return (
    <section id="process" className="process-section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }} className="reveal-on-scroll">
          <span className="section-label light">
            <i className="bi bi-arrow-repeat"></i> ENGINEERING LIFECYCLE
          </span>
          <h2 className="section-title light">My Development Process</h2>
          <p className="section-subtitle light" style={{ margin: "0 auto" }}>
            การพัฒนาซอฟต์แวร์เป็นมากกว่าแค่การเขียนโค้ด คือการทำความเข้าใจเป้าหมายธุรกิจอย่างลึกซึ้ง การออกแบบ Data Flow ที่มั่นคง และการส่งมอบระบบที่ตอบโจทย์และขยายต่อได้จริง
          </p>
        </div>

        {/* 6-Step Connected Process Flow */}
        <div className="process-steps-container">
          <div className="process-steps-grid">
            {DEVELOPMENT_PROCESS.map((item) => (
              <div className="process-step-card reveal-on-scroll" key={item.step}>
                <div className="process-icon-circle">
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <span className="process-step-num">{item.step}</span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "var(--bright-blue)",
                    letterSpacing: "0.08em",
                    marginBottom: "4px",
                  }}
                >
                  {item.phase}
                </span>
                <h4 className="process-phase-title">{item.title}</h4>
                <p className="process-step-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
