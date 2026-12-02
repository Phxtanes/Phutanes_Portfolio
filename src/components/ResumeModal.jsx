// src/components/ResumeModal.jsx
import { useState, useEffect, useCallback } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl } from "../utils/assets";

export default function ResumeModal({ onClose }) {
  const pdfUrl = getAssetUrl(PERSONAL_INFO.contact.resumePdf);
  const [isIframeReady, setIsIframeReady] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Smooth exit handler
  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 180);
  }, [isClosing, onClose]);

  // Handle Escape key & body scroll locking with scrollbar width compensation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    // Calculate scrollbar width to prevent page shift behind modal
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    window.addEventListener("keydown", handleKeyDown);

    // Delay mounting iframe until entrance animation finishes smoothly on GPU
    const timer = setTimeout(() => {
      setIsIframeReady(true);
    }, 140);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClose]);

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("resume-modal-backdrop")) {
      handleClose();
    }
  };

  return (
    <div
      className={`resume-modal-backdrop ${isClosing ? "is-closing" : ""}`}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className={`resume-modal-card ${isClosing ? "is-closing" : ""}`}>
        {/* Modal Top Control Bar */}
        <div className="resume-modal-header">
          <div className="resume-modal-title-group">
            <div className="resume-modal-icon">
              <i className="bi bi-file-earmark-pdf-fill"></i>
            </div>
            <div>
              <h3 id="resume-modal-title" className="resume-modal-title">
                Phutanes Trisiri-Resume.pdf
              </h3>
              <span className="resume-modal-subtitle">Curriculum Vitae • Phutanes Trisiri</span>
            </div>
          </div>

          <div className="resume-modal-actions">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-resume-modal-action"
              title="Open in new tab"
            >
              <i className="bi bi-box-arrow-up-right"></i>
              <span className="btn-action-text">Open in Tab</span>
            </a>

            <a
              href={pdfUrl}
              download="Phutanes Trisiri-Resume.pdf"
              className="btn-resume-modal-action btn-resume-modal-primary"
              title="Download Resume PDF"
            >
              <i className="bi bi-download"></i>
              <span className="btn-action-text">Download</span>
            </a>

            <button
              type="button"
              className="btn-resume-modal-close"
              onClick={handleClose}
              aria-label="Close modal"
              title="Close (Esc)"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>

        {/* Modal Body: Embedded PDF with seamless skeleton transition */}
        <div className="resume-modal-body">
          {!isIframeReady && (
            <div className="resume-modal-loader">
              <div className="resume-modal-spinner"></div>
              <span>กำลังเตรียมเอกสารเรซูเม่...</span>
            </div>
          )}

          {isIframeReady && (
            <iframe
              src={`${pdfUrl}#view=FitH`}
              title="Phutanes Trisiri Resume"
              className="resume-modal-iframe"
            />
          )}
        </div>
      </div>
    </div>
  );
}
