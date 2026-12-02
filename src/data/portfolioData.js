// src/data/portfolioData.js
// Comprehensive single source of truth for Phutanes Trisiri's Portfolio & Professional Resume
// Aligned with the latest Resume (Phutanes Trisiri-Resume.pdf)

export const PERSONAL_INFO = {
  name: "Phutanes Trisiri",
  nickname: "Phutanes",
  role: "Software Developer | Full-Stack Developer",
  tagline: "I Build Software That Makes Work Easier.",
  subTagline:
    "Building practical web applications that simplify workflows, solve everyday problems, and help teams work more efficiently.",
  resumeSummary:
    "Software Developer with hands-on experience developing enterprise CRM platforms, government compliance portals, and internal business systems. Proven track record across frontend, backend, relational & vector databases, AI/RAG integration, and automated CI/CD pipelines.",
  education: {
    degree: "Bachelor of Science Program in Computer Science",
    faculty: "Science and Technology",
    university: "University of the Thai Chamber of Commerce (UTCC)",
    gpax: "3.52",
    period: "2022 – 2026",
    status: "Graduated (Second-Class Honors)",
  },
  contact: {
    email: "phutanes.tri@gmail.com",
    phone: "094-418-6852",
    phoneRaw: "0944186852",
    location: "Bangkok, Thailand",
    workType: "On-site, Hybrid & WFH",
    github: "https://github.com/Phxtanes",
    linkedin: "https://www.linkedin.com/in/phutanes-trisiri-92a552388/",
    website: "https://phxtanes.github.io/Phutanes_Portfolio/",
    lineId: "_phutanes_",
    lineUrl: "https://line.me/ti/p/~_phutanes_",
    instagram: "https://instagram.com/phxtanes_",
    instagramHandle: "phxtanes_",
    resumePdf: "assets/Phutanes Trisiri-Resume.pdf",
    profileImg: "assets/Phutanes_Profile.jpg",
    altProfileImg: "assets/Profile-Phutanes.png",
  },
  highlights: [
    { label: "Full-Stack Development", icon: "bi-layers-half" },
    { label: "Business Applications", icon: "bi-briefcase-fill" },
    { label: "AI Integration", icon: "bi-stars" },
  ],
  stats: [
    { label: "Featured Projects", labelLine1: "4 Featured", labelLine2: "Projects", value: "4", icon: "bi-folder2" },
    { label: "Qonnect (SCG Group)", labelLine1: "Qonnect", labelLine2: "(SCG Group)", value: "SCG", icon: "bi-building" },
    { label: "UTCC Honors GPAX 3.52", labelLine1: "UTCC Honors", labelLine2: "GPAX 3.52", value: "3.52", icon: "bi-award" },
  ],
};

export const WHAT_I_DO = [
  {
    id: "fullstack-dev",
    title: "Full-Stack Web Apps",
    description:
      "พัฒนาเว็บแอปและระบบภายในองค์กรให้ใช้งานง่าย ตอบสนองไว และตรงกับกระบวนการทำงานจริง",
    icon: "bi-globe2",
    tags: ["Nuxt 3", "Vue 3", "React", "Tailwind CSS"],
  },
  {
    id: "backend-db",
    title: "Backend, APIs & Databases",
    description:
      "ออกแบบ RESTful API, ระบบสิทธิ์ (RBAC) และโครงสร้างฐานข้อมูลที่แม่นยำ รองรับข้อมูลได้เสถียร",
    icon: "bi-hdd-network",
    tags: ["Node.js", "Express.js", "PHP (Lumen)", "MySQL", "Milvus"],
  },
  {
    id: "ai-integration",
    title: "AI, RAG & LINE OA",
    description:
      "เชื่อมต่อ AI/RAG เพื่อสืบค้นข้อมูลองค์กร และพัฒนา LINE OA Chatbot ช่วยตอบคำถามและส่งต่องาน",
    icon: "bi-stars",
    tags: ["Hermes Agent", "RAG", "OpenRouter API", "LINE OA"],
  },
  {
    id: "devops-cicd",
    title: "CI/CD & Deployment",
    description:
      "วาง Pipeline อัตโนมัติด้วย Docker และ GitLab CI/CD เพื่อให้การอัปเดตและส่งมอบระบบราบรื่น",
    icon: "bi-gear-wide-connected",
    tags: ["Docker", "GitLab CI/CD", "Git", "Figma"],
  },
];

/**
 * 4 Core Projects according to the latest Resume
 */
export const PROJECTS_DATA = [
  // 1) Qonnect CRM (Funnel Sai MU)
  {
    id: "qonnect-crm",
    title: "Qonnect CRM (Funnel Sai MU)",
    headerTitle: "Qonnect CRM (ระบบบริหารความสัมพันธ์ลูกค้าและยอดขาย)",
    headerMeta: "Enterprise CRM & SaaS • Qonnect (SCG Group)",
    storyHeadline: "ระบบจัดการโอกาสทางการขาย (Sales Pipeline) และ Business Automation ครบวงจร",
    storyDescription:
      "ระบบ CRM และ Sales Pipeline สำหรับบริหารงานขายระดับองค์กร เกิดขึ้นเพื่อแก้ปัญหาข้อมูลการขายที่กระจัดกระจายและติดตามดีลได้ยาก ระบบนี้ช่วยรวมศูนย์ข้อมูลลูกค้า มีแดชบอร์ดดูสถานะการขายแบบเรียลไทม์ และเชื่อมต่อ AI RAG (Hermes 3 + Milvus) กับ LINE OA ทำให้ทีมขายสืบค้นข้อมูลสินค้าและโปรโมชั่นได้ทันทีโดยไม่ต้องค้นหาเอง ช่วยลดขั้นตอนที่ซ้ำซ้อน และเพิ่มความเร็วในการปิดการขายได้อย่างชัดเจน",
    caption: "ภาพจากระบบงานจริง • สถาปัตยกรรมระบบ Enterprise CRM",
    actionLinkText: "ขยายดูภาพสถาปัตยกรรมระบบ ↗",
    company: "Qonnect (SCG Group)",
    organization: "BIIC Co., Ltd.",
    position: "Software Developer",
    role: "Software Developer",
    period: "Jan 2026 – Present",
    employment: "Internship: Jan – Apr 2026 | Contract Extension: May – Dec 2026",
    projectType: "Enterprise CRM & SaaS",
    badge: "Enterprise / SCG Group",
    accentColor: "#1a46a0",
    overview:
      "Enterprise CRM and Sales Opportunity Management platform designed to support business workflows across the sales lifecycle.",
    description:
      "แพลตฟอร์มบริหารความสัมพันธ์ลูกค้าและจัดการโอกาสทางการขายระดับองค์กร (Enterprise CRM & Sales Pipeline) ออกแบบเพื่อรองรับขั้นตอนการขายของธุรกิจอย่างเป็นระบบ ตั้งแต่การสร้าง Lead, การติดตาม Sales Opportunity, การออกใบเสนอราคา ไปจนถึงการวิเคราะห์ยอดขาย พร้อมผสานเทคโนโลยี AI และ LINE OA",
    responsibilities: [
      "Full-Stack Web Development using Nuxt 3, Vue 3, Express.js, and MySQL to manage the full sales lifecycle.",
      "CRM & Sales Opportunity Management: role-based access control (Azure AD / MSAL) and business workflow automation.",
      "Sales Dashboard & Business Automation: real-time pipeline visualization, deal velocity tracking, and automated revenue KPI reporting.",
      "AI & RAG Integration: LLM-powered Retrieval-Augmented Generation using Hermes 3, OpenRouter API, and Milvus vector search for intelligent enterprise data retrieval.",
      "LINE OA Integration: conversational webhook handling, interactive Flex Messages, and seamless human handoff workflows.",
      "CI/CD & Deployment: automated testing, container build, and deployment pipelines using GitLab CI/CD and Docker Compose.",
    ],
    tech: ["Nuxt 3", "Vue 3", "Express.js", "MySQL", "Docker", "GitLab CI/CD", "Milvus", "Hermes 3", "LINE OA"],
    screenshots: [
      {
        id: "qonnect-1",
        title: "Enterprise Sales Opportunity Pipeline",
        caption: "Sales Opportunity & Revenue Forecasting Management",
        path: "images/projects/qonnect/dashboard.webp",
        fallbackIcon: "bi-diagram-3-fill",
        fallbackType: "crm",
      },
      {
        id: "qonnect-2",
        title: "AI Knowledge Ingestion & RAG Assistant",
        caption: "Hermes 3 & Milvus Vector Database Search Integration",
        path: "images/projects/qonnect/overview.webp",
        fallbackIcon: "bi-stars",
        fallbackType: "ai",
      },
    ],
  },

  // 2) Disabled Persons Employment Report Submission System
  {
    id: "disabled-employment-system",
    title: "Disabled Persons Employment Report Submission System",
    headerTitle: "ระบบยื่นรายงานการจ้างงานคนพิการ (ม.33 & ม.35)",
    headerMeta: "ระบบบริการภาครัฐ • กระทรวงการพัฒนาสังคมฯ (พม.)",
    storyHeadline: "ระบบบริการภาครัฐสำหรับสถานประกอบการและนิติบุคคลทั่วประเทศ",
    storyDescription:
      "เว็บพอร์ทัลบริการภาครัฐที่เปลี่ยนขั้นตอนการยื่นรายงานการจ้างงานคนพิการ (ม.33 & ม.35) จากเอกสารกระดาษมาเป็นระบบออนไลน์ เพื่อช่วยลดภาระของบริษัททั่วประเทศที่ไม่ต้องเดินทางมายื่นเอกสารด้วยตัวเอง โดยออกแบบระบบให้กรอกข้อมูลเป็นลำดับขั้นตอน (Step-by-Step) มีระบบตรวจสอบเลขนิติบุคคล 13 หลักอัตโนมัติ และลากไฟล์หลักฐานมาวางได้ทันที ช่วยให้สถานประกอบการยื่นเรื่องได้สะดวกรวดเร็ว และเจ้าหน้าที่ตรวจสอบความถูกต้องได้ง่ายขึ้นกว่าเดิม",
    caption: "ภาพจากระบบบริการภาครัฐ • พอร์ทัลการยื่นรายงานและตรวจสอบเอกสาร",
    actionLinkText: "ขยายดูหน้าจอระบบ ↗",
    company: "MG Solution",
    organization: "MG Solution",
    position: "UX/UI Designer & Full-Stack Developer",
    role: "UX/UI Designer & Full-Stack Developer",
    period: "May 2024 – Sep 2025",
    employment: "Project Engagement",
    projectType: "Government",
    badge: "Government Application",
    accentColor: "#0284c7",
    overview:
      "A government web application for managing employment reporting and registration workflows.",
    description:
      "ระบบบริการภาครัฐสำหรับสถานประกอบการและนิติบุคคลทั่วประเทศ เพื่อยื่นรายงานการปฏิบัติตามกฎหมายการจ้างงานคนพิการ (มาตรา 33 และ 35) ช่วยเปลี่ยนกระบวนการยื่นเอกสารกระดาษให้เป็นระบบดิจิทัลแบบ Step-by-Step พร้อมระบบตรวจสอบความถูกต้องและออกเอกสารรับรอง",
    responsibilities: [
      "UX/UI Design: gathered client requirements and designed user-friendly interfaces and multi-step workflows on Figma.",
      "Frontend Development: built responsive web portal with Vue.js, dynamic stepper forms, and client-side validation.",
      "Backend Development: developed high-performance RESTful APIs using PHP (Lumen) with secure MySQL database transactions.",
      "Requirements Analysis: analyzed government compliance regulations (Sections 33 & 35) and converted to technical specifications.",
      "API Integration: integrated 13-digit juristic identification lookup for instant enterprise data verification.",
      "Registration & Verification Workflows: implemented drag-and-drop evidence file uploads and employer verification.",
    ],
    tech: ["Vue.js", "PHP (Lumen)", "MySQL", "RESTful APIs", "Figma", "Tailwind CSS"],
    screenshots: [
      {
        id: "disabled-1",
        title: "Government Compliance Portal",
        caption: "13-Digit Juristic Verification & Step-by-Step Report Submission",
        path: "images/projects/disabled-employment/overview.webp",
        fallbackIcon: "bi-shield-check",
        fallbackType: "government",
      },
      {
        id: "disabled-2",
        title: "Drag-and-Drop Document Verification",
        caption: "Secure Evidence Upload & Employer Review Interface",
        path: "images/projects/disabled-employment/dashboard.webp",
        fallbackIcon: "bi-cloud-arrow-up-fill",
        fallbackType: "government",
      },
    ],
  },

  // 3) Gold Pawn System
  {
    id: "gold-pawn-system",
    title: "Gold Pawn System",
    headerTitle: "ระบบบริหารงานร้านทองและรับจำนำ (Gold Pawn POS)",
    headerMeta: "FinTech Operations • ระบบบริหารงานเคาน์เตอร์ POS",
    storyHeadline: "จัดการงานเคาน์เตอร์ คำนวณราคาทองและดอกเบี้ยอัตโนมัติ",
    storyDescription:
      "ระบบเคาน์เตอร์ POS สำหรับร้านรับจำนำทอง สร้างขึ้นมาเพื่อแทนที่การจดบันทึกและคำนวณด้วยมือที่เสี่ยงต่อความผิดพลาด ระบบจะช่วยคำนวณราคารับจำนำตามความบริสุทธิ์และน้ำหนักทองแบบเรียลไทม์ พร้อมคิดดอกเบี้ยตามงวดให้อัตโนมัติ รวมถึงมีระบบถ่ายภาพลูกค้า (KYC) ผ่านเว็บแคมและพิมพ์ตั๋วจำนำบาร์โค้ด ช่วยให้พนักงานบริการหน้าร้านได้ไวขึ้น ลดข้อผิดพลาดเรื่องตัวเลขให้เป็นศูนย์ และตรวจสอบย้อนหลังได้อย่างโปร่งใส",
    caption: "ภาพจากระบบเคาน์เตอร์ POS • ระบบจำนำและคำนวณดอกเบี้ย",
    actionLinkText: "ขยายดูหน้าจอระบบ ↗",
    company: "MG Solution",
    organization: "MG Solution",
    position: "UX/UI Designer & Frontend Developer",
    role: "UX/UI Designer & Frontend Developer",
    period: "Apr 2024 – Dec 2024",
    employment: "Private Sector Client Project",
    projectType: "Private Sector",
    badge: "FinTech Operations",
    accentColor: "#d97706",
    overview:
      "A web application supporting gold pawn business operations and internal management workflows.",
    description:
      "เว็บแอปพลิเคชันสำหรับบริหารงานเคาน์เตอร์ของร้านรับจำนำทอง ช่วยคำนวณราคารับจำนำตามความบริสุทธิ์และน้ำหนักทอง คำนวณตารางดอกเบี้ยตามงวดอัตโนมัติ ออกตั๋วจำนำพร้อมบาร์โค้ด และถ่ายภาพยืนยันตัวตนลูกค้า (KYC) ผ่านกล้องเว็บแคม",
    responsibilities: [
      "UX/UI Design: created intuitive point-of-sale interface and design system in Figma to minimize operator errors.",
      "Frontend Development: developed interactive counter interface with Vue.js for high-speed operation.",
      "Workflow Design: structured end-to-end pawn appraisal, ticket printing, renewal, and redemption workflows.",
      "API Integration: integrated RESTful APIs for real-time transaction recording and database persistence.",
      "File Upload & Data Validation: implemented webcam customer KYC verification, drag-and-drop document uploads, and dynamic interest calculation.",
    ],
    tech: ["Vue.js", "RESTful APIs", "Figma", "Tailwind CSS", "JavaScript"],
    screenshots: [
      {
        id: "gold-1",
        title: "Gold Pawn Counter Operations",
        caption: "Real-time Gold Valuation & Dynamic Interest Schedule Calculator",
        path: "images/projects/gold-pawn/dashboard.webp",
        fallbackIcon: "bi-cash-coin",
        fallbackType: "fintech",
      },
      {
        id: "gold-2",
        title: "Webcam KYC & Ticket Generation",
        caption: "Identity Verification & Barcode Pawn Ticket Management",
        path: "images/projects/gold-pawn/overview.webp",
        fallbackIcon: "bi-camera-video-fill",
        fallbackType: "fintech",
      },
    ],
  },

  // 4) UTCC Lost & Found System
  {
    id: "utcc-lost-found",
    title: "UTCC Lost & Found System",
    headerTitle: "ระบบจัดการของหาย มหาวิทยาลัยหอการค้าไทย (UTCC Lost & Found)",
    headerMeta: "University System • กองการศึกษาและกิจการนักศึกษา มกค.",
    storyHeadline: "รวมศูนย์ข้อมูลของหาย เชื่อมต่อ AI วิเคราะห์จับคู่และแจ้งเตือนผ่าน LINE OA",
    storyDescription:
      "ระบบรวมศูนย์จัดการของหายและ Staff Portal สำหรับดูแลตู้ล็อกเกอร์ในมหาวิทยาลัย พัฒนาขึ้นมาเพื่อแก้ปัญหาของหายตกค้างสะสมและตามหาเจ้าของยาก โดยผสาน AI (Google Gemini) เข้ามาช่วยวิเคราะห์และจับคู่ลักษณะของหายกับคำขอรับคืนอัตโนมัติ เมื่อมีของที่ตรงกัน ระบบจะแจ้งเตือนเข้า LINE ของนักศึกษาทันที ช่วยให้เจ้าหน้าที่จัดการสต็อกของหายได้เป็นระเบียบ และส่งของคืนถึงมือนักศึกษาได้เร็วขึ้นอย่างเห็นได้ชัด",
    caption: "ภาพจากระบบงานจริง • พอร์ทัลเจ้าหน้าที่และการแจ้งเตือนอัตโนมัติ",
    actionLinkText: "ขยายดูหน้าจอระบบ ↗",
    company: "UTCC Student Affairs Office",
    organization: "University of the Thai Chamber of Commerce",
    position: "UX/UI Designer & Full-Stack Developer",
    role: "UX/UI Designer & Full-Stack Developer",
    period: "May 2024 – Sep 2025",
    employment: "University Capstone / Campus System",
    projectType: "University Project",
    badge: "University Project",
    accentColor: "#2563eb",
    overview:
      "A web application developed for the university's Student Affairs Office to manage lost-and-found items and support item tracking and verification.",
    description:
      "ระบบบริหารจัดการของหายและทรัพย์สินตกหล่นแบบครบวงจรสำหรับมหาวิทยาลัยหอการค้าไทย (UTCC) พัฒนาเพื่อรวมศูนย์ข้อมูลของกองการศึกษาและกิจการนักศึกษา ผสานผู้ช่วย AI วิเคราะห์จับคู่ของหาย (Google Gemini AI) และแจ้งเตือนผ่าน LINE Official Account",
    responsibilities: [
      "UX/UI Design: designed modern Staff-Only Portal and student interfaces in Figma with Tailwind CSS.",
      "Full-Stack Development: built Staff-Only Portal with Nuxt 3 & Vue 3 and backend REST APIs with Node.js & Express.js.",
      "Staff Management: implemented role-based permissions (ADMIN / STAFF), locker grid management, and approval workflows.",
      "Lost Item Tracking: built database schema on Supabase (PostgreSQL) and automated AI Smart Matching with Google Gemini.",
      "Item Verification: created claim verification procedures, audit logs, and instant student push notifications via LINE OA.",
    ],
    tech: ["Nuxt 3", "Vue 3", "Node.js", "Express.js", "Supabase", "Gemini AI", "LINE OA", "Docker"],
    screenshots: [
      {
        id: "utcc-1",
        title: "UTCC Lost & Found Staff Portal",
        caption: "Locker Grid Management & Real-time Item Intake Dashboard",
        path: "images/projects/utcc-lost-found/dashboard.webp",
        fallbackIcon: "bi-box-seam-fill",
        fallbackType: "university",
      },
      {
        id: "utcc-2",
        title: "AI Smart Matching & LINE Notification",
        caption: "Google Gemini Semantic Matching & LINE OA Flex Messages",
        path: "images/projects/utcc-lost-found/overview.webp",
        fallbackIcon: "bi-stars",
        fallbackType: "ai",
      },
    ],
  },
];

/**
 * Professional Work Experience aligned directly with Resume (Compact Timeline)
 */
export const EXPERIENCE_DATA = [
  {
    id: "qonnect",
    role: "Software Developer",
    company: "Qonnect (SCG Group)",
    period: "Jan 2026 – Present",
    employmentDetail: "Internship (Jan–Apr 2026) → Contract Extension (May–Dec 2026)",
    project: "Enterprise CRM & Sales Automation Platform",
    projectType: "Enterprise CRM",
    summary:
      "พัฒนา Full-Stack CRM, Sales Dashboard และระบบอัตโนมัติเพื่อรองรับกระบวนการทำงานจริงขององค์กร",
  },
  {
    id: "mg-solution-gov",
    role: "UX/UI Designer & Full-Stack Developer",
    company: "MG Solution",
    period: "May 2024 – Sep 2025",
    project: "Disabled Persons Employment Report Submission System",
    projectType: "Government Project",
    summary:
      "ร่วมออกแบบและพัฒนาระบบรายงานการจ้างงานคนพิการ ด้วย Vue.js และ PHP (Lumen)",
  },
  {
    id: "mg-solution-pawn",
    role: "UX/UI Designer & Frontend Developer",
    company: "MG Solution",
    period: "Apr 2024 – Dec 2024",
    project: "Gold Pawn System",
    projectType: "Private Sector",
    summary:
      "ออกแบบและพัฒนาหน้าจอระบบ Gold Pawn ด้วย Vue.js และเชื่อมต่อ REST APIs",
  },
];

/**
 * Categorized Skills according to Resume & Guidelines (5 Clean Categories)
 */
export const SKILLS_DATA = {
  categories: [
    {
      id: "frontend",
      title: "Frontend Development",
      shortDesc: "Reactive frameworks, component architecture, and responsive design systems",
      skills: [
        { name: "Nuxt 3", icon: "assets/nuxt-icon.svg" },
        { name: "Vue 3", icon: "assets/vue-icon.png" },
        { name: "React", icon: "assets/react-icon.png" },
        { name: "TypeScript", icon: "assets/typescript-icon.svg" },
        { name: "JavaScript", icon: "assets/javascript-icon.webp" },
        { name: "Tailwind CSS", icon: "assets/tailwind-icon.svg" },
        { name: "Bootstrap", icon: "assets/bootstrap-icon.svg" },
        { name: "HTML5", icon: "assets/html-icon.webp" },
        { name: "CSS3", icon: "assets/css-icon.webp" },
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      shortDesc: "Scalable server architectures, RESTful APIs, and business workflows",
      skills: [
        { name: "Node.js", icon: "assets/node-icon.png" },
        { name: "Express.js", icon: "assets/express-icon.svg" },
        { name: "PHP", icon: "assets/php-icon.png" },
        { name: "Lumen", icon: "assets/laravel-icon.svg" },
        { name: "Spring Boot", icon: "assets/springboot-icon.png" },
      ],
    },
    {
      id: "database",
      title: "Databases",
      shortDesc: "Relational schema design, NoSQL document stores, and vector embeddings",
      skills: [
        { name: "MySQL", icon: "assets/sql-logo.svg" },
        { name: "Supabase", icon: "assets/supabase-icon.svg" },
        { name: "MongoDB", icon: "assets/mongodb-icon.png" },
        { name: "SQL Server", icon: "assets/sql-icon.png" },
        { name: "Milvus", icon: "assets/milvus-icon.svg" },
      ],
    },
    {
      id: "ai-integration",
      title: "AI & Integrations",
      shortDesc: "LLM integration, vector retrieval (RAG), and enterprise communication channels",
      skills: [
        { name: "Hermes 3", icon: "assets/milvus-icon.svg", fallbackBiIcon: "bi-cpu" },
        { name: "RAG", icon: "assets/milvus-icon.svg", fallbackBiIcon: "bi-diagram-3-fill" },
        { name: "OpenRouter API", fallbackBiIcon: "bi-robot" },
        { name: "LINE OA", fallbackBiIcon: "bi-chat-dots-fill" },
        { name: "Azure AD", icon: "assets/azure-icon.svg" },
      ],
    },
    {
      id: "devops-tools",
      title: "DevOps & Tools",
      shortDesc: "Containerization, automated deployment pipelines, and design handoff",
      skills: [
        { name: "Docker", icon: "assets/docker-icon.png" },
        { name: "GitLab CI/CD", icon: "assets/gitlab-icon.svg" },
        { name: "Git", icon: "assets/git-icon.png" },
        { name: "Linux", icon: "assets/linux-icon.svg" },
        { name: "Nginx", icon: "assets/nginx-icon.svg" },
        { name: "PM2", icon: "assets/pm2-icon.svg" },
        { name: "Postman", icon: "assets/postman-icon.svg" },
        { name: "Figma", icon: "assets/figma-icon.svg" },
      ],
    },
  ],
  prominentTech: [
    { name: "Nuxt 3", icon: "assets/nuxt-icon.svg", category: "Frontend", color: "#00DC82" },
    { name: "Vue 3", icon: "assets/vue-icon.png", category: "Frontend", color: "#42B883" },
    { name: "React", icon: "assets/react-icon.png", category: "Frontend", color: "#61DAFB" },
    { name: "TypeScript", icon: "assets/typescript-icon.svg", category: "Frontend", color: "#3178C6" },
    { name: "JavaScript", icon: "assets/javascript-icon.webp", category: "Frontend", color: "#F7DF1E" },
    { name: "Tailwind CSS", icon: "assets/tailwind-icon.svg", category: "Frontend", color: "#38BDF8" },
    { name: "Bootstrap", icon: "assets/bootstrap-icon.svg", category: "Frontend", color: "#7952B3" },
    { name: "Node.js", icon: "assets/node-icon.png", category: "Backend", color: "#339933" },
    { name: "Express.js", icon: "assets/express-icon.svg", category: "Backend", color: "#18181B" },
    { name: "PHP", icon: "assets/php-icon.png", category: "Backend", color: "#777BB4" },
    { name: "Lumen", icon: "assets/laravel-icon.svg", category: "Backend", color: "#FF2D20" },
    { name: "Spring Boot", icon: "assets/springboot-icon.png", category: "Backend", color: "#6DB33F" },
    { name: "MySQL", icon: "assets/sql-logo.svg", category: "Database", color: "#4479A1" },
    { name: "Supabase", icon: "assets/supabase-icon.svg", category: "Database", color: "#3ECF8E" },
    { name: "MongoDB", icon: "assets/mongodb-icon.png", category: "Database", color: "#47A248" },
    { name: "SQL Server", icon: "assets/sql-icon.png", category: "Database", color: "#CC292B" },
    { name: "Milvus", icon: "assets/milvus-icon.svg", category: "Database", color: "#00A1EA" },
    { name: "Docker", icon: "assets/docker-icon.png", category: "DevOps", color: "#2496ED" },
    { name: "GitLab CI/CD", icon: "assets/gitlab-icon.svg", category: "DevOps", color: "#FC6D26" },
    { name: "Git", icon: "assets/git-icon.png", category: "DevOps", color: "#F05032" },
    { name: "Linux", icon: "assets/linux-icon.svg", category: "DevOps", color: "#FCC624" },
    { name: "Nginx", icon: "assets/nginx-icon.svg", category: "DevOps", color: "#009639" },
    { name: "PM2", icon: "assets/pm2-icon.svg", category: "DevOps", color: "#2B037A" },
    { name: "Postman", icon: "assets/postman-icon.svg", category: "DevOps", color: "#FF6C37" },
    { name: "Figma", icon: "assets/figma-icon.svg", category: "DevOps", color: "#F24E1E" },
  ],
};

export const DEVELOPMENT_PROCESS = [
  {
    step: "01",
    phase: "REQUIREMENT",
    title: "วิเคราะห์ความต้องการทางธุรกิจ",
    desc: "รับฟังโจทย์จากผู้มีส่วนได้ส่วนเสีย วิเคราะห์กระบวนการทำงานจริง (Business Workflow) และวางขอบเขตระบบอย่างชัดเจน",
    icon: "bi-search",
  },
  {
    step: "02",
    phase: "UX / UI",
    title: "ออกแบบ Workflow & Prototype",
    desc: "ออกแบบ User Flow, Wireframes และจัดทำ Interactive High-Fidelity Prototype บน Figma เพื่อความสะดวกในการใช้งานและลดข้อผิดพลาด",
    icon: "bi-bezier2",
  },
  {
    step: "03",
    phase: "ARCHITECTURE",
    title: "วางโครงสร้างระบบและฐานข้อมูล",
    desc: "ออกแบบ Relational Database Schema, ER Diagrams, API Specifications และ Security Scopes เพื่อความเสถียรและปลอดภัย",
    icon: "bi-clipboard-data",
  },
  {
    step: "04",
    phase: "DEVELOP",
    title: "พัฒนา Full-Stack Application",
    desc: "เขียนโค้ดแบบ Clean & Modular ทั้งส่วน Frontend ที่ตอบสนองรวดเร็ว และ Backend RESTful API ที่รองรับการทำงานหนักได้อย่างมั่นคง",
    icon: "bi-code-slash",
  },
  {
    step: "05",
    phase: "INTEGRATE",
    title: "เชื่อมต่อ AI, RAG & Third-Party APIs",
    desc: "ผสานระบบ Vector Search (Milvus), โมเดลภาษา LLM (Hermes 3 / Gemini), LINE OA Webhooks และ Enterprise Authentication",
    icon: "bi-stars",
  },
  {
    step: "06",
    phase: "DELIVER",
    title: "ทดสอบและ Deploy ด้วย CI/CD",
    desc: "สร้าง Docker Container, กำหนด Automated Pipeline บน GitLab CI/CD และติดตั้งขึ้นสู่ Production อย่างราบรื่น",
    icon: "bi-rocket-takeoff",
  },
];

/**
 * RESUME_DATA for the Interactive Resume View & Single Source of Truth
 */
export const RESUME_DATA = {
  header: {
    name: "PHUTANES TRISIRI",
    role: "SOFTWARE DEVELOPER",
    summary:
      "Software Developer with hands-on experience building web applications, CRM systems, and AI integrations. I enjoy creating practical solutions that simplify workflows, reduce repetitive tasks, and make everyday work easier.",
    contacts: [
      { label: "Phone", value: "094-418-6852", href: "tel:0944186852", icon: "bi-telephone-fill" },
      { label: "Email", value: "phutanes.tri@gmail.com", href: "mailto:phutanes.tri@gmail.com", icon: "bi-envelope-at-fill" },
      { label: "GitHub", value: "github.com/Phxtanes", href: "https://github.com/Phxtanes", icon: "bi-github" },
      { label: "LinkedIn", value: "linkedin.com/in/phutanes-trisiri", href: "https://www.linkedin.com/in/phutanes-trisiri-92a552388/", icon: "bi-linkedin" },
      { label: "Website", value: "phxtanes.github.io/Phutanes_Portfolio/", href: "https://phxtanes.github.io/Phutanes_Portfolio/", icon: "bi-globe" },
    ],
  },
  workExperiences: [
    {
      role: "Software Developer, Qonnect (SCG Group)",
      period: "Jan 2026 - Present",
      subInfo: "BIIC Co., Ltd. - Qonnect (SCG Group) | Internship: Jan – Apr 2026 | Contract: May – Dec 2026",
      bullets: [
        "Developed a full-stack CRM to help Sales teams manage leads, opportunities, and partner registrations in one place, making deal tracking easier.",
        "Connected quotations with sales opportunities and purchase orders, reducing duplicate data entry between Sales and Finance workflows.",
        "Built sales dashboards and revenue forecasts, helping managers monitor pipeline progress and make better-informed decisions.",
        "Implemented role-based access control and duplicate-registration checks to improve data consistency and prevent registration conflicts.",
        "Developed and tested AI/RAG and LINE OA assistant features to help partners access product information and understand deal registration processes.",
      ],
    },
    {
      role: "Full-Stack Developer, MG Solution Co., Ltd.",
      period: "May 2024 - Sep 2025",
      subInfo: "Project: Disabled Persons Employment Report Submission System (Government)",
      bullets: [
        "Designed and developed web application features using Vue.js and PHP (Lumen), making employment reporting workflows easier to navigate.",
        "Built document upload and data validation features to simplify submissions and help prevent incomplete or incorrect information.",
        "Translated client requirements into user-friendly forms and registration workflows, making the reporting process more straightforward for users.",
      ],
    },
    {
      role: "UX/UI Designer & Frontend Developer, MG Solution Co., Ltd.",
      period: "Apr 2024 - Dec 2024",
      subInfo: "Project: Gold Pawn System (Private Sector)",
      bullets: [
        "Designed and developed responsive interfaces using Vue.js to make daily business workflows easier to use.",
        "Integrated drag-and-drop file uploads and REST APIs, simplifying document handling and supporting more consistent data entry.",
      ],
    },
  ],
  education: {
    university: "University of the Thai Chamber of Commerce (UTCC)",
    period: "2022 – 2026",
    faculty: "Science and Technology",
    degree: "Bachelor of Science Program in Computer Science",
    gpax: "3.52 (Second-Class Honors)",
  },
  additionalInformation: {
    technicalSkills:
      "Frontend: Nuxt 3, Vue 3, React | Backend: Node.js, Express.js, PHP (Lumen), Java (Spring Boot) | Databases: MySQL, MongoDB, Milvus | AI & Tools: Hermes Agent, OpenRouter, RESTful APIs, Docker, GitLab CI/CD, Git, Business Process Automation.",
    languages: "Thai (Native), English (A2).",
    activities:
      "Full-Stack Developer Intern at Qonnect, developing enterprise CRM solutions, AI integrations, and workflow automation. Contributed to multiple web application projects for university, private-sector, and government organizations.",
  },
};

export const HERO_TECH_STACK = [
  {
    id: "frontend",
    title: "Nuxt 3 / Vue 3",
    subtitle: "Frontend Framework",
    iconType: "vue",
  },
  {
    id: "backend",
    title: "Node.js / Express",
    subtitle: "Backend Runtime",
    iconType: "node",
  },
  {
    id: "database",
    title: "MySQL",
    subtitle: "Relational Database",
    iconType: "mysql",
  },
  {
    id: "ai",
    title: "AI / RAG",
    subtitle: "LLM & Integration",
    iconType: "ai",
  },
];
