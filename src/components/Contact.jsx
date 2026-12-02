// src/components/Contact.jsx
import { useState } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl } from "../utils/assets";

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, fieldName) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  return (
    <section id="contact" className="contact-cta-section contact-section">
      <div className="container">
        <div className="contact-cta-card reveal-on-scroll is-visible">
          <h2 className="contact-cta-heading">LET&apos;S BUILD SOMETHING USEFUL.</h2>
          <p className="contact-cta-sub">
            พร้อมสำหรับการร่วมงานในตำแหน่ง Software Engineer / Full-Stack Developer เพื่อสร้างสรรค์ระบบงานที่มีคุณภาพ
          </p>

          <div className="contact-cta-actions">
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}?subject=Opportunity%20/%20Project%20Inquiry`}
              className="btn-cta-primary"
            >
              <i className="bi bi-envelope-fill"></i>
              <span>Send an Email</span>
            </a>

            <a
              href={getAssetUrl(PERSONAL_INFO.contact.resumePdf)}
              download="Phutanes Trisiri-Resume.pdf"
              className="btn-cta-secondary"
            >
              <i className="bi bi-download"></i>
              <span>Download Resume PDF</span>
            </a>

            {PERSONAL_INFO.contact.phone && (
              <a
                href={`tel:${PERSONAL_INFO.contact.phoneRaw || "0944186852"}`}
                className="btn-cta-ghost"
              >
                <i className="bi bi-telephone-fill"></i>
                <span>{PERSONAL_INFO.contact.phone}</span>
              </a>
            )}
          </div>

          <div className="contact-cta-divider"></div>

          <div className="contact-cta-channels">
            <div className="contact-channel-item-wrapper">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="contact-channel-item"
              >
                <i className="bi bi-envelope"></i>
                <span>{PERSONAL_INFO.contact.email}</span>
              </a>
              <button
                type="button"
                className="btn-copy-chip"
                onClick={() => handleCopy(PERSONAL_INFO.contact.email, "email")}
                title="Copy email to clipboard"
                aria-label="Copy email"
              >
                <i className={`bi ${copiedField === "email" ? "bi-check2 text-success" : "bi-copy"}`} />
                <span className="copy-label">{copiedField === "email" ? "Copied!" : "Copy"}</span>
              </button>
            </div>

            {PERSONAL_INFO.contact.phone && (
              <div className="contact-channel-item-wrapper">
                <a
                  href={`tel:${PERSONAL_INFO.contact.phoneRaw || "0944186852"}`}
                  className="contact-channel-item"
                >
                  <i className="bi bi-telephone"></i>
                  <span>{PERSONAL_INFO.contact.phone}</span>
                </a>
                <button
                  type="button"
                  className="btn-copy-chip"
                  onClick={() => handleCopy(PERSONAL_INFO.contact.phoneRaw || "0944186852", "phone")}
                  title="Copy phone to clipboard"
                  aria-label="Copy phone number"
                >
                  <i className={`bi ${copiedField === "phone" ? "bi-check2 text-success" : "bi-copy"}`} />
                  <span className="copy-label">{copiedField === "phone" ? "Copied!" : "Copy"}</span>
                </button>
              </div>
            )}

            {PERSONAL_INFO.contact.linkedin && (
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <i className="bi bi-linkedin"></i>
                <span>LinkedIn</span>
              </a>
            )}

            {PERSONAL_INFO.contact.github && (
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <i className="bi bi-github"></i>
                <span>GitHub</span>
              </a>
            )}

            {(PERSONAL_INFO.contact.lineUrl || PERSONAL_INFO.contact.lineId) && (
              <a
                href={PERSONAL_INFO.contact.lineUrl || `https://line.me/ti/p/~${PERSONAL_INFO.contact.lineId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                </svg>
                <span>LINE</span>
              </a>
            )}

            <span className="contact-channel-item">
              <i className="bi bi-geo-alt"></i>
              <span>{PERSONAL_INFO.contact.location || "Bangkok, Thailand"}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
