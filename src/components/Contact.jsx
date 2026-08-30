// src/components/Contact.jsx
import { PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl } from "../utils/assets";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      {/* Subtle Background Decorative Glow / Grid */}
      <div className="contact-bg-glow"></div>
      <div className="contact-dot-pattern"></div>

      <div className="container">
        <div className="contact-pixel-grid">
          {/* ==============================================================
              LEFT COLUMN: Header, Story, Direct Links & Location Card
              ============================================================== */}
          <div className="contact-pixel-left reveal-on-scroll">
            {/* Pill Badge */}
            <div className="contact-pill-badge">
              <i className="bi bi-send-fill"></i>
              <span>GET IN TOUCH</span>
            </div>

            {/* Main Headline */}
            <h2 className="contact-pixel-headline">
              Let’s Work<br />
              <span className="headline-highlight">Together.</span>
            </h2>

            {/* Intro description */}
            <p className="contact-pixel-desc">
              I’m a Software Developer who loves turning ideas into real solutions.<br />
              Let’s build something great together.
            </p>

            {/* Short Blue Accent Line */}
            <div className="contact-accent-bar"></div>

            {/* Direct Contact List */}
            <div className="contact-pixel-direct-list">
              {/* Call Us */}
              <a
                href={`tel:${PERSONAL_INFO.contact.phoneRaw || "0944186852"}`}
                className="contact-pixel-item"
              >
                <div className="contact-pixel-icon icon-phone">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div className="contact-pixel-item-text">
                  <span className="pixel-item-label">CALL US</span>
                  <span className="pixel-item-val">{PERSONAL_INFO.contact.phoneRaw || "0944186852"}</span>
                </div>
              </a>

              {/* Line */}
              <a
                href={PERSONAL_INFO.contact.lineUrl || "https://line.me/ti/p/~_phutanes_"}
                target="_blank"
                rel="noreferrer"
                className="contact-pixel-item"
              >
                <div className="contact-pixel-icon icon-line">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                  </svg>
                </div>
                <div className="contact-pixel-item-text">
                  <span className="pixel-item-label">LINE</span>
                  <span className="pixel-item-val">{PERSONAL_INFO.contact.lineId || "_phutanes_"}</span>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="contact-pixel-item"
              >
                <div className="contact-pixel-icon icon-email">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <div className="contact-pixel-item-text">
                  <span className="pixel-item-label">EMAIL</span>
                  <span className="pixel-item-val">{PERSONAL_INFO.contact.email}</span>
                </div>
              </a>
            </div>

            {/* Based in Bangkok Card */}
            <div className="contact-pixel-location-card">
              <div className="location-pin-circle">
                <i className="bi bi-geo-alt-fill"></i>
              </div>
              <div className="location-card-content">
                <h6>Based in Bangkok, Thailand</h6>
                <p>Available for On-site, Hybrid & WFH opportunities</p>
              </div>
            </div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN: Floating White Action Hub Card
              ============================================================== */}
          <div className="contact-pixel-right reveal-on-scroll">
            <div className="connect-white-card">
              {/* Card Top Header */}
              <div className="connect-card-header">
                <div className="connect-header-avatar">
                  <i className="bi bi-chat-dots-fill"></i>
                </div>
                <div className="connect-header-text">
                  <h3>Let’s Connect</h3>
                  <p>Choose your preferred way to reach me.</p>
                </div>
              </div>

              {/* Action Buttons List */}
              <div className="connect-actions-stack">
                {/* 1. Send me an Email (Primary Blue Gradient) */}
                <a
                  href={`mailto:${PERSONAL_INFO.contact.email}?subject=Opportunity%20/%20Project%20Inquiry`}
                  className="action-tile action-tile-primary"
                >
                  <div className="action-tile-left">
                    <div className="tile-icon-circle icon-circle-white">
                      <i className="bi bi-envelope-fill"></i>
                    </div>
                    <div className="tile-text-group">
                      <span className="tile-title">Send me an Email</span>
                      <span className="tile-subtitle">Open your email app</span>
                    </div>
                  </div>
                  <i className="bi bi-chevron-right tile-arrow"></i>
                </a>

                {/* 2. Connect on LinkedIn */}
                <a
                  href={PERSONAL_INFO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="action-tile action-tile-standard"
                >
                  <div className="action-tile-left">
                    <div className="tile-icon-circle icon-circle-linkedin">
                      <i className="bi bi-linkedin"></i>
                    </div>
                    <div className="tile-text-group">
                      <span className="tile-title">Connect on LinkedIn</span>
                      <span className="tile-subtitle">Let’s connect professionally</span>
                    </div>
                  </div>
                  <i className="bi bi-chevron-right tile-arrow"></i>
                </a>

                {/* 3. View my GitHub */}
                <a
                  href={PERSONAL_INFO.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="action-tile action-tile-standard"
                >
                  <div className="action-tile-left">
                    <div className="tile-icon-circle icon-circle-github">
                      <i className="bi bi-github"></i>
                    </div>
                    <div className="tile-text-group">
                      <span className="tile-title">View my GitHub</span>
                      <span className="tile-subtitle">Check out my projects</span>
                    </div>
                  </div>
                  <i className="bi bi-chevron-right tile-arrow"></i>
                </a>

                {/* 4. Download Resume */}
                <a
                  href={getAssetUrl(PERSONAL_INFO.contact.resumePdf)}
                  download="Phutanes_Trisiri_Resume.pdf"
                  className="action-tile action-tile-standard"
                >
                  <div className="action-tile-left">
                    <div className="tile-icon-circle icon-circle-resume">
                      <i className="bi bi-file-earmark-text-fill"></i>
                    </div>
                    <div className="tile-text-group">
                      <span className="tile-title">Download Resume</span>
                      <span className="tile-subtitle">Save my resume as PDF</span>
                    </div>
                  </div>
                  <i className="bi bi-chevron-right tile-arrow"></i>
                </a>
              </div>

              {/* Bottom Status Card */}
              <div className="connect-status-tile">
                <div className="status-tile-left">
                  <div className="status-shield-circle">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <div className="status-text-group">
                    <span className="status-main-title">Open to Software Developer Opportunities</span>
                    <span className="status-sub-desc">On-site • Hybrid • WFH</span>
                  </div>
                </div>
                <div className="status-live-green-badge">
                  <span className="live-dot-green"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


