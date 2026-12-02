// src/components/ImageLightbox.jsx
import { useEffect } from "react";

export default function ImageLightbox({
  isOpen,
  images = [],
  currentIndex = 0,
  onClose,
  onNext,
  onPrev,
  projectTitle = "",
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <div className="lightbox-header">
          <div className="lightbox-title-box">
            <span className="lightbox-project-badge">{projectTitle}</span>
            <span className="lightbox-image-counter">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
          <button
            className="lightbox-close-btn"
            onClick={onClose}
            aria-label="ปิดมุมมองขยาย"
            title="ปิด (Esc)"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="lightbox-body">
          {images.length > 1 && (
            <button
              className="lightbox-nav-btn prev"
              onClick={onPrev}
              aria-label="รูปภาพก่อนหน้า"
              title="ก่อนหน้า (←)"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          )}

          <div className="lightbox-image-frame">
            <img
              src={currentImage.path}
              alt={currentImage.title || projectTitle}
              className="lightbox-main-img"
            />
          </div>

          {images.length > 1 && (
            <button
              className="lightbox-nav-btn next"
              onClick={onNext}
              aria-label="รูปภาพถัดไป"
              title="ถัดไป (→)"
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          )}
        </div>

        {/* Footer / Caption */}
        <div className="lightbox-footer">
          <h4 className="lightbox-img-title">{currentImage.title}</h4>
          {currentImage.caption && (
            <p className="lightbox-img-caption">{currentImage.caption}</p>
          )}
        </div>
      </div>
    </div>
  );
}
