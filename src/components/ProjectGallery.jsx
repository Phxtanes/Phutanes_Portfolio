// src/components/ProjectGallery.jsx
import { useState, useRef } from "react";
import { getAssetUrl } from "../utils/assets";

export default function ProjectGallery({ project, onOpenLightbox }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageErrorMap, setImageErrorMap] = useState({});
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const screenshots = project.screenshots || [];
  const currentScreenshot = screenshots[currentIndex];
  const hasValidScreenshots = screenshots.length > 0;
  const isCurrentFailed = currentScreenshot && imageErrorMap[currentScreenshot.id];

  const handleNext = (e) => {
    e?.stopPropagation();
    if (screenshots.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (screenshots.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      handleNext();
    } else if (distance < -40) {
      handlePrev();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const handleImageError = (id) => {
    setImageErrorMap((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div
      className="compact-gallery"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Main Screenshot Container (16:9 aspect ratio, 10-12px radius, subtle border) */}
      <div className="compact-screenshot-frame">
        {hasValidScreenshots && !isCurrentFailed ? (
          <div
            className="compact-screenshot-wrapper"
            onClick={() => onOpenLightbox(project, currentIndex)}
            title="คลิกเพื่อขยายดูภาพขนาดใหญ่"
          >
            <img
              src={getAssetUrl(currentScreenshot.path)}
              alt={currentScreenshot.title || project.title}
              loading="lazy"
              onError={() => handleImageError(currentScreenshot.id)}
              className="compact-main-img"
            />
            <div className="compact-expand-pill">
              <i className="bi bi-arrows-fullscreen"></i>
              <span>Enlarge</span>
            </div>
          </div>
        ) : (
          /* Clean 16:9 Fallback System Preview (Minimal Architecture Card) */
          <div className="compact-fallback-frame">
            <div className="compact-fallback-bg" />
            <div className="compact-fallback-body">
              <div className="compact-fallback-badge">
                <i className={`bi ${currentScreenshot?.fallbackIcon || "bi-cpu"}`}></i>
                <span>{project.badge || "System Architecture"}</span>
              </div>
              <h4 className="compact-fallback-name">{project.title}</h4>
              <p className="compact-fallback-company">{project.company} • {project.period}</p>
              <div className="compact-fallback-note">
                <i className="bi bi-shield-lock"></i>
                <span>Enterprise / Production Interface — Protected under NDA</span>
              </div>
            </div>
          </div>
        )}

        {/* Prev / Next controls if multiple screenshots */}
        {hasValidScreenshots && screenshots.length > 1 && !isCurrentFailed && (
          <>
            <button
              className="compact-gallery-arrow prev"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              className="compact-gallery-arrow next"
              onClick={handleNext}
              aria-label="Next image"
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </>
        )}
      </div>

      {/* Compact Thumbnails (underneath main screenshot) */}
      {hasValidScreenshots && screenshots.length > 1 && !isCurrentFailed && (
        <div className="compact-thumbnails-row">
          {screenshots.map((shot, idx) => (
            <button
              key={shot.id}
              className={`compact-thumb-tab ${idx === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`View ${shot.title}`}
            >
              <span className="compact-thumb-dot" />
              <span className="compact-thumb-name">{shot.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
