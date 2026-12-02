// src/App.jsx
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import AboutMe from "./components/AboutMe";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [currentView, setCurrentView] = useState("portfolio");
  const [activeSection, setActiveSection] = useState("hero");
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync with initial URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "resume" || hash === "resume1") {
        setIsResumeModalOpen(true);
      } else if (hash) {
        setTimeout(() => {
          const target = document.getElementById(hash);
          if (target) {
            const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
          }
        }, 100);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Intersection Observer for Scroll-Reveal Animations & Scroll Progress
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // Active Section Spy & Scroll Progress Indicator (6 Core Sections)
    const sections = ["hero", "about", "projects", "experience", "skills", "contact"];
    const handleScroll = () => {
      // Calculate Scroll Progress
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setShowScrollTop(scrollY > 280);

      // Section Spy (when in portfolio view)
      if (currentView === "portfolio") {
        const scrollPosition = scrollY + 120;
        for (const sectionId of sections) {
          const el = document.getElementById(sectionId);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentView]);

  // Unified navigation handler
  const handleNavigate = (view, targetSection = null) => {
    if (view === "resume" || view === "resume1" || view === "resume-page") {
      setIsResumeModalOpen(true);
      return;
    } else {
      setCurrentView("portfolio");
      window.location.hash = targetSection || "hero";

      setTimeout(() => {
        if (targetSection) {
          const target = document.getElementById(targetSection);
          if (target) {
            const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
          }
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 50);
    }
  };

  return (
    <div className="portfolio-app-root">
      {/* 00. Top Reading / Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* 01. Sticky Glassmorphic Navbar */}
      <Navbar
        activeSection={activeSection}
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      <main>
        {/* Main Portfolio — 6 Reorganized Core Sections */}
        {/* 01. Hero */}
        <Hero />

        {/* 02. About Me & Education */}
        <AboutMe />

        {/* 03. Featured Systems & Projects */}
        <Projects />

        {/* 04. Work Experience */}
        <Experience />

        {/* 05. Skills & Technologies */}
        <Skills />

        {/* 06. Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Floating Back-to-Top Button with Circular Progress */}
      {showScrollTop && (
        <button
          className="scroll-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="เลื่อนกลับขึ้นด้านบน"
          title="เลื่อนกลับขึ้นด้านบน"
        >
          <svg className="scroll-progress-ring" viewBox="0 0 36 36">
            <path
              className="scroll-ring-bg"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="scroll-ring-fill"
              strokeDasharray={`${scrollProgress}, 100`}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <i className="bi bi-chevron-up"></i>
        </button>
      )}

      {/* Global Resume PDF Modal */}
      {isResumeModalOpen && (
        <ResumeModal
          onClose={() => setIsResumeModalOpen(false)}
        />
      )}
    </div>
  );
}
