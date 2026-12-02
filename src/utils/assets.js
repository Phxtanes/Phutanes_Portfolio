// src/utils/assets.js

/**
 * Resolves static asset paths accurately across local dev, preview, subpaths, and GitHub Pages.
 * Handles both relative and base-prefixed URLs.
 */
export function getAssetUrl(path) {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }

  // Strip leading ./ or /
  let cleanPath = path;
  if (cleanPath.startsWith("./")) {
    cleanPath = cleanPath.slice(2);
  } else if (cleanPath.startsWith("/")) {
    cleanPath = cleanPath.slice(1);
  }

  const base = import.meta.env.BASE_URL || "./";
  const prefix = base.endsWith("/") ? base : `${base}/`;
  const encodedPath = cleanPath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `${prefix}${encodedPath}`;
}

/**
 * Fallback error handler for <img> elements to try alternative path resolutions.
 */
export function handleImageError(e, fallbackSrc = null) {
  const img = e.currentTarget;
  if (!img) return;

  const currentSrc = img.src;
  const attempts = parseInt(img.dataset.retryCount || "0", 10);

  if (attempts === 0) {
    img.dataset.retryCount = "1";
    // Try absolute /assets/... or relative assets/...
    if (currentSrc.includes("/assets/")) {
      const assetFile = currentSrc.split("/assets/").pop();
      img.src = `assets/${assetFile}`;
    }
  } else if (attempts === 1 && fallbackSrc) {
    img.dataset.retryCount = "2";
    img.src = getAssetUrl(fallbackSrc);
  }
}
