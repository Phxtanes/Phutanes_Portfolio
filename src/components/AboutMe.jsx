// src/components/AboutMe.jsx
import { PERSONAL_INFO } from "../data/portfolioData";
import { getAssetUrl, handleImageError } from "../utils/assets";

export default function AboutMe() {
  return (
    <section id="about" className="about-me-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Modern Portrait Frame with Glassmorphism Badges & Social Connect */}
          <div className="about-visual reveal-on-scroll">
            <div className="about-profile-composition">
              {/* Pastel Arch Backdrop & Dots Pattern (matching reference design) */}
              <div className="profile-arch-backdrop">
                <div className="profile-arch-dots"></div>
              </div>

              {/* Main Photo Card */}
              <div className="about-profile-card">
                <div className="about-profile-img-box">
                  <img
                    src={getAssetUrl(PERSONAL_INFO.contact.profileImg)}
                    alt={PERSONAL_INFO.name}
                    onError={(e) => handleImageError(e, PERSONAL_INFO.contact.altProfileImg)}
                  />
                </div>
              </div>
            </div>

            {/* Social Connect Links */}
            <div className="about-socials">
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>

              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="social-btn"
                aria-label="Email Me"
                title="Send Email"
              >
                <i className="bi bi-envelope-fill"></i>
              </a>
            </div>
          </div>

          {/* Right Column: Storytelling & Highlights */}
          <div className="about-content reveal-on-scroll">
            <span className="section-label light">
              <i className="bi bi-person-badge"></i> ABOUT ME
            </span>
            <h2 className="section-title light">
              Developer with Real <span className="about-br-desktop"><br /></span> Enterprise Experience
            </h2>

            <p className="about-story">
              ผมเป็นนิสิตชั้นปีสุดท้าย สาขาวิทยาการคอมพิวเตอร์{" "}
              <strong>มหาวิทยาลัยหอการค้าไทย (UTCC)</strong> ด้วยผลการเรียนสะสม{" "}
              <strong>GPAX 3.52</strong> นอกเหนือจากหลักสูตรในมหาวิทยาลัย ผมได้ก้าวเข้าสู่วงการพัฒนาซอฟต์แวร์ระดับมืออาชีพอย่างจริงจังตั้งแต่ช่วงระหว่างเรียน ผ่านการฝึกงานใน Software House และการพัฒนาระบบจริงร่วมกับองค์กร
            </p>

            <p className="about-story">
              มีประสบการณ์ตรงในการพัฒนาระบบระดับ Production ที่มีความสำคัญสูง (Mission-Critical) ทั้งแพลตฟอร์ม B2B CRM, ระบบสารสนเทศบริการภาครัฐ และแอปพลิเคชันทางการเงิน โดยมีความเชี่ยวชาญในการแปลงความต้องการทางธุรกิจที่ซับซ้อน (Business Workflows) สู่เว็บแอปพลิเคชัน Full-Stack ที่มีโครงสร้างที่เหมาะสม รองรับการขยายตัว และมี UX/UI ที่ใช้งานง่าย
            </p>

            {/* Highlights Grid */}
            <div className="about-highlights-grid">
              <div className="about-highlight-card">
                <i className="bi bi-briefcase-fill"></i>
                <div className="highlight-text">
                  <h5>Software House Experience</h5>
                  <p>ร่วมพัฒนาระบบ Production จริงทั้งระดับองค์กรและภาครัฐ</p>
                </div>
              </div>

              <div className="about-highlight-card">
                <i className="bi bi-mortarboard-fill"></i>
                <div className="highlight-text">
                  <h5>UTCC GPAX 3.52</h5>
                  <p>พื้นฐานทางวิชาการ ทั้งด้าน Algorithms, Databases และ Software Engineering</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
