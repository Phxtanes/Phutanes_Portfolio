// src/components/DeveloperVisual.jsx
import { useState, useEffect } from "react";
import { HERO_TECH_STACK } from "../data/portfolioData";

function TechCardIcon({ type }) {
  if (type === "vue") {
    return (
      <svg width="26" height="26" viewBox="0 0 261.76 226.69" fill="none" className="hero-tech-svg">
        <path d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z" fill="#00DC82" />
        <path d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z" fill="#002E3B" />
      </svg>
    );
  }

  if (type === "node") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="hero-tech-svg">
        <path
          d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
          stroke="#84CC16"
          strokeWidth="2.2"
          strokeLinejoin="round"
          fill="rgba(132, 204, 22, 0.08)"
        />
        <text
          x="12"
          y="15.2"
          textAnchor="middle"
          fill="#84CC16"
          fontSize="8.5"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          JS
        </text>
      </svg>
    );
  }

  if (type === "mysql") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="hero-tech-svg">
        <ellipse cx="12" cy="5.5" rx="8" ry="2.6" fill="#FFFFFF" />
        <path d="M4 6.5v4.2c0 1.5 3.6 2.6 8 2.6s8-1.1 8-2.6V6.5" fill="#FFFFFF" />
        <path d="M4 6.5c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5" stroke="#0B1328" strokeWidth="1.2" fill="none" />
        <path d="M4 11.5v4.2c0 1.5 3.6 2.6 8 2.6s8-1.1 8-2.6v-4.2" fill="#FFFFFF" />
        <path d="M4 11.5c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5" stroke="#0B1328" strokeWidth="1.2" fill="none" />
      </svg>
    );
  }

  if (type === "ai") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="hero-tech-svg">
        <path d="M9.5 2a2.5 2.5 0 0 1 2.5 2.5v15a2.5 2.5 0 0 1-5 0 3 3 0 0 1-3-3 3 3 0 0 1 .5-4.5A3 3 0 0 1 6 7.5a2.5 2.5 0 0 1 3.5-5.5z" />
        <path d="M14.5 2a2.5 2.5 0 0 0-2.5 2.5v15a2.5 2.5 0 0 0 5 0 3 3 0 0 0 3-3 3 3 0 0 0-.5-4.5A3 3 0 0 0 18 7.5a2.5 2.5 0 0 0-3.5-5.5z" />
        <path d="M8 8a2 2 0 0 0 4 0" />
        <path d="M16 8a2 2 0 0 1-4 0" />
        <path d="M7 13a2 2 0 0 0 5 0" />
        <path d="M17 13a2 2 0 0 1-5 0" />
      </svg>
    );
  }

  return <i className="bi bi-code-slash text-info"></i>;
}

export default function DeveloperVisual() {
  const [chartBars, setChartBars] = useState([45, 80, 60, 95, 100, 75, 65, 90, 70, 85]);

  // Subtle live chart bar pulsation for dynamic realism
  useEffect(() => {
    const interval = setInterval(() => {
      setChartBars((prev) =>
        prev.map((val) => {
          const delta = (Math.random() - 0.5) * 16;
          return Math.min(100, Math.max(30, Math.round(val + delta)));
        })
      );
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-visual-wrapper">
      {/* 3D Circular Pedestal Stage underneath Laptop */}
      <div className="hero-podium-stage">
        <div className="podium-surface-top" />
        <div className="podium-surface-side" />
        <div className="podium-ambient-shadow" />
      </div>

      <div className="dev-visual-stage">
        {/* Center: Realistic Modern Space Gray Laptop */}
        <div className="mockup-laptop-macbook">
          {/* Screen Display Lid */}
          <div className="laptop-lid">
            <div className="laptop-webcam" />
            <div className="laptop-screen-display">
              {/* Window Header */}
              <div className="laptop-window-header">
                <div className="window-dots">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>
                <div className="laptop-file-tab">
                  <i className="bi bi-file-earmark-code" style={{ color: "#FBBF24" }}></i>
                  <span>developer.js</span>
                </div>
              </div>

              {/* Code Screen Body */}
              <div className="laptop-code-body">
                <span className="code-line">
                  <span className="c-kw">import</span> &#123; <span className="c-fn">createApplication</span> &#125; <span className="c-kw">from</span> <span className="c-str">'@phutanes/dev'</span>;
                </span>
                <span className="code-line">
                  <span className="c-cm">// Full-Stack Business Application</span>
                </span>
                <span className="code-line">
                  <span className="c-kw">export async function</span> <span className="c-fn">buildProduct</span>() &#123;
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;<span className="c-kw">const</span> <span className="c-fn">stack</span> = [
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">'Nuxt 3'</span>,
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">'Vue 3'</span>,
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">'Node.js'</span>,
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">'Express'</span>,
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="c-str">'MySQL'</span>
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;];
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;<span className="c-kw">const</span> <span className="c-fn">system</span> = <span className="c-kw">await</span> <span className="c-fn">createApplication</span>(&#123;
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;architecture: <span className="c-str">'Full-Stack Web Application'</span>,
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;auth: <span className="c-str">'Authentication / RBAC'</span>,
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;ai: <span className="c-str">'RAG / LLM Integration'</span>,
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&nbsp;&nbsp;api: <span className="c-str">'REST API'</span>
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;&#125;);
                </span>
                <span className="code-line">
                  &nbsp;&nbsp;<span className="c-kw">return</span> system.<span className="c-fn">deploy</span>();
                </span>
                <span className="code-line">
                  &#125;
                </span>
              </div>
            </div>
          </div>

          {/* Laptop Keyboard Chassis Base */}
          <div className="laptop-chassis-base">
            <div className="laptop-hinge" />
            <div className="laptop-keyboard-deck">
              <div className="laptop-notch-lip" />
              <div className="laptop-trackpad" />
            </div>
            <div className="laptop-front-lip" />
          </div>
        </div>

        {/* Floating / Complementary Visual Elements */}
        <div className="hero-floating-elements">
          {/* Floating Card 1: Live Analytics Dashboard (Top Right) */}
          <div className="floating-card-analytics">
            <div className="analytics-header">
              <div className="analytics-header-left">
                <div className="analytics-icon-circle">
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <div className="analytics-title-group">
                  <span className="analytics-title">System Activity</span>
                  <span className="analytics-subtitle">Production Ready</span>
                </div>
              </div>
              <span className="analytics-badge-stable">Stable</span>
            </div>
            <div className="mini-chart">
              {chartBars.map((height, idx) => (
                <div
                  key={idx}
                  className="mini-bar"
                  style={{ height: `${height}%` }}
                  title={`Metric: ${height}%`}
                />
              ))}
            </div>
          </div>

          {/* Floating Card 2: REST API Badge (Middle Left) */}
          <div className="floating-badge-api">
            <div className="badge-api-icon">
              <i className="bi bi-lightning-charge-fill"></i>
            </div>
            <div className="badge-api-content">
              <span className="badge-api-title">REST API : 200 OK</span>
              <span className="badge-api-sub">
                <span className="dot-pulse-green"></span>
                All Systems Operational
              </span>
            </div>
          </div>

          {/* Floating Card 3: Deployed Successfully (Bottom Left) */}
          <div className="floating-card-deploy">
            <div className="deploy-icon-wrap">
              <i className="bi bi-cloud-check-fill"></i>
            </div>
            <div className="deploy-info-wrap">
              <span className="deploy-title">Deployed Successfully</span>
              <span className="deploy-desc">Application is running in production</span>
              <div className="deploy-live-row">
                <span className="live-dot-green"></span>
                <span className="live-text">Live</span>
              </div>
            </div>
          </div>

          {/* Floating Card 4: Tech Stack Column (Middle Right) */}
          <div className="hero-tech-stack-column">
            {HERO_TECH_STACK.map((item) => (
              <div key={item.id} className={`hero-tech-card tech-card-${item.id}`}>
                <div className="hero-tech-icon">
                  <TechCardIcon type={item.iconType} />
                </div>
                <div className="hero-tech-info">
                  <span className="hero-tech-title">{item.title}</span>
                  <span className="hero-tech-subtitle">{item.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
