// src/components/DeveloperVisual.jsx
import { PERSONAL_INFO, HERO_TECH_STACK } from "../data/portfolioData";

function TechCardIcon({ type }) {
  if (type === "vue") {
    return (
      <svg width="24" height="24" viewBox="0 0 261.76 226.69" fill="none" className="hero-tech-svg" aria-hidden="true">
        <path d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z" fill="#00DC82" />
        <path d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z" fill="#002E3B" />
      </svg>
    );
  }

  if (type === "node") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="hero-tech-svg" aria-hidden="true">
        <path
          d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
          stroke="#84CC16"
          strokeWidth="2.2"
          strokeLinejoin="round"
          fill="rgba(132, 204, 22, 0.1)"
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
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="hero-tech-svg" aria-hidden="true">
        <ellipse cx="12" cy="5.5" rx="8" ry="2.6" fill="#FFFFFF" />
        <path d="M4 6.5v4.2c0 1.5 3.6 2.6 8 2.6s8-1.1 8-2.6V6.5" fill="#FFFFFF" />
        <path d="M4 6.5c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5" stroke="#0B1528" strokeWidth="1.2" fill="none" />
        <path d="M4 11.5v4.2c0 1.5 3.6 2.6 8 2.6s8-1.1 8-2.6v-4.2" fill="#FFFFFF" />
        <path d="M4 11.5c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5" stroke="#0B1528" strokeWidth="1.2" fill="none" />
      </svg>
    );
  }

  if (type === "ai") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="hero-tech-svg" aria-hidden="true">
        <path d="M9.5 2a2.5 2.5 0 0 1 2.5 2.5v15a2.5 2.5 0 0 1-5 0 3 3 0 0 1-3-3 3 3 0 0 1 .5-4.5A3 3 0 0 1 6 7.5a2.5 2.5 0 0 1 3.5-5.5z" />
        <path d="M14.5 2a2.5 2.5 0 0 0-2.5 2.5v15a2.5 2.5 0 0 0 5 0 3 3 0 0 0 3-3 3 3 0 0 0-.5-4.5A3 3 0 0 0 18 7.5a2.5 2.5 0 0 0-3.5-5.5z" />
        <path d="M8 8a2 2 0 0 0 4 0" />
        <path d="M16 8a2 2 0 0 1-4 0" />
        <path d="M7 13a2 2 0 0 0 5 0" />
        <path d="M17 13a2 2 0 0 1-5 0" />
      </svg>
    );
  }

  return <i className="bi bi-code-slash text-info" aria-hidden="true"></i>;
}

export default function DeveloperVisual() {
  const devName = PERSONAL_INFO.name;
  const devRole = PERSONAL_INFO.role.split("|")[0].trim();
  const shortDegree = PERSONAL_INFO.education.degree.includes("Computer Science")
    ? "B.Sc. Computer Science"
    : PERSONAL_INFO.education.degree;
  const shortUniversity = PERSONAL_INFO.education.university.includes("UTCC")
    ? "UTCC"
    : PERSONAL_INFO.education.university;
  const honorsText = PERSONAL_INFO.education.status.includes("Second-Class Honors")
    ? "Second-Class Honors"
    : PERSONAL_INFO.education.status;
  const focusAreas = PERSONAL_INFO.highlights.map((item) => item.label);
  const devGoal = "Build software that makes work easier";

  const codeLines = [
    {
      num: 1,
      content: (
        <>
          <span className="c-kw">const</span> <span className="c-var">developer</span>{" "}
          <span className="c-punc">= &#123;</span>
        </>
      ),
    },
    {
      num: 2,
      content: (
        <>
          {"  "}<span className="c-prop">name</span><span className="c-punc">:</span>{" "}
          <span className="c-str">&quot;{devName}&quot;</span><span className="c-punc">,</span>
        </>
      ),
    },
    {
      num: 3,
      content: (
        <>
          {"  "}<span className="c-prop">role</span><span className="c-punc">:</span>{" "}
          <span className="c-str">&quot;{devRole}&quot;</span><span className="c-punc">,</span>
        </>
      ),
    },
    { num: 4, isBlank: true, content: <>&nbsp;</> },
    {
      num: 5,
      content: (
        <>
          {"  "}<span className="c-prop">education</span><span className="c-punc">: &#123;</span>
        </>
      ),
    },
    {
      num: 6,
      content: (
        <>
          {"    "}<span className="c-prop">degree</span><span className="c-punc">:</span>{" "}
          <span className="c-str">&quot;{shortDegree}&quot;</span><span className="c-punc">,</span>
        </>
      ),
    },
    {
      num: 7,
      content: (
        <>
          {"    "}<span className="c-prop">university</span><span className="c-punc">:</span>{" "}
          <span className="c-str">&quot;{shortUniversity}&quot;</span><span className="c-punc">,</span>
        </>
      ),
    },
    {
      num: 8,
      content: (
        <>
          {"    "}<span className="c-prop">honors</span><span className="c-punc">:</span>{" "}
          <span className="c-str">&quot;{honorsText}&quot;</span>
        </>
      ),
    },
    {
      num: 9,
      content: (
        <>
          {"  "}<span className="c-punc">&#125;,</span>
        </>
      ),
    },
    { num: 10, isBlank: true, content: <>&nbsp;</> },
    {
      num: 11,
      content: (
        <>
          {"  "}<span className="c-prop">focus</span><span className="c-punc">: [</span>
        </>
      ),
    },
    ...focusAreas.map((area, idx) => ({
      num: 12 + idx,
      content: (
        <>
          {"    "}<span className="c-str">&quot;{area}&quot;</span>
          {idx < focusAreas.length - 1 && <span className="c-punc">,</span>}
        </>
      ),
    })),
    {
      num: 12 + focusAreas.length,
      content: (
        <>
          {"  "}<span className="c-punc">],</span>
        </>
      ),
    },
    { num: 13 + focusAreas.length, isBlank: true, content: <>&nbsp;</> },
    {
      num: 14 + focusAreas.length,
      content: (
        <>
          {"  "}<span className="c-prop">goal</span><span className="c-punc">:</span>{" "}
          <span className="c-str">&quot;{devGoal}&quot;</span>
        </>
      ),
    },
    {
      num: 15 + focusAreas.length,
      content: <span className="c-punc">&#125;;</span>,
    },
  ];

  return (
    <div className="hero-visual-wrapper">
      {/* Subtle Blue Ambient Glow Stage underneath Laptop */}
      <div className="hero-visual-glow" aria-hidden="true" />

      <div className="dev-visual-stage">
        {/* Laptop Showcase Frame */}
        <div className="laptop-showcase-frame">
          {/* Realistic Modern Space Gray Laptop */}
          <div className="mockup-laptop-macbook">
            {/* Screen Display Lid */}
            <div className="laptop-lid">
              <div className="laptop-webcam" aria-hidden="true" />
              <div className="laptop-screen-display">
                {/* Dark Code Editor Window Header */}
                <div className="laptop-window-header">
                  <div className="window-dots" aria-hidden="true">
                    <span className="dot-red" />
                    <span className="dot-yellow" />
                    <span className="dot-green" />
                  </div>
                  <div className="laptop-file-tab">
                    <i className="bi bi-file-earmark-code" style={{ color: "#FBBF24" }} aria-hidden="true"></i>
                    <span>about-me.js</span>
                  </div>
                </div>

                {/* Personal Introduction Code Screen */}
                <div className="laptop-code-body" role="region" aria-label="Developer introduction code">
                  <pre className="dev-code-pre">
                    <code>
                      {codeLines.map((line) => (
                        <span
                          key={line.num}
                          className={`code-line${line.isBlank ? " code-line-blank" : ""}`}
                        >
                          <span className="code-gutter" aria-hidden="true">
                            {line.num}
                          </span>
                          <span className="code-text">{line.content}</span>
                        </span>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Laptop Keyboard Chassis Base */}
            <div className="laptop-chassis-base" aria-hidden="true">
              <div className="laptop-hinge" />
              <div className="laptop-keyboard-deck">
                <div className="laptop-notch-lip" />
              </div>
              <div className="laptop-front-lip" />
            </div>
          </div>

          {/* Floating Personal Highlights (Original Dark Navy + Blue Glow Style) */}
          <div className="dev-floating-cards">
            {/* Top Right: Recent Graduate */}
            <div className="dev-float-card card-graduate">
              <div className="dev-float-icon icon-grad">
                <i className="bi bi-mortarboard-fill" aria-hidden="true"></i>
              </div>
              <div className="dev-float-body">
                <span className="dev-float-title">Recent Graduate</span>
                <span className="dev-float-desc">
                  Computer Science &middot; {shortUniversity}
                </span>
                <span className="dev-float-meta">{honorsText}</span>
              </div>
            </div>

            {/* Bottom Left: AI Integration */}
            <div className="dev-float-card card-ai">
              <div className="dev-float-icon icon-ai">
                <i className="bi bi-stars" aria-hidden="true"></i>
              </div>
              <div className="dev-float-body">
                <span className="dev-float-title">AI Integration</span>
                <span className="dev-float-desc">RAG &middot; Hermes Agent &middot; LINE OA</span>
              </div>
            </div>
          </div>

          {/* Bottom Right: Floating Dark Tech Stack Column (Original Card Style) */}
          <div className="hero-tech-stack-column" aria-label="Core Technologies">
            {HERO_TECH_STACK.map((item) => (
              <div key={item.id} className={`hero-tech-card tech-card-${item.id}`}>
                <div className="hero-tech-icon">
                  <TechCardIcon type={item.iconType} />
                </div>
                <div className="hero-tech-info">
                  <span className="hero-tech-title">{item.title}</span>
                  {item.subtitle && (
                    <span className="hero-tech-subtitle">{item.subtitle}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
