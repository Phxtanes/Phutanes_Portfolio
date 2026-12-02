// src/utils/techIcons.js
import { getAssetUrl } from "./assets";

const TECH_IMAGE_MAP = {
  "react": "assets/react-icon.png",
  "react.js": "assets/react-icon.png",
  "vue.js": "assets/vue-icon.png",
  "vue 3": "assets/vue-icon.png",
  "vue": "assets/vue-icon.png",
  "nuxt 3": "assets/nuxt-icon.svg",
  "nuxt.js": "assets/nuxt-icon.svg",
  "nuxt": "assets/nuxt-icon.svg",
  "next.js": "assets/nextjs-icon.svg",
  "nextjs": "assets/nextjs-icon.svg",
  "next": "assets/nextjs-icon.svg",
  "typescript": "assets/typescript-icon.svg",
  "javascript": "assets/javascript-icon.webp",
  "javascript (es6+)": "assets/javascript-icon.webp",
  "js": "assets/javascript-icon.webp",
  "tailwindcss": "assets/tailwind-icon.svg",
  "tailwind css": "assets/tailwind-icon.svg",
  "tailwind": "assets/tailwind-icon.svg",
  "bootstrap": "assets/bootstrap-icon.svg",
  "node.js": "assets/node-icon.png",
  "nodejs": "assets/node-icon.png",
  "node": "assets/node-icon.png",
  "express.js": "assets/express-icon.svg",
  "express": "assets/express-icon.svg",
  "lumen (laravel)": "assets/laravel-icon.svg",
  "php (lumen)": "assets/laravel-icon.svg",
  "lumen / laravel": "assets/laravel-icon.svg",
  "laravel": "assets/laravel-icon.svg",
  "lumen": "assets/laravel-icon.svg",
  "lumen api": "assets/laravel-icon.svg",
  "spring boot": "assets/springboot-icon.png",
  "springboot": "assets/springboot-icon.png",
  "java spring boot": "assets/springboot-icon.png",
  "java": "assets/springboot-icon.png",
  "php": "assets/php-icon.png",
  "mysql": "assets/sql-logo.svg",
  "sql server": "assets/sql-icon.png",
  "sql": "assets/sql-logo.svg",
  "mongodb": "assets/mongodb-icon.png",
  "sequelize": "assets/node-icon.png",
  "docker": "assets/docker-icon.png",
  "gitlab ci/cd": "assets/gitlab-icon.svg",
  "gitlab": "assets/gitlab-icon.svg",
  "git": "assets/git-icon.png",
  "azure ad": "assets/azure-icon.svg",
  "azure": "assets/azure-icon.svg",
  "milvus": "assets/milvus-icon.svg",
  "milvus (rag)": "assets/milvus-icon.svg",
  "figma": "assets/figma-icon.svg",
  "postman": "assets/postman-icon.svg",
  "supabase": "assets/supabase-icon.svg",
  "supabase / postgresql": "assets/supabase-icon.svg",
  "supabase (postgresql)": "assets/supabase-icon.svg",
  "postgresql": "assets/sql-logo.svg",
  "linux": "assets/linux-icon.svg",
  "nginx": "assets/nginx-icon.svg",
  "pm2": "assets/pm2-icon.svg",
  "html5": "assets/html-icon.webp",
  "html": "assets/html-icon.webp",
  "css3": "assets/css-icon.webp",
  "css": "assets/css-icon.webp",
  "css modules": "assets/css-icon.webp",
  "nuxt 3 (vue 3 composition api)": "assets/nuxt-icon.svg",
  "node.js / express.js rest api": "assets/express-icon.svg",
  "docker & docker compose": "assets/docker-icon.png",
};

const TECH_BI_ICON_MAP = {
  "gemini ai": "bi-stars",
  "hermes 3": "bi-cpu",
  "hermes agent": "bi-cpu",
  "openrouter api": "bi-robot",
  "openrouter": "bi-robot",
  "rag": "bi-diagram-3-fill",
  "ai & rag": "bi-stars",
  "google gemini ai": "bi-stars",
  "google gemini ai (@google/genai)": "bi-stars",
  "gemini": "bi-stars",
  "ai matching": "bi-stars",
  "line messaging api": "bi-chat-dots-fill",
  "line messaging api & flex message": "bi-chat-dots-fill",
  "line flex message": "bi-chat-dots-fill",
  "line oa": "bi-chat-dots-fill",
  "line oa api": "bi-chat-dots-fill",
  "line api": "bi-chat-dots-fill",
  "line": "bi-chat-dots-fill",
  "pinia state management": "bi-layers-fill",
  "pinia": "bi-layers-fill",
  "chart.js / day.js": "bi-graph-up-arrow",
  "day.js": "bi-calendar-date",
  "axios": "bi-arrow-left-right",
  "rest api": "bi-arrow-left-right",
  "rest apis": "bi-arrow-left-right",
  "c#": "bi-code-slash",
  "data structures": "bi-diagram-3-fill",
  "oop": "bi-boxes",
  "system analysis": "bi-cpu",
  "query tuning": "bi-speedometer2",
  "workflow automation": "bi-diagram-3-fill",
  "audit trails": "bi-shield-check",
  "role-based access": "bi-person-lock",
  "design systems": "bi-palette",
  "usability testing": "bi-person-check",
  "wireframing": "bi-layout-text-window-reverse",
  "webcam kyc api": "bi-camera-video",
  "chart.js": "bi-graph-up-arrow",
  "csv export": "bi-file-earmark-spreadsheet",
  "unreal engine 5": "bi-controller",
  "blender": "bi-badge-3d",
  "c++": "bi-code-slash",
  "3d modeling": "bi-box-seam",
  "ai behavior tree": "bi-robot",
};

/**
 * Returns an image asset URL for a given tech name, or null if none mapped.
 */
export function getTechImageUrl(techName) {
  if (!techName) return null;
  const key = techName.toLowerCase().trim();
  const rawPath = TECH_IMAGE_MAP[key];
  return rawPath ? getAssetUrl(rawPath) : null;
}

/**
 * Returns a Bootstrap icon class for a given tech name, or a default code icon.
 */
export function getTechIconClass(techName) {
  if (!techName) return "bi-code-slash";
  const key = techName.toLowerCase().trim();
  return TECH_BI_ICON_MAP[key] || "bi-code-slash";
}

/**
 * Full icon data resolver
 */
export function resolveTechIcon(techName) {
  const imgUrl = getTechImageUrl(techName);
  if (imgUrl) {
    return { type: "image", src: imgUrl, name: techName };
  }
  return {
    type: "icon",
    iconClass: getTechIconClass(techName),
    name: techName,
  };
}
