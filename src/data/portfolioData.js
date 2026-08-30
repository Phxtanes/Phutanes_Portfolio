// src/data/portfolioData.js
// Comprehensive single source of truth for Phutanes Trisiri's Portfolio & Professional Resume

export const PERSONAL_INFO = {
  name: "Phutanes Trisiri",
  nickname: "Phutanes",
  role: "Full-Stack Software Developer",
  tagline: "I Build Digital Products that Solve Real Problems.",
  subTagline:
    "Software Developer with experience building internal systems, enterprise workflows, and business applications that improve efficiency and operational speed.",
  resumeSummary:
    "Final-year university student and Full-Stack Developer with hands-on experience developing real-world B2B CRM and internal business platforms, working across frontend, backend, databases, enterprise authentication, AI integration, and deployment.",
  education: {
    degree: "Bachelor of Science in Computer Science",
    university: "University of the Thai Chamber of Commerce (UTCC)",
    gpax: "3.52",
    status: "Final-Year Student",
    graduationYear: "2026",
  },
  contact: {
    email: "phutanes.tri@gmail.com",
    phone: "+66 94 418 6852",
    phoneRaw: "0944186852",
    location: "Bangkok, Thailand",
    workType: "On-site, Hybrid & WFH",
    github: "https://github.com/Phxtanes",
    linkedin: "https://linkedin.com/in/phutanes-trisiri",
    lineId: "_phutanes_",
    lineUrl: "https://line.me/ti/p/~_phutanes_",
    instagram: "https://instagram.com/phxtanes_",
    instagramHandle: "phxtanes_",
    resumePdf: "assets/Phutanes Trisiri - Resume.pdf",
    profileImg: "assets/Phutanes_Profile.jpg",
    altProfileImg: "assets/Profile-Phutanes.png",
  },
  stats: [
    { label: "Projects Completed", labelLine1: "PROJECTS", labelLine2: "COMPLETED", value: "7+", icon: "bi-folder2" },
    { label: "Real Systems Built", labelLine1: "REAL", labelLine2: "SYSTEMS BUILT", value: "3+", icon: "bi-layers" },
    { label: "Years Experience", labelLine1: "YEARS", labelLine2: "EXPERIENCE", value: "2+", icon: "bi-clock" },
    { label: "UTCC GPAX", labelLine1: "UTCC", labelLine2: "GPAX", value: "3.52", icon: "bi-award" },
  ],
};

export const WHAT_I_DO = [
  {
    id: "web-dev",
    title: "Web Application Development",
    description:
      "พัฒนาเว็บแอปพลิเคชันและระบบพอร์ทัลภายในองค์กรที่ตอบสนองรวดเร็ว มีประสิทธิภาพสูง และตรงตามกระบวนการทำงานจริงของผู้ใช้",
    icon: "bi-globe2",
    tags: ["Nuxt 3", "Vue.js", "React", "TypeScript"],
  },
  {
    id: "backend-api",
    title: "Backend & API Development",
    description:
      "ออกแบบและพัฒนา RESTful API ที่มีความปลอดภัยสูง จัดการ Business Logic, ระบบยืนยันตัวตน (Authentication) และการประมวลผลข้อมูล",
    icon: "bi-hdd-network",
    tags: ["Node.js", "Lumen / Laravel", "Spring Boot", "Express"],
  },
  {
    id: "database",
    title: "Database Design & Architecture",
    description:
      "ออกแบบโครงสร้างฐานข้อมูลที่มีมาตรฐาน (Normalization), ปรับแต่ง Indexing และ Query เพื่อความรวดเร็วและรองรับข้อมูลปริมาณมาก",
    icon: "bi-database",
    tags: ["MySQL", "Supabase", "SQL Server", "Query Tuning"],
  },
  {
    id: "business-systems",
    title: "Business System Development",
    description:
      "แปลงความต้องการทางธุรกิจที่ซับซ้อนให้เป็นระบบอัตโนมัติ, โมดูล CRM/ERP, ระบบสิทธิ์ผู้ใช้งาน (RBAC) และรายงานสรุปข้อมูล",
    icon: "bi-diagram-3",
    tags: ["Workflow Automation", "Audit Trails", "Role-Based Access"],
  },
  {
    id: "ui-ux",
    title: "UI / UX & Prototype Design",
    description:
      "ออกแบบหน้าจอที่ใช้งานง่ายโดยเน้นประสบการณ์ผู้ใช้ (User-Centered), ออกแบบ User Journey และจัดทำ Interactive Prototype บน Figma",
    icon: "bi-brush",
    tags: ["Figma", "Design Systems", "Usability Testing", "Wireframing"],
  },
];

export const PROJECTS_DATA = [
  // 0) Featured Flagship B2B CRM
  {
    id: "qonnect-crm",
    title: "Qonnect CRM & Sales Opportunity Platform",
    titleTh: "ระบบบริหารความสัมพันธ์ลูกค้าและกระบวนการขาย B2B (Qonnect)",
    category: "ระบบบริหารธุรกิจ (Business Systems)",
    categoryFilter: "business",
    oneLiner:
      "แพลตฟอร์ม Full-Stack B2B CRM และบริหารโอกาสการขาย (Sales Pipeline) พร้อมระบบล็อกอินองค์กร Azure AD, ผู้ช่วย AI ค้นหาเอกสาร (RAG) และเชื่อมต่อ LINE OA",
    role: "Software Developer (Full-Stack)",
    year: "2026",
    type: "โปรเจกต์ระดับองค์กร / สัญญาธุรกิจจริง (Qonnect - SCG)",
    tech: ["Nuxt 3", "Vue 3", "TailwindCSS", "Express.js", "MySQL", "Sequelize", "Milvus", "Azure AD", "Docker"],
    previewImage: "",
    accentColor: "#1a46a0",
    badge: "ผลงานเด่น (Featured Work)",
    statusType: "live",
    statusText: "พัฒนาและใช้งานจริง (Production)",
    overview:
      "ระบบบริหารความสัมพันธ์ลูกค้าและไปป์ไลน์การขายระดับองค์กร B2B ออกแบบและพัฒนาเพื่อยกระดับกระบวนการทำงานภายใน ตั้งแต่การรับข้อมูลลูกค้า (Lead), การติดตามสถานะการขาย (Opportunity), การออกใบเสนอราคา (Quotation), การจัดทำใบสั่งซื้อ (PO) ไปจนถึงการสรุปยอดขาย (Revenue) พร้อมระบบ Single Sign-On, Background Jobs และระบบผู้ช่วย AI อัจฉริยะ",
    problem:
      "ทีมขายประสบปัญหาการสื่อสารที่กระจัดกระจาย การติดตามโอกาสการขายบน Spreadsheet ที่ตกหล่นง่าย การออกใบเสนอราคาที่ไม่มีประวัติแก้ไขชัดเจน และการตอบกลับลูกค้าบน LINE OA ที่ล่าช้า",
    businessRequirements: [
      "ระบบติดตามกระบวนการขาย B2B ครบวงจร (Lead → Opportunity → Quotation → Purchase Order → Revenue)",
      "ระบบล็อกอินและกำหนดสิทธิ์ระดับองค์กร (SSO ผ่าน Azure AD / MSAL และระบบ RBAC)",
      "ระบบผู้ช่วย AI ช่วยสืบค้นข้อมูลเชิงเทคนิคและเอกสารสินค้า (RAG ร่วมกับ Milvus Vector Search)",
      "เชื่อมต่อ LINE Official Account แบบสองทิศทาง รองรับ Flex Messages, การตอบกลับอัตโนมัติ และการส่งต่อให้พนักงานดูแล",
      "ระบบ Background Tasks ทำงานอัตโนมัติ เช่น การแจ้งเตือนอีเมล, ตรวจสอบยอด และสร้างรายงานประจำวัน",
      "ติดตั้งระบบด้วย Docker Compose และทำ CI/CD ด้วย GitLab CI/CD",
    ],
    myResponsibility: [
      "ออกแบบและพัฒนาโครงสร้าง Full-Stack ด้วย Nuxt 3 / Vue 3 Composition API, Express.js Backend และ MySQL ผ่าน Sequelize ORM",
      "พัฒนาระบบ Enterprise Authentication ด้วย Azure AD / MSAL และกำหนดสิทธิ์การเข้าถึง (RBAC) ทั้งในส่วน Frontend Guards และ Backend Middleware",
      "ออกแบบและพัฒนา AI RAG Pipeline โดยใช้ Milvus Vector Database ในการแปลงและค้นหาข้อมูลเวกเตอร์ พร้อมทำ Prompt Engineering และ Guardrails",
      "พัฒนาการเชื่อมต่อ LINE Messaging API จัดการ Webhook, ส่งการ์ด Flex Message และป้องกันปัญหาส่งข้อความซ้ำซ้อน",
      "กำหนดค่า GitLab CI/CD Pipeline และจัดการ Multi-Container Deployment ด้วย Docker Compose",
      "เก็บรวบรวม Requirement จากผู้ใช้งานจริง และออกแบบ Flow หน้าจอ UX/UI บน Figma",
    ],
    workflow: [
      { step: "01", name: "รับข้อมูลลูกค้า (Lead & Inquiry)", desc: "บันทึกข้อมูลลูกค้าที่สนใจจากระบบเว็บและ LINE OA พร้อมระบบ AI ช่วยคัดกรองเบื้องต้น" },
      { step: "02", name: "ติดตามการขาย (Opportunity Pipeline)", desc: "จัดการขั้นตอนการขายบน Kanban Board แสดงโอกาสปิดการขาย มูลค่าดีล และผู้รับผิดชอบ" },
      { step: "03", name: "ออกใบเสนอราคาและ PO (Quotation & PO)", desc: "สร้างและแก้ไขใบเสนอราคาอย่างรวดเร็ว พร้อมบันทึกประวัติการแก้ไขและผูกกับใบสั่งซื้อ" },
      { step: "04", name: "สรุปรายได้และแดชบอร์ด (Revenue & Analytics)", desc: "แสดงแดชบอร์ดสรุปยอดขาย คาดการณ์รายได้ และสถิติ KPI ของทีมแบบ Real-time" },
    ],
    solution:
      "พัฒนาแพลตฟอร์ม CRM ครบวงจรที่รวมการใช้งานที่เรียบง่าย ความปลอดภัยระดับ Enterprise ระบบงานอัตโนมัติ และเทคโนโลยี AI เข้าด้วยกัน ช่วยลดระยะเวลาการปิดการขายและเพิ่มประสิทธิภาพการทำงานของทีม",
    keyFeatures: [
      { title: "กระดาน Kanban ติดตามการขาย", desc: "กระดานติดตามสถานะดีลแบบ Drag-and-Drop พร้อมแสดงมูลค่ารวมและเปอร์เซ็นต์ความสำเร็จ" },
      { title: "ระบบยืนยันตัวตน Azure AD & สิทธิ์ RBAC", desc: "เข้าสู่ระบบด้วยบัญชีองค์กร และควบคุมสิทธิ์การเข้าถึงข้อมูลตามหน้าที่ของพนักงาน" },
      { title: "ผู้ช่วย AI ค้นหาเอกสาร (RAG)", desc: "สืบค้นข้อมูลสินค้าและคู่มือการขายอย่างแม่นยำผ่าน Milvus Vector Search ตอบคำถามได้ทันที" },
      { title: "ระบบเชื่อมต่อ LINE OA & Flex UI", desc: "แสดงผลการ์ดข้อมูลสวยงาม รองรับการตอบกลับอัตโนมัติและการรับเรื่องต่อโดยทีมงาน" },
    ],
    technicalImplementation: {
      frontend: "Nuxt 3, Vue 3 Composition API, Pinia State Management, TailwindCSS และกราฟ Chart.js",
      backend: "Express.js RESTful API, Sequelize ORM, node-cron สำหรับงาน Background Jobs และ Nodemailer",
      database: "MySQL พร้อมการออกแบบ Schema อย่างมีมาตรฐาน (Normalized), Foreign Keys และ Migration Scripts",
      integration: "Azure AD (MSAL), Milvus Vector Database, LINE Messaging API Webhook และ GitLab CI/CD",
    },
    challenges:
      "การจัดการ Webhook ปริมาณมากจาก LINE OA ไม่ให้เกิดข้อความซ้ำซ้อน และการทำให้ระบบค้นหา AI (RAG) ตอบสนองได้ในระดับเสี้ยววินาที แก้ปัญหาโดยใช้ระบบ Deduplication และปรับแต่ง Vector Indexing บน Milvus",
    result:
      "ช่วยเพิ่มความคล่องตัวในการทำงานของทีมขาย ลดระยะเวลาออกใบเสนอราคา และมีผู้ช่วย AI พร้อมตอบคำถามข้อมูลสินค้าให้ทีมงานได้ตลอด 24 ชั่วโมง",
    whatILearned:
      "ได้ประสบการณ์จริงในการสร้างระบบ B2B SaaS ระดับองค์กร, การรักษาความปลอดภัยและการยืนยันตัวตนด้วย Azure AD, สถาปัตยกรรม AI Vector Search (RAG) และการ Deploy ระบบด้วย Docker ในระดับ Production",
  },

  // 1) UTCC Lost & Found (Unifind)
  {
    id: "utcc-lost-found",
    title: "UTCC Lost & Found Management System (Unifind)",
    titleTh: "ระบบบันทึก จัดการ และจับคู่ของหายอัจฉริยะ มหาวิทยาลัยหอการค้าไทย (Capstone Project)",
    category: "เว็บแอปพลิเคชัน (Web Applications)",
    categoryFilter: "web",
    oneLiner:
      "ระบบบริหารจัดการของหายและทรัพย์สินตกหล่นแบบครบวงจร พร้อม Staff-Only Portal, ผู้ช่วย AI อัจฉริยะวิเคราะห์จับคู่ของหาย (Google Gemini) และแจ้งเตือนผ่าน LINE Official Account (LINE OA) สำหรับ ม.หอการค้าไทย",
    role: "Full-Stack Developer & AI / UI Designer",
    year: "2025 - 2026",
    type: "โปรเจกต์จบการศึกษา / ระบบใช้งานจริงในสถาบัน (Capstone Project)",
    tech: ["Nuxt 3", "Vue 3", "Node.js", "Express.js", "Supabase", "Gemini AI", "LINE Messaging API", "Tailwind CSS", "Pinia", "Docker", "Figma"],
    previewImage: "",
    accentColor: "#1a46a0",
    badge: "ผลงาน Capstone (Final Capstone)",
    statusType: "completed",
    statusText: "สร้างขึ้นจริง (ผ่านการประเมิน Capstone & พัฒนาระบบจริง)",
    overview:
      "Unifind คือระบบบริหารจัดการของหายและทรัพย์สินตกหล่นแบบครบวงจรสำหรับมหาวิทยาลัยหอการค้าไทย (UTCC) พัฒนาขึ้นเพื่อแก้ปัญหาการโพสต์หาของกระจัดกระจายบนโซเชียลมีเดีย โดยรวมศูนย์ข้อมูลเป็น Staff-Only Portal สำหรับเจ้าหน้าที่ ผสานพลัง Google Gemini AI ในการวิเคราะห์จับคู่ของหาย (Smart Matching) และเชื่อมต่อ LINE Official Account (LINE OA) เพื่อส่งการแจ้งเตือนและบริการค้นหาของหายแก่นักศึกษาแบบเรียลไทม์",
    problem:
      "ปัญหาการโพสต์หาของหายที่กระจัดกระจายบนโซเชียลมีเดีย การบันทึกด้วยมือที่เสี่ยงต่อการสูญหาย การขาดการจับคู่ระหว่างของที่พบกับคำร้องของนักศึกษา และขั้นตอนการยืนยันความเป็นเจ้าของที่ล่าช้า",
    businessRequirements: [
      "Staff-Only Portal: ระบบปิดที่ต้องผ่านการอนุมัติสิทธิ์ (Admin Approval) จากแอดมิน เพื่อความปลอดภัยของข้อมูลทรัพย์สิน",
      "ระบบบันทึกของที่พบและของที่หาย: บันทึกข้อมูลละเอียดพร้อมรูปถ่าย หมวดหมู่ อาคาร/สถานที่จัดเก็บ และตู้ล็อกเกอร์",
      "AI Lost & Found Matcher: ปัญญาประดิษฐ์เปรียบเทียบคุณลักษณะ สี แบรนด์ สถานที่ และเวลา เพื่อจับคู่ของหายกับของที่พบโดยอัตโนมัติ",
      "LINE OA Omnichannel: นักศึกษาสามารถค้นหาของ แจ้งของหาย และรับ Flex Message แจ้งเตือนเมื่อพบของผ่าน LINE",
      "ระบบตรวจสอบสิทธิ์และส่งมอบ (Claim Verification): ขั้นตอนพิสูจน์ความเป็นเจ้าของและบันทึกประวัติการส่งคืนพร้อม Audit Log",
      "แดชบอร์ดและสถิติ: แสดงข้อมูลแบบเรียลไทม์ อัตราการส่งคืนสำเร็จ กราฟแนวโน้ม และสถานะตู้ล็อกเกอร์",
    ],
    myResponsibility: [
      "พัฒนาระบบ Full-Stack ตั้งแต่การออกแบบสถาปัตยกรรม Database บน Supabase ไปจนถึง Frontend บน Nuxt 3",
      "พัฒนา Backend REST API ด้วย Node.js / Express.js, JWT Middleware และระบบยืนยันตัวตน OTP Email",
      "ออกแบบและเชื่อมต่อ AI Smart Matching Service โดยใช้ Google Gemini SDK พร้อมพัฒนาระบบ Multi-Model Fallback",
      "พัฒนาระบบ LINE Official Account Webhook และออกแบบ Rich Flex Message การ์ดแจ้งเตือนแบบโต้ตอบได้",
      "ออกแบบ User Interface บน Figma และแปลงเป็นโค้ดด้วย Tailwind CSS ตามหลัก Modern & Clean Dashboard",
      "ทำ Dockerization จัดโครงสร้าง Container สำหรับการ Deploy และเชื่อมโยง Environment ทั้งหมด",
    ],
    workflow: [
      { step: "01", name: "รับแจ้งและบันทึกสิ่งของ (Item Check-In & Storage)", desc: "เจ้าหน้าที่บันทึกข้อมูลของที่เก็บได้ ระบุหมวดหมู่ ตำแหน่งอาคาร/ชั้น กำหนดหมายเลขตู้ Locker และอัปโหลดภาพถ่ายเข้าระบบ" },
      { step: "02", name: "ประมวลผลจับคู่อัจฉริยะ (AI Smart Matching)", desc: "ระบบดึงโมเดล Google Gemini AI เปรียบเทียบของที่เพิ่งรับเข้ามากับรายการที่แจ้งหายไว้ คำนวณคะแนน Confidence Score และให้เหตุผลในการจับคู่" },
      { step: "03", name: "แจ้งเตือนนักศึกษาอัตโนมัติ (LINE Push Notification)", desc: "หากผลการจับคู่ผ่านเกณฑ์ ระบบจะส่ง LINE Flex Message แจ้งเตือนตรงไปยังแชทของนักศึกษาที่ผูกบัญชีอีเมลสถาบันไว้ทันที" },
      { step: "04", name: "ตรวจสอบและส่งมอบสิ่งของ (Claim Verification & Audit)", desc: "นักศึกษามาติดต่อขอรับของ เจ้าหน้าที่ตรวจสอบหลักฐานและบันทึกการส่งมอบ (Claim Record) ปลดล็อกเกอร์ และบันทึก Audit Log ปิดเคส" },
    ],
    solution:
      "แพลตฟอร์มส่วนกลางที่เชื่อมโยงนักศึกษากับเจ้าหน้าที่ผ่าน AI Smart Matching และ LINE OA ช่วยให้ค้นหาและจับคู่ของหายได้สะดวกรวดเร็ว แม่นยำ และมีระบบบันทึกการรับมอบสิ่งของที่โปร่งใสตรวจสอบได้",
    keyFeatures: [
      { title: "AI Matching Engine (Multi-Model Fallback)", desc: "ระบบจับคู่อัจฉริยะด้วย Google Gemini AI ทำการวิเคราะห์ภาพและข้อความเชิงลึก พร้อมระบบ Fallback สลับโมเดลอัตโนมัติเพื่อป้องกัน Rate Limit" },
      { title: "LINE OA Integration & Flex Messages 2.0", desc: "ระบบ Chatbot ผ่าน LINE Messaging API รองรับการยืนยันตัวตนด้วย OTP Email (@utcc.ac.th), การค้นหาของด้วยภาษาธรรมชาติ และการส่งการ์ด Flex Message" },
      { title: "Locker & Physical Storage Management", desc: "ระบบบริหารจัดการตู้ล็อกเกอร์ 12 ตู้ (Locker 1-12) ตรวจสอบสถานะ ว่าง / ใช้งาน / ซ่อมบำรุง แบบ Interactive Grid" },
      { title: "Real-Time Analytics & Dashboard", desc: "แดชบอร์ดสรุปสถิติแบบเรียลไทม์ กราฟวิเคราะห์ด้วย Chart.js แสดงหมวดหมู่ยอดนิยม อาคารที่พบของบ่อย และอัตราความสำเร็จในการส่งคืน" },
      { title: "Role-Based Access Control (RBAC) & Approval", desc: "ระบบจัดการสิทธิ์ผู้ใช้งาน (ADMIN / STAFF) มีขั้นตอนรอการอนุมัติสิทธิ์ (Pending Approval) และการระงับบัญชี (Deactivate)" },
      { title: "Offline Fallback Mechanism", desc: "มีระบบ Local JSON Fallback รองรับการทำงานและค้นหาข้อมูลได้อย่างต่อเนื่องแม้ระบบเชื่อมต่อภายนอกขัดข้อง" },
    ],
    technicalImplementation: {
      frontend: "Nuxt 3 & Vue 3 (Composition API) พร้อม Pinia State Management, Tailwind CSS, Axios, Chart.js และ Day.js",
      backend: "Node.js & Express.js REST API พร้อม JWT Authentication, Bcrypt, Multer (File Upload) และ WebSocket สำหรับ Real-time Events",
      database: "Supabase (PostgreSQL) โครงสร้าง 13+ ตารางความสัมพันธ์ (Relational Schema) พร้อมระบบ Enums, Foreign Keys และ Audit Log",
      integration: "Google Gemini AI SDK (@google/genai) สำหรับการ Matching เชิงความหมาย, LINE Messaging API (Webhook & Push) และ Docker Compose",
    },
    challenges:
      "ความแม่นยำในการจับคู่: ทำ Prompt Engineering บน Gemini AI พิจารณา 4 มิติ (ชนิด, สี/แบรนด์, สถานที่, เวลา) ส่งผลลัพธ์เป็น Structured JSON | การจัดการ Quota: สร้าง Multi-Model Fallback สลับโมเดล AI ในกลุ่ม Gemini อัตโนมัติ | ความปลอดภัย: ระบบ Staff-Only Portal ร่วมกับ OTP Email ผูก LINE ID",
    result:
      "ยกระดับการให้บริการของมหาวิทยาลัย เปลี่ยนเป็นระบบรวมศูนย์ดิจิทัล 100%, ลดระยะเวลาเฉลี่ยในการจับคู่และติดตามของหายได้มากกว่า 70% ด้วย AI Matching และ LINE Push Notification พร้อมความโปร่งใสตรวจสอบได้ทุกขั้นตอน",
    whatILearned:
      "เชี่ยวชาญการพัฒนา Nuxt 3 (Vue 3 Composition API), Pinia, Tailwind CSS, การประยุกต์ใช้ Generative AI (Google Gemini SDK) ในงานซอฟต์แวร์จริง, การออกแบบ Relational Database บน PostgreSQL (Supabase), Express.js REST API, LINE Messaging API Webhook & Flex Message และ Docker Deployment",
  },

  // 2) Government compliance
  {
    id: "disabled-persons-reporting",
    title: "Disabled Persons Employment Report System",
    titleTh: "ระบบส่งรายงานการจ้างงานคนพิการ ตามมาตรา 33 และ 35 (ระบบบริการภาครัฐ)",
    category: "ระบบภาครัฐและองค์กร (Government & Enterprise)",
    categoryFilter: "government",
    oneLiner:
      "ระบบรายงานการปฏิบัติตามกฎหมายการจ้างงานคนพิการสำหรับสถานประกอบการและนิติบุคคลทั่วประเทศ เพื่อยื่นเอกสารและตรวจสอบสิทธิ์ตามมาตรา 33 และ 35",
    role: "UX/UI Designer & Full-Stack Developer",
    year: "2024 - 2025",
    type: "โปรเจกต์พัฒนาระบบภาครัฐ (Software House Client Engagement)",
    tech: ["Vue.js", "Nuxt.js", "Lumen (Laravel)", "MySQL", "Figma", "REST API"],
    previewImage: "",
    accentColor: "#1a46a0",
    badge: "โครงการภาครัฐ (Government Project)",
    statusType: "live",
    statusText: "พัฒนาและใช้งานจริง (Government Production)",
    overview:
      "ระบบบริการภาครัฐที่มีความสำคัญสูง พัฒนาขึ้นเพื่อให้สถานประกอบการและนิติบุคคลหลายพันแห่งทั่วประเทศสามารถยื่นรายงานการจ้างงานคนพิการประจำปีตามกฎหมายแรงงาน ผ่านระบบออนไลน์ได้อย่างถูกต้องและปลอดภัย ทำงานร่วมกับทีมพัฒนาในบริษัท Software House ภายใต้การดูแลของ Senior Project Lead",
    problem:
      "เดิมกระบวนการยื่นรายงานต้องใช้เอกสารกระดาษและการเดินทางมาที่ศูนย์ราชการ ทำให้เกิดความล่าช้าในการตรวจสอบ เอกสารตกหล่น และเจ้าหน้าที่ภาครัฐต้องรับภาระงานเอกสารจำนวนมหาศาลในช่วงครบกำหนดการยื่น",
    businessRequirements: [
      "ระบบตรวจสอบข้อมูลนิติบุคคลอัตโนมัติผ่านเลขทะเบียนนิติบุคคล 13 หลัก",
      "กระบวนการยื่นเอกสารแบบ Step-by-Step เป็นขั้นตอน (ร่างข้อมูล → ยื่นคำขอ → รอเจ้าหน้าที่ตรวจสอบ → อนุมัติ)",
      "ระบบอัปโหลดเอกสารหลักฐานแบบ Drag-and-Drop รองรับไฟล์ PDF ขนาดใหญ่",
      "การรักษาความปลอดภัยข้อมูลส่วนบุคคล (PDPA) ด้วยการปกปิดข้อมูลสำคัญและควบคุมสิทธิ์การเข้าถึง",
      "บันทึกประวัติการแก้ไข (Audit Trail) ทุกขั้นตอน ทั้งฝั่งผู้ประกอบการและเจ้าหน้าที่ผู้ตรวจ",
    ],
    myResponsibility: [
      "ร่วมประชุมรับฟัง Requirement กับ Project Lead และหน่วยงานภาครัฐ เพื่อแปลงกฎหมายและขั้นตอนงานเป็นระบบดิจิทัล",
      "ออกแบบ Wireframe, User Flow และ Interactive Prototype บน Figma ทั้งหมดกว่า 18+ หน้าจอ",
      "พัฒนา Frontend ด้วย Vue.js / Nuxt.js (ระบบล็อกอิน, ฟอร์มกรอกข้อมูลหลายขั้นตอน, แดชบอร์ดติดตามสถานะ)",
      "สร้างระบบอัปโหลดเอกสารแบบ Drag-and-Drop พร้อมตรวจสอบประเภทไฟล์ แสดงสถานะการอัปโหลด และบีบอัดไฟล์",
      "พัฒนา Backend RESTful API ด้วย Lumen (Laravel Framework) เพื่อบันทึกข้อมูลเอกสาร สถานะ และเชื่อมต่อ MySQL",
      "เชื่อมต่อระบบตรวจสอบข้อมูลเลขทะเบียนนิติบุคคล 13 หลัก เพื่อดึงข้อมูลสถานประกอบการอัตโนมัติ",
    ],
    workflow: [
      { step: "01", name: "ตรวจสอบนิติบุคคล (Juristic Verification)", desc: "กรอกเลข 13 หลัก ระบบจะดึงข้อมูลบริษัทและตรวจสอบสิทธิ์การยื่นรายงานโดยอัตโนมัติ" },
      { step: "02", name: "คำนวณสัดส่วนการจ้างงาน (Quota Calculation)", desc: "ระบบคำนวณจำนวนคนพิการที่ต้องจ้างตามสัดส่วนจำนวนพนักงานของบริษัทโดยอัตโนมัติ" },
      { step: "03", name: "แนบเอกสารหลักฐาน (Evidence Submission)", desc: "อัปโหลดสัญญาจ้างงาน บัตรประจำตัวคนพิการ และเอกสารหลักฐานที่เกี่ยวข้องแบบ Drag-and-Drop" },
      { step: "04", name: "เจ้าหน้าที่ตรวจสอบและอนุมัติ (Officer Verification)", desc: "เจ้าหน้าที่ภาครัฐตรวจทานข้อมูล แจ้งให้แก้ไขเพิ่มเติม หรือออกเอกสารรับรองเมื่อผ่านการอนุมัติ" },
    ],
    solution:
      "สร้างเว็บพอร์ทัลที่ใช้งานง่าย มีคำแนะนำทีละขั้นตอน ตรวจสอบความถูกต้องของข้อมูลแบบ Real-time คำนวณสัดส่วนอัตโนมัติ และมีระบบจัดการสำหรับเจ้าหน้าที่ภาครัฐที่ช่วยลดเวลาการพิจารณาลงอย่างเห็นได้ชัด",
    keyFeatures: [
      { title: "ค้นหาข้อมูลนิติบุคคล 13 หลัก", desc: "ดึงชื่อสถานประกอบการ ที่อยู่จดทะเบียน และประเภทธุรกิจโดยอัตโนมัติผ่าน API" },
      { title: "ระบบอัปโหลดเอกสารความปลอดภัยสูง", desc: "รองรับการอัปโหลดไฟล์ขนาดใหญ่ ตรวจสอบนามสกุลไฟล์ ป้องกันไฟล์ซ้ำ และบีบอัดไฟล์" },
      { title: "ระบบติดตามสถานะคำขอ (Stepper)", desc: "แสดงสถานะการพิจารณาชัดเจน พร้อมระบบแจ้งเตือนข้อคิดเห็นจากเจ้าหน้าที่เมื่อต้องแก้ไข" },
      { title: "ระบบกำหนดสิทธิ์ตามบทบาท (RBAC)", desc: "แยกสิทธิ์การใช้งานระหว่างผู้ประกอบการ, เจ้าหน้าที่เขต/จังหวัด และผู้ดูแลระบบส่วนกลาง" },
    ],
    technicalImplementation: {
      frontend: "Vue.js 3 / Nuxt.js ร่วมกับ Pinia State Management, Modular Component Library และ Custom Form Validation",
      backend: "Lumen (PHP Micro-Framework) พัฒนา REST API ประสิทธิภาพสูง รองรับโหลดการยื่นเอกสารพร้อมกัน",
      database: "MySQL พร้อมการทำ Indexing ตารางนิติบุคคลและการจัดการ Transaction อย่างปลอดภัย",
      integration: "เชื่อมต่อ Service ตรวจสอบเลขนิติบุคคลภาครัฐ และระบบจัดเก็บไฟล์ความปลอดภัยสูง",
    },
    challenges:
      "การจัดการโครงสร้างสถานประกอบการที่มีความซับซ้อน (เช่น บริษัทแม่ vs สาขา) และการจัดการไฟล์เอกสาร PDF จำนวนมาก แก้ไขโดยออกแบบระบบบีบอัดไฟล์ฝั่ง Client และคิวการอัปโหลดแบบ Asynchronous",
    result:
      "เปลี่ยนกระบวนการยื่นเอกสารกระดาษสู่ระบบดิจิทัล 100% ลดระยะเวลาการรอคอยและการเดินทางของสถานประกอบการ และเพิ่มความโปร่งใสตรวจสอบได้ทุกขั้นตอน",
    whatILearned:
      "ได้เรียนรู้การพัฒนาระบบที่มีความซับซ้อนทางกฎหมายและมาตรฐานภาครัฐ, ความปลอดภัยตามหลัก PDPA, การจัดการฟอร์มข้อมูลขนาดใหญ่ใน Vue.js และการทำงานร่วมกับผู้มีส่วนได้ส่วนเสียหลายฝ่าย",
  },

  // 3) Gold Pawn System
  {
    id: "gold-pawn-system",
    title: "Gold Pawn & Contract Management Platform",
    titleTh: "ระบบจำนำทองและการจัดการสัญญา (FinTech System)",
    category: "ระบบบริหารธุรกิจ (Business Systems)",
    categoryFilter: "business",
    oneLiner:
      "ระบบปฏิบัติการภายในสำหรับพนักงานร้านจำนำทอง เพื่อบริหารจัดการการรับจำนำ คำนวณดอกเบี้ยตามงวด บันทึกภาพยืนยันตัวตน (KYC) และต่ออายุสัญญา",
    role: "UX/UI Designer & Frontend Developer",
    year: "2024",
    type: "โปรเจกต์พัฒนาซอฟต์แวร์ภาคธุรกิจการเงิน (FinTech Client Engagement)",
    tech: ["Vue.js", "Tailwind CSS", "Figma", "REST APIs", "Webcam KYC API"],
    previewImage: "",
    accentColor: "#D97706",
    badge: "ระบบการเงิน (FinTech System)",
    statusType: "live",
    statusText: "พัฒนาและใช้งานจริง (Client Delivered)",
    overview:
      "เว็บแอปพลิเคชันที่มีความปลอดภัยสูง ออกแบบมาสำหรับพนักงานหน้าเคาน์เตอร์ของร้านจำนำทอง ช่วยคำนวณราคารับจำนำตามน้ำหนักและความบริสุทธิ์ของทองคำ คำนวณตารางดอกเบี้ยอัตโนมัติ ถ่ายภาพยืนยันตัวตนลูกค้าผ่านกล้องเว็บแคม และจัดการระบบต่อดอกเบี้ย/ไถ่ถอนทอง",
    problem:
      "เดิมร้านทองใช้สมุดจดและตั๋วจำนำกระดาษ คำนวณดอกเบี้ยด้วยมือ ทำให้เกิดข้อผิดพลาดในการคิดดอกเบี้ยตามวันเวลาที่ผันผวน เสี่ยงต่อการปลอมแปลงเอกสาร และใช้เวลาในการทำรายการหน้าเคาน์เตอร์นาน",
    businessRequirements: [
      "คำนวณวงเงินรับจำนำทันทีตามน้ำหนักทอง ความบริสุทธิ์ (เช่น 96.5% หรือ 99.9%) และราคากลางทองคำ",
      "ระบบถ่ายภาพใบหน้าลูกค้าและบัตรประชาชนผ่านกล้องเว็บแคมที่หน้าเคาน์เตอร์เพื่อทำ KYC",
      "คำนวณดอกเบี้ยรายเดือน ค่าปรับล่าช้า และแจ้งเตือนระยะเวลาครบกำหนดต่อสัญญาอัตโนมัติ",
      "พิมพ์ตั๋วจำนำพร้อมบาร์โค้ด และสแกน QR Code เพื่อตรวจสอบยอดหนี้ได้อย่างรวดเร็ว",
    ],
    myResponsibility: [
      "ศึกษาเงื่อนไขทางธุรกิจและข้อกำหนดทางกฎหมายการคิดอัตราดอกเบี้ยของโรงรับจำนำ",
      "ออกแบบ Design System และหน้าจอ UX/UI บน Figma ที่เน้นความชัดเจน ใช้งานง่าย และลดข้อผิดพลาดในการป้อนตัวเลข",
      "พัฒนาโมดูลหลักบน Vue.js: ระบบล็อกอินพนักงาน, ลงทะเบียนลูกค้า, บันทึกการรับฝาก/ไถ่ถอน, ถ่ายภาพ KYC และสมุดบัญชีจำนำ",
      "สร้างระบบคำนวณตัวเลขทางการเงินแบบ Real-time ที่อัปเดตยอดดอกเบี้ยและยอดชำระทันทีเมื่อเปลี่ยนวันที่หรืออัตราดอกเบี้ย",
      "เชื่อมต่อ RESTful API สำหรับบันทึกรายการธุรกรรมและข้อมูลสัญญาจำนำลงฐานข้อมูล",
    ],
    workflow: [
      { step: "01", name: "ยืนยันตัวตนลูกค้า (Customer KYC)", desc: "พนักงานบันทึกข้อมูลลูกค้าและถ่ายภาพใบหน้า/บัตรผ่านกล้องเว็บแคมที่หน้าเคาน์เตอร์" },
      { step: "02", name: "ประเมินราคาทอง (Gold Appraisal)", desc: "ระบุน้ำหนักทอง เปอร์เซ็นต์ความบริสุทธิ์ และสภาพสินค้า ระบบจะคำนวณวงเงินรับจำนำสูงสุดให้ทันที" },
      { step: "03", name: "ออกสัญญาจำนำ (Contract Issue)", desc: "พิมพ์ตั๋วจำนำที่มีรายละเอียดตารางดอกเบี้ย บาร์โค้ด และเงื่อนไขสัญญาอย่างชัดเจน" },
      { step: "04", name: "ต่อดอกเบี้ย / ไถ่ถอน (Renewal & Redeem)", desc: "บันทึกการชำระดอกเบี้ยรายงวด ขยายเวลาสัญญา หรือทำเรื่องไถ่ถอนทองคืนเมื่อชำระครบ" },
    ],
    solution:
      "สร้างระบบบริหารงานหน้าเคาน์เตอร์ที่แม่นยำ ป้องกันการคิดเลขผิดพลาด มีระบบบันทึกรูปถ่ายยืนยันตัวตน และจัดการสัญญาได้อย่างเป็นระบบ",
    keyFeatures: [
      { title: "ระบบคำนวณดอกเบี้ยอัตโนมัติ", desc: "คำนวณดอกเบี้ยตามเพดานที่กฎหมายกำหนด วันผ่อนผัน และค่าธรรมเนียมอย่างแม่นยำถึงเศษสตางค์" },
      { title: "โมดูลถ่ายภาพ KYC ผ่านเว็บแคม", desc: "เชื่อมต่อกล้องเพื่อบันทึกภาพถ่ายยืนยันตัวตนลูกค้าลงในระบบได้ทันทีโดยไม่ต้องใช้โปรแกรมแยก" },
      { title: "ระบบต่อสัญญาและออกใบเสร็จ", desc: "ต่ออายุสัญญาจำนำได้ในคลิกเดียว พร้อมออกใบเสร็จรับเงินและอัปเดตสถานะสัญญาใหม่อัตโนมัติ" },
      { title: "ระบบติดตามคลังทองที่รับจำนำ", desc: "ระบุตำแหน่งที่เก็บทองในตู้เซฟ และแสดงสถานะสินค้า (ปกติ, เกินกำหนด, ไถ่ถอนแล้ว, หลุดจำนำ)" },
    ],
    technicalImplementation: {
      frontend: "Vue.js พร้อม Custom Components สำหรับฟอร์มการเงิน, Formatters ตัวเลข และการจัดหน้าจอที่รวดเร็ว",
      backend: "RESTful JSON API พร้อมการเข้ารหัสข้อมูลทางการเงินและตรวจสอบความถูกต้องของยอดเงิน",
      database: "ฐานข้อมูลเชิงสัมพันธ์จัดเก็บข้อมูลลูกค้า, รายการทอง, สัญญาจำนำ และประวัติการจ่ายดอกเบี้ย",
      integration: "Browser MediaDevices API สำหรับเปิดกล้องเว็บแคม และการจัดฟอร์แมตเอกสารสำหรับเครื่องพิมพ์ตั๋วจำนำ",
    },
    challenges:
      "การรักษาความถูกต้องของตัวเลขทางการเงินให้ตรงตามกฎหมาย และการป้องกันพนักงานป้อนวันที่ผิดพลาด แก้ไขโดยการทำ Frontend Constraint Validation และระบบคำนวณสองชั้น (Double Check)",
    result:
      "ช่วยลดเวลาในการทำรายการหน้าเคาน์เตอร์ลงกว่า 60% ลดข้อผิดพลาดในการคิดดอกเบี้ยเป็นศูนย์ และช่วยให้เจ้าของร้านตรวจสอบภาพรวมการเงินได้แบบเรียลไทม์",
    whatILearned:
      "ได้ความรู้เชิงลึกเกี่ยวกับระบบงานด้าน FinTech, การพัฒนาหน้าจอที่ต้องการความแม่นยำสูง, การใช้งาน Web Camera API และการออกแบบ UX สำหรับพนักงานที่ต้องทำงานแข่งกับเวลา",
  },

  // 4) E-payment
  {
    id: "epayment-onboarding",
    title: "E-Payment & Merchant Onboarding Portal",
    titleTh: "ระบบชำระเงินออนไลน์และลงทะเบียนร้านค้า (FinTech Web Portal)",
    category: "เว็บแอปพลิเคชัน (Web Applications)",
    categoryFilter: "web",
    oneLiner:
      "เว็บพอร์ทัลระบบชำระเงินออนไลน์ พร้อมระบบ Onboarding สมัครสมาชิกร้านค้าแบบเป็นขั้นตอน ระบบกรองและตรวจสอบรายการธุรกรรม และหน้าจอชำระเงิน",
    role: "UX/UI Designer & Frontend Developer",
    year: "2024",
    type: "โปรเจกต์พัฒนาระบบชำระเงิน (FinTech Client Engagement)",
    tech: ["Vue.js", "JavaScript (ES6+)", "Figma", "Lumen API", "CSS Modules"],
    previewImage: "",
    accentColor: "#059669",
    badge: "ระบบชำระเงิน (Payment Solution)",
    statusType: "demo",
    statusText: "สร้างขึ้น (ไม่ได้นำไปใช้งานจริง / Demo Portal)",
    overview:
      "โปรเจกต์เน้นการพัฒนา Frontend เพื่อส่งมอบประสบการณ์การสมัครสมาชิกร้านค้า (Merchant Onboarding) และแดชบอร์ดติดตามรายการชำระเงินที่เชื่อมต่อกับระบบ Payment Engine ของบริษัท โดยพัฒนาขึ้นเพื่อการทดสอบและสาธิตกระบวนการ (ไม่ได้นำไปใช้งานจริง)",
    problem:
      "ร้านค้ามักพบปัญหาฟอร์มการสมัครบริการเชื่อมต่อระบบชำระเงินที่ยาว ซับซ้อน และไม่แจ้งเตือนข้อผิดพลาดให้ชัดเจน ทำให้มีอัตราการยกเลิกการสมัครกลางคันสูง",
    businessRequirements: [
      "ระบบสมัครสมาชิกร้านค้าแบบหลายขั้นตอน (Wizard) ที่เข้าใจง่ายและตรวจสอบข้อมูลแบบ Dynamic",
      "ตารางแสดงประวัติรายการชำระเงิน พร้อมระบบค้นหาแบบละเอียด กรองตามช่วงเวลา และส่งออกข้อมูล",
      "สถานะ UI ที่สมบูรณ์แบบ เช่น Loading Skeletons, หน้าจอเมื่อไม่มีข้อมูล (Empty States) และการแจ้งเตือนสำเร็จ/ผิดพลาด",
      "รองรับการใช้งานบนทุกอุปกรณ์ ทั้งโทรศัพท์มือถือ แท็บเล็ต และคอมพิวเตอร์",
    ],
    myResponsibility: [
      "ออกแบบหน้าจอ UI ทั้งหมดบน Figma ตามมาตรฐานการออกแบบของระบบ FinTech สมัยใหม่",
      "พัฒนาหน้าบ้านด้วย Vue.js จัดการ Wizard Stepper, Form State และตารางแสดงผลข้อมูลขนาดใหญ่",
      "เชื่อมต่อ REST API พัฒนาด้วย Lumen เพื่อยืนยันตัวตน บันทึกข้อมูลร้านค้า และดึงรายการธุรกรรม",
      "ปรับแต่ง Micro-interactions, Responsive Sidebar, Modal Dialogs และระบบแจ้งเตือน Toast",
    ],
    workflow: [
      { step: "01", name: "ลงทะเบียนข้อมูลร้านค้า (Merchant Profile)", desc: "กรอกข้อมูลธุรกิจ เอกสารจดทะเบียน บัญชีธนาคารสำหรับรับเงิน และตั้งค่าความปลอดภัย" },
      { step: "02", name: "สร้างและทดสอบ API Key (API Credentials)", desc: "สร้างคีย์ Sandbox สำหรับทดสอบระบบชำระเงิน และตั้งค่า Webhook URL รับข้อมูล" },
      { step: "03", name: "ตรวจสอบรายการเงินเข้า (Transaction Feed)", desc: "ติดตามสถานะการชำระเงินของลูกค้า ยอดเงินสุทธิ และสรุปยอดที่พร้อมโอนเข้าบัญชี" },
    ],
    solution:
      "ส่งมอบระบบพอร์ทัลสำหรับร้านค้าที่ทันสมัย ใช้งานสะดวก ขั้นตอนการสมัครเข้าใจง่าย และมีเครื่องมือค้นหารายการชำระเงินที่รวดเร็วและแม่นยำ",
    keyFeatures: [
      { title: "ฟอร์มลงทะเบียนแบบ Wizard Stepper", desc: "ฟอร์มแบ่งขั้นตอนพร้อมบันทึกสถานะชั่วคราว และตรวจสอบความถูกต้องของข้อมูลในแต่ละขั้นตอนทันที" },
      { title: "ตารางข้อมูลธุรกรรมค้นหาแบบเรียลไทม์", desc: "ค้นหาด้วย Transaction ID, สถานะการชำระเงิน หรือช่องทางการจ่ายเงิน พร้อมระบบหน่วงเวลา (Debounce)" },
      { title: "หน้าต่างดูรายละเอียดสลิป (Modal)", desc: "แสดงรายละเอียดค่าธรรมเนียม ยอดเงินสุทธิ และ Log การทำรายการอย่างละเอียด" },
    ],
    technicalImplementation: {
      frontend: "Vue.js พร้อมสถาปัตยกรรมแบบ Modular Component, Custom Directives และ Scoped CSS",
      backend: "เชื่อมต่อบริการ REST API จาก Lumen Backend สำหรับดึงข้อมูล Stream ธุรกรรม",
      database: "โครงสร้างข้อมูลสำหรับบัญชีร้านค้า, API Credentials และประวัติ Transaction Logs",
      integration: "ระบบ Token-based Authentication และระบบจำลองการยิง Webhook เพื่อทดสอบ",
    },
    challenges:
      "การออกแบบตารางข้อมูลที่มีรายละเอียดสูงให้ยังคงอ่านง่ายและใช้งานสะดวกบนหน้าจอทุกขนาด แก้ไขโดยใช้ Sticky Headers, แถวรายละเอียดแบบพับเก็บได้ และ Badge แสดงสถานะ",
    result:
      "ส่งมอบเป็น Demo Portal ที่สมบูรณ์แบบ แสดงให้เห็นถึงทักษะด้าน Frontend Form Validation และการจัดการตารางข้อมูลธุรกรรม",
    whatILearned:
      "เข้าใจรูปแบบ UX ของระบบ FinTech มากยิ่งขึ้น, การจัดการ Performance ของตารางข้อมูลขนาดใหญ่ และการสร้าง Design System ที่ยืดหยุ่น",
  },

  // 5) Dormitory Management
  {
    id: "dormitory-management-bi",
    title: "Dormitory & Apartment Management Platform (Mock BI)",
    titleTh: "ระบบจัดการหอพักและวิเคราะห์ข้อมูลธุรกิจ (Mock BI System)",
    category: "ระบบบริหารธุรกิจ (Business Systems)",
    categoryFilter: "business",
    oneLiner:
      "ระบบบริหารจัดการหอพักและอพาร์ตเมนต์ พร้อมแดชบอร์ด BI คำนวณค่าน้ำ-ค่าไฟตามมิเตอร์อัตโนมัติ ออกใบแจ้งหนี้ และวิเคราะห์อัตราการเข้าพัก",
    role: "Full-Stack Developer & Database Architect",
    year: "2024",
    type: "โปรเจกต์พัฒนาระบบธุรกิจส่วนตัว (Self-Initiated Business Engineering Project)",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "Chart.js", "CSV Export"],
    previewImage: "",
    accentColor: "#7C3AED",
    badge: "ระบบบริหาร & BI (Operations & BI)",
    statusType: "in-development",
    statusText: "สร้างขึ้น (อยู่ในช่วงพัฒนา / In Development)",
    overview:
      "ระบบบริหารจัดการหอพักและอพาร์ตเมนต์พร้อมแดชบอร์ด Business Intelligence จำลองการทำงานจริงของธุรกิจอสังหาริมทรัพย์เพื่อเช่า คำนวณค่าสาธารณูปโภคอัตโนมัติ จัดการสัญญาเช่า และติดตามสถานะการชำระเงิน โดยสร้างขึ้นและอยู่ในช่วงพัฒนาอย่างต่อเนื่อง",
    problem:
      "ผู้ดูแลหอพักต้องเสียเวลาคำนวณผลต่างมิเตอร์น้ำ-ไฟด้วยตนเอง เขียนใบแจ้งหนี้กระดาษ ติดตามเงินมัดจำ และรวบรวมรายงานการเข้าพักด้วยความยากลำบาก",
    businessRequirements: [
      "จัดการสต็อกห้องพักหลายอาคาร หลายชั้น พร้อมแสดงสถานะห้องว่างและห้องซ่อมบำรุงแบบเรียลไทม์",
      "บริหารจัดการสัญญาเช่าของผู้เช่า (ย้ายเข้า, ต่อสัญญา, หักเงินมัดจำ, สรุปยอดเงินคืนเมื่อย้ายออก)",
      "ระบบคำนวณค่าน้ำ-ค่าไฟแบบขั้นบันไดอัตโนมัติตามเลขมิเตอร์",
      "แดชบอร์ดติดตามลูกหนี้ค้างชำระ พร้อมออกใบเสร็จและส่งออกข้อมูลเป็นไฟล์ CSV สำหรับงานบัญชี",
      "กราฟ BI วิเคราะห์แนวโน้มอัตราการเข้าพัก คาดการณ์รายได้ และพฤติกรรมการใช้ไฟฟ้าน้ำประปา",
    ],
    myResponsibility: [
      "ออกแบบสถาปัตยกรรมฐานข้อมูล MySQL ในระดับ Normalized มากกว่า 12 ตาราง (ห้องพัก, สัญญาเช่า, มิเตอร์, ใบแจ้งหนี้, การชำระเงิน, ผู้เช่า)",
      "พัฒนาสคริปต์ Backend PHP สำหรับการทำ CRUD, สร้างใบแจ้งหนี้ประจำเดือนแบบ Batch และคำนวณยอดเงินรวม",
      "พัฒนาแดชบอร์ดแสดงผลแบบ Interactive ด้วย Chart.js แสดงอัตราการเช่าและกระแสเงินสดรายเดือน",
      "สร้างระบบส่งออกข้อมูลไฟล์ CSV สำหรับการตรวจสอบทางบัญชี",
    ],
    workflow: [
      { step: "01", name: "ตั้งค่าห้องและสัญญา (Room & Tenant Setup)", desc: "จัดสรรห้องพักให้ผู้เช่า บันทึกเงินประกัน และกำหนดระยะเวลาตามสัญญาเช่า" },
      { step: "02", name: "บันทึกเลขมิเตอร์ (Utility Metering)", desc: "ป้อนเลขมิเตอร์ปัจจุบัน ระบบจะนำไปหักลบกับเดือนก่อนเพื่อคำนวณหน่วยที่ใช้โดยอัตโนมัติ" },
      { step: "03", name: "ออกใบแจ้งหนี้ (Invoice Generation)", desc: "สร้างใบแจ้งหนี้ค่าเช่า ค่าน้ำ ค่าไฟ และค่าบริการส่วนกลางประจำเดือนได้ในคลิกเดียว" },
      { step: "04", name: "รับชำระและวิเคราะห์ BI (Payment & BI Trends)", desc: "บันทึกการรับชำระเงิน ติดตามยอดค้างชำระ และดูรายงานสรุปผลประกอบการผ่านกราฟ BI" },
    ],
    solution:
      "โปรแกรมบริหารจัดการหอพักครบวงจร ช่วยลดงานเอกสารซ้ำซ้อน และเปลี่ยนข้อมูลการดำเนินงานให้เป็นแดชบอร์ดผู้บริหารที่เข้าใจง่าย",
    keyFeatures: [
      { title: "ระบบคำนวณมิเตอร์อัตโนมัติ", desc: "คำนวณหน่วยน้ำไฟทันทีที่กรอกตัวเลข พร้อมคิดเรทค่าบริการตามสัญญา" },
      { title: "ระบบติดตามยอดค้างชำระ", desc: "แถบสีแจ้งเตือนห้องที่เกินกำหนดชำระ และแสดงยอดค้างชำระแยกตามรายการ" },
      { title: "แดชบอร์ด BI สรุปผลประกอบการ", desc: "กราฟวิเคราะห์อัตราการเข้าพัก (Occupancy Rate) และแนวโน้มรายรับรายจ่าย" },
      { title: "ออกใบแจ้งหนี้และส่งออก CSV", desc: "พิมพ์ใบเสร็จ/ใบแจ้งหนี้พร้อมรูปแบบมาตรฐาน และดาวน์โหลดไฟล์สรุปตัวเลขได้ทันที" },
    ],
    technicalImplementation: {
      frontend: "HTML5, Vanilla JavaScript, Chart.js สำหรับการแสดงผลกราฟ และ Responsive CSS",
      backend: "PHP สถาปัตยกรรมแบบ Structured พร้อมการใช้ PDO Parameterized Queries เพื่อความปลอดภัย",
      database: "MySQL Schema พร้อม Foreign Keys, Database Transactions สำหรับการสร้างบิล และ Indexed Tables",
      integration: "ระบบสร้างและส่งออกไฟล์ CSV สำหรับนำไปใช้งานต่อบน Excel",
    },
    challenges:
      "การคำนวณเงินคืนมัดจำเมื่อผู้เช่าย้ายออกระหว่างเดือน พร้อมหักลบค่าน้ำ-ค่าไฟและค่าความเสียหาย แก้ไขโดยการเขียน Logic คำนวณแบบ Modular ใน PHP",
    result:
      "แสดงให้เห็นถึงความเข้าใจในการออกแบบสถาปัตยกรรมฐานข้อมูลเชิงสัมพันธ์ และการเปลี่ยนข้อมูลดิบให้กลายเป็นเครื่องมือ BI ที่ใช้งานได้จริง",
    whatILearned:
      "เพิ่มความเชี่ยวชาญด้าน Database Optimization, การทำ Indexing บน SQL, ความถูกต้องของตัวเลขทางการเงิน และการออกแบบระบบ BI",
  },

  // 6) 3D Graphics
  {
    id: "utcc-phobia-game",
    title: "UTCC - Phobia (3D Computer Graphics Experience)",
    titleTh: "เกม 3 มิติเชิงโต้ตอบสำหรับวิชาคอมพิวเตอร์กราฟิกส์ (Unreal Engine 5)",
    category: "งาน 3 มิติและการโต้ตอบ (Interactive & 3D)",
    categoryFilter: "other",
    oneLiner:
      "ประสบการณ์ 3 มิติเชิงโต้ตอบบน Unreal Engine 5 จำลองบรรยากาศสภาพแวดล้อมภายในมหาวิทยาลัย ระบบแสงเงาเสมือนจริง และระบบ AI นำทาง",
    role: "3D Environment & Gameplay Developer",
    year: "2024",
    type: "โปรเจกต์วิชาการคอมพิวเตอร์กราฟิกส์ (Computer Graphics Academic Project)",
    tech: ["Unreal Engine 5", "Blender", "C++", "3D Modeling", "AI Behavior Tree"],
    previewImage: "",
    accentColor: "#1E293B",
    badge: "ผลงานระดับ A (Grade A Project)",
    statusType: "grade-a",
    statusText: "สร้างขึ้นจริง ส่งงานจริง (ผ่านและได้เกรด A)",
    overview:
      "โปรเจกต์ 3 มิติเชิงสร้างสรรค์ที่จำลองสภาพแวดล้อมอาคารของมหาวิทยาลัยหอการค้าไทยขึ้นใหม่ภายใน Unreal Engine 5 ศึกษาและประยุกต์ใช้เทคโนโลยี Spatial Audio, ระบบแสงแบบเรียลไทม์ Lumen, การชนของวัตถุ (Collision) และ AI ศัตรูแบบ State Machine พัฒนาขึ้นจริงและส่งงานจริงในรายวิชา ได้รับคะแนนระดับสูงสุด (เกรด A)",
    problem:
      "การพัฒนาสภาพแวดล้อม 3 มิติแบบโต้ตอบได้แบบเรียลไทม์จำเป็นต้องสร้างสมดุลระหว่างความสวยงามของโมเดล ความสมจริงของแสงเงา และความลื่นไหลของอัตราเฟรมเรต (FPS)",
    businessRequirements: [
      "ขึ้นโมเดล 3 มิติอาคารและสิ่งแวดล้อมของมหาวิทยาลัยอย่างถูกต้องตามสัดส่วน",
      "ระบบแสงเงาไดนามิกเสมือนจริงด้วยเทคโนโลยี Lumen Real-Time Global Illumination",
      "ระบบ AI Behavior Tree ควบคุมการลาดตระเวน การตรวจจับผู้เล่น และการเดินตามเส้นทาง",
      "การปรับแต่งค่า Polygon Budget และ Texture Streaming เพื่อรักษาเฟรมเรตให้อยู่ที่ 60+ FPS อย่างเสถียร",
    ],
    myResponsibility: [
      "ขึ้นโมเดล 3D สภาพแวดล้อมและวัตถุประกอบฉากใน Blender พร้อมทำ UV Unwrapping",
      "นำเข้าโมเดล จัดทำ Texture และตั้งค่า Material Shaders ภายใน Unreal Engine 5",
      "พัฒนาระบบตรรกะของเกม การโต้ตอบของผู้เล่น และระบบ AI Navigation Mesh Pathfinding",
      "ปรับแต่งแสงเงาแบบเรียลไทม์, Post-Processing Effects และระบบเสียงรอบทิศทาง 3 มิติ",
    ],
    workflow: [
      { step: "01", name: "ขึ้นโมเดล 3D (Asset Modeling)", desc: "สร้างโมเดลโครงสร้างอาคารและสิ่งของประกอบฉากใน Blender พร้อมกาง UV" },
      { step: "02", name: "ประกอบฉากใน Engine (Integration)", desc: "จัดวางฉากใน UE5 ใส่ Material PBR และกำหนดขอบเขต Collision ของวัตถุ" },
      { step: "03", name: "เขียนตรรกะและ AI (AI & Logic Scripting)", desc: "เขียน Behavior Tree, ระบบการมองเห็น และ State Machine สำหรับการเคลื่อนไหวของศัตรู" },
      { step: "04", name: "ปรับแต่งประสิทธิภาพ (Optimization)", desc: "ตรวจสอบ Draw Calls, การคำนวณแสง และสร้าง Level of Detail (LOD) เพื่อให้เกมลื่นไหล" },
    ],
    solution:
      "โปรเจกต์สาธิต 3 มิติที่สมบูรณ์แบบ แสดงให้เห็นถึงความเชี่ยวชาญด้าน Computer Graphics, Real-Time Shaders และกลไกของ Game Engine",
    keyFeatures: [
      { title: "ระบบแสง Lumen ใน UE5", desc: "การจำลองแสงสะท้อนและเงาตกกระทบแบบเรียลไทม์ (Global Illumination) ให้ความสมจริงสูง" },
      { title: "ระบบ AI Behavior Tree", desc: "ศัตรูมีระบบตัดสินใจ การลาดตระเวนอัตโนมัติ และการตรวจจับผู้เล่นผ่านระยะสายตาและการได้ยิน" },
      { title: "ระบบเสียงรอบทิศทาง (Spatial Audio)", desc: "การจำลองมิติเสียง 3D ตามระยะห่างและตำแหน่งมุมกล้องของผู้เล่น" },
    ],
    technicalImplementation: {
      frontend: "Unreal Engine 5 Viewport, Blueprint Scripting และ C++ Gameplay Logic",
      backend: "State Machines, NavMesh Bounds และ Collision Matrices",
      database: "Serialized Save States และ Asset Registry Management",
      integration: "Blender FBX Pipeline และ Texture Maps",
    },
    challenges:
      "การแก้ปัญหาเฟรมเรตตกจากความหนาแน่นของวัตถุและเงาแบบไดนามิก แก้ไขโดยการทำ Level of Detail (LOD) และระบบ Occlusion Culling เพื่อซ่อนวัตถุที่มองไม่เห็น",
    result:
      "สร้างขึ้นจริงและส่งงานจริงในรายวิชาคอมพิวเตอร์กราฟิกส์ ผ่านการประเมินและได้รับคะแนนระดับสูงสุด (เกรด A)",
    whatILearned:
      "เข้าใจคณิตศาสตร์เชิงพื้นที่ 3 มิติ, การวิเคราะห์ประสิทธิภาพการเรนเดอร์, กระบวนการ Asset Pipeline และสถาปัตยกรรม State Machine",
  },
];

export const SKILLS_DATA = {
  categories: [
    {
      id: "frontend",
      title: "Frontend Engineering",
      icon: "bi-layout-text-window-reverse",
      skills: [
        { name: "Nuxt 3 / Vue.js", desc: "Composition API, SSR, Pinia state management, routing, enterprise portals" },
        { name: "React", desc: "Component architecture, React hooks, SPA state management" },
        { name: "TypeScript / JavaScript", desc: "ES6+, type safety, async patterns, DOM manipulation" },
        { name: "HTML5 / CSS3 / Tailwind / Bootstrap", desc: "Semantic markup, modern layout, responsive UI" },
      ],
    },
    {
      id: "backend",
      title: "Backend & Systems",
      icon: "bi-server",
      skills: [
        { name: "Node.js / Express", desc: "RESTful services, middleware, JWT authentication" },
        { name: "PHP / Lumen (Laravel)", desc: "Enterprise APIs, form validation, MVC architecture" },
        { name: "Java / Spring Boot", desc: "Enterprise architecture, Spring Data, security layers" },
      ],
    },
    {
      id: "database",
      title: "Databases & Storage",
      icon: "bi-database-check",
      skills: [
        { name: "MySQL / MariaDB", desc: "Relational schema design, complex joins, index tuning" },
        { name: "Supabase / PostgreSQL", desc: "Realtime database, row-level security, auth & cloud storage" },
        { name: "Milvus (Vector DB)", desc: "Vector indexing, similarity search, AI embeddings & RAG" },
        { name: "SQL Server", desc: "Enterprise queries, stored procedures, transactions" },
      ],
    },
    {
      id: "tools",
      title: "Tools, DevOps & Deployment",
      icon: "bi-tools",
      skills: [
        { name: "Linux", desc: "CLI, shell commands, server management, permissions & system services" },
        { name: "Docker", desc: "Containerized environments, multi-container compose, volume management" },
        { name: "Nginx", desc: "Reverse proxy, static serving, SSL/TLS, port forwarding, load balancing" },
        { name: "PM2", desc: "Production process management, clustering, zero-downtime reloads & logs" },
        { name: "Git & GitHub", desc: "Branching strategies, PR workflows, code reviews" },
        { name: "GitLab CI/CD", desc: "Automated pipelines, multi-stage testing & production deployment" },
        { name: "Postman", desc: "API testing, environment variables, endpoint mockups" },
        { name: "Figma", desc: "Wireframing, UI design systems, interactive prototypes" },
      ],
    },
  ],
  prominentTech: [
    { name: "Vue.js", icon: "assets/vue-icon.png", category: "Frontend", color: "#42B883" },
    { name: "Nuxt 3", icon: "assets/nuxt-icon.svg", category: "Frontend", color: "#00DC82" },
    { name: "React", icon: "assets/react-icon.png", category: "Frontend", color: "#61DAFB" },
    { name: "TypeScript", icon: "assets/typescript-icon.svg", category: "Language", color: "#3178C6" },
    { name: "JavaScript", icon: "assets/javascript-icon.webp", category: "Language", color: "#F7DF1E" },
    { name: "HTML5", icon: "assets/html-icon.webp", category: "Frontend", color: "#E34F26" },
    { name: "CSS3", icon: "assets/css-icon.webp", category: "Styling", color: "#1572B6" },
    { name: "Tailwind CSS", icon: "assets/tailwind-icon.svg", category: "Styling", color: "#38BDF8" },
    { name: "Bootstrap", icon: "assets/bootstrap-icon.svg", category: "Styling", color: "#7952B3" },
    { name: "Node.js", icon: "assets/node-icon.png", category: "Backend", color: "#339933" },
    { name: "Express.js", icon: "assets/express-icon.svg", category: "Backend", color: "#18181B" },
    { name: "Spring Boot", icon: "assets/springboot-icon.png", category: "Backend", color: "#6DB33F" },
    { name: "PHP", icon: "assets/php-icon.png", category: "Backend", color: "#777BB4" },
    { name: "Lumen", icon: "assets/laravel-icon.svg", category: "Backend", color: "#FF2D20" },
    { name: "MySQL", icon: "assets/sql-logo.svg", category: "Database", color: "#4479A1" },
    { name: "Supabase", icon: "assets/supabase-icon.svg", category: "Database", color: "#3ECF8E" },
    { name: "Milvus (RAG)", icon: "assets/milvus-icon.svg", category: "AI / Vector DB", color: "#00A1EA" },
    { name: "Linux", icon: "assets/linux-icon.svg", category: "DevOps", color: "#FCC624" },
    { name: "Nginx", icon: "assets/nginx-icon.svg", category: "DevOps", color: "#009639" },
    { name: "PM2", icon: "assets/pm2-icon.svg", category: "DevOps", color: "#2B037A" },
    { name: "Docker", icon: "assets/docker-icon.png", category: "DevOps", color: "#2496ED" },
    { name: "Git", icon: "assets/git-icon.png", category: "Version Control", color: "#F05032" },
    { name: "GitLab CI/CD", icon: "assets/gitlab-icon.svg", category: "DevOps", color: "#FC6D26" },
    { name: "Postman", icon: "assets/postman-icon.svg", category: "API Testing", color: "#FF6C37" },
    { name: "Figma", icon: "assets/figma-icon.svg", category: "UI/UX Design", color: "#F24E1E" },
  ],
  softSkills: [
    { name: "Problem Solving", icon: "bi-lightbulb", desc: "วิเคราะห์และแปลงโจทย์ทางธุรกิจที่ซับซ้อนให้เป็นโซลูชันเชิงเทคนิคที่ชัดเจนและใช้งานได้จริง" },
    { name: "Stakeholder Collaboration", icon: "bi-people", desc: "สื่อสารและทำงานร่วมกับลูกค้า, Project Lead และทีม Developer ได้อย่างราบรื่นเข้าใจตรงกัน" },
    { name: "Requirement Analysis", icon: "bi-diagram-3", desc: "แปลงกระบวนการทำงานจริงให้เป็นข้อกำหนดซอฟต์แวร์และ Data Flow ที่แม่นยำ" },
    { name: "Adaptability & Speed", icon: "bi-arrow-repeat", desc: "เรียนรู้และปรับตัวเข้ากับเฟรมเวิร์กใหม่ เทคโนโลยีใหม่ และบริบทธุรกิจที่หลากหลายได้อย่างรวดเร็ว" },
    { name: "Clean Code & Quality", icon: "bi-shield-check", desc: "เขียนโค้ดที่มีโครงสร้างดี อ่านง่าย ดูแลรักษาง่าย และคำนึงถึงคุณภาพของระบบในระยะยาว" },
    { name: "UI/UX Empathy", icon: "bi-heart", desc: "ออกแบบหน้าจอที่เข้าใจผู้ใช้งานจริง เน้นความสะดวก ลดภาระงานและลดข้อผิดพลาดของพนักงาน" },
  ],
};

export const DEVELOPMENT_PROCESS = [
  {
    step: "01",
    phase: "UNDERSTAND",
    title: "ทำความเข้าใจปัญหาและบริบททางธุรกิจ",
    desc: "รับฟังความต้องการจากผู้มีส่วนได้ส่วนเสีย วิเคราะห์ Pain Points ของผู้ใช้งานจริง และทำความเข้าใจปัญหาเชิงลึกก่อนเริ่มเขียนโค้ด",
    icon: "bi-search",
    deliverables: ["User Stories", "Stakeholder Goals", "Pain Point Mapping"],
  },
  {
    step: "02",
    phase: "ANALYZE",
    title: "วิเคราะห์ความต้องการและวางสถาปัตยกรรม",
    desc: "แปลงความต้องการทางธุรกิจเป็นข้อกำหนดทางเทคนิค (Tech Specs), ออกแบบ Data Models, Entity Relationships และโครงสร้าง API Contracts",
    icon: "bi-clipboard-data",
    deliverables: ["ER Diagrams", "API Specifications", "Security Scopes"],
  },
  {
    step: "03",
    phase: "DESIGN",
    title: "ออกแบบ Workflow และ UX/UI Prototype",
    desc: "ออกแบบ User Journey, Wireframes และจัดทำ Interactive High-Fidelity Prototype บน Figma เพื่อความสะดวกในการใช้งานและลดข้อผิดพลาด",
    icon: "bi-bezier2",
    deliverables: ["Figma Mockups", "Interactive Prototypes", "Design System"],
  },
  {
    step: "04",
    phase: "DEVELOP",
    title: "พัฒนา Frontend ที่ลื่นไหลและ Backend ที่มั่นคง",
    desc: "เขียนโค้ดแบบ Modular และ Clean Code สร้าง Responsive UI ที่ตอบสนองรวดเร็ว ควบคู่กับ RESTful API, Database Transactions และระบบความปลอดภัย",
    icon: "bi-code-slash",
    deliverables: ["Reusable Components", "RESTful Endpoints", "Database Schemas"],
  },
  {
    step: "05",
    phase: "TEST",
    title: "ทดสอบความถูกต้องและประสิทธิภาพ (QA)",
    desc: "ทดสอบ Edge Cases อย่างเข้มงวด, ตรวจสอบความถูกต้องของ Input, ทดสอบ Cross-Browser, ตรวจสอบสิทธิ์การเข้าถึง (Authorization) และความปลอดภัย",
    icon: "bi-shield-check",
    deliverables: ["Input Validation", "Cross-Browser Testing", "Security Verification"],
  },
  {
    step: "06",
    phase: "DELIVER",
    title: "ส่งมอบระบบ ติดตั้ง และพัฒนาต่อยอด",
    desc: "ส่งมอบซอฟต์แวร์พร้อมใช้งานระดับ Production, จัดทำ Technical Documentation, ตรวจสอบระบบจริง (Monitoring) และนำฟีดแบ็กมาปรับปรุงพัฒนาอย่างต่อเนื่อง",
    icon: "bi-rocket-takeoff",
    deliverables: ["Production Build", "Technical Docs", "Continuous Enhancement"],
  },
];

export const EXPERIENCE_DATA = [
  {
    year: "2026",
    period: "Internship & Production Delivery",
    role: "Software Developer Intern",
    roleTh: "Software Developer Intern (Full-Stack)",
    company: "Qonnect",
    type: "Professional Experience",
    badge: "B2B CRM & Platform Engineering",
    summary:
      "Developed and enhanced a comprehensive B2B CRM and Sales Opportunity platform supporting real internal business workflows and sales pipeline tracking.",
    summaryTh:
      "พัฒนาและต่อยอดแพลตฟอร์ม B2B CRM และ Sales Opportunity Pipeline ระดับองค์กร รองรับกระบวนการทำงานจริงของทีมขายและผู้บริหาร",
    responsibilities: [
      "Developed a full-stack B2B CRM and Sales Opportunity platform using Nuxt 3, Vue 3, TailwindCSS, Express.js, MySQL, and Sequelize ORM.",
      "Implemented enterprise authentication using Azure AD / MSAL with Role-Based Access Control across frontend routes and backend APIs.",
      "Designed and integrated AI-assisted workflows using LLM and Retrieval-Augmented Generation (RAG), including Milvus vector search and knowledge ingestion.",
      "Developed LINE OA integrations including webhook handling, Flex Messages, duplicate-event protection, conversational workflows, and human handoff.",
      "Built CI/CD workflows using GitLab CI/CD and Docker Compose for testing and deployment.",
    ],
    projectsInvolved: ["Qonnect CRM & Sales Opportunity Platform"],
    technologies: ["Nuxt 3", "Vue 3", "Express.js", "MySQL", "Sequelize", "Milvus (RAG)", "Docker", "GitLab CI/CD", "LINE OA"],
  },
  {
    year: "2024 - 2025",
    period: "Internship & Engagement",
    role: "Full Stack Developer Intern",
    roleTh: "Full Stack Developer Intern",
    company: "Software House Company",
    type: "Professional Experience",
    badge: "Real-World Software House Experience",
    summary:
      "Contributed directly under senior project leads to deliver mission-critical software systems for government agencies and private sector enterprises.",
    summaryTh:
      "ร่วมพัฒนาระบบสารสนเทศระดับองค์กรและภาครัฐตามโจทย์จริง ภายใต้การดูแลของ Senior Developer ทั้งระบบรายงานตามกฎหมายและแพลตฟอร์มการเงิน",
    responsibilities: [
      "Participated in stakeholder discovery sessions to translate government/business requirements into technical user stories.",
      "Designed full UX/UI prototypes in Figma for complex multi-step reporting and financial pawn systems.",
      "Developed responsive frontend modules in Vue.js / Nuxt.js (authentication, state management, document uploads, live calculations).",
      "Built backend RESTful API endpoints using Lumen (PHP/Laravel) with secure MySQL database integrations.",
      "Implemented customer identity lookup and KYC photo verification with real-time feedback.",
      "Collaborated with project managers and QA to ensure adherence to government security guidelines and PDPA compliance.",
    ],
    projectsInvolved: [
      "Disabled Persons Employment Report System (Government)",
      "Gold Pawn & Contract Management Platform (Private FinTech)",
      "E-Payment & Merchant Onboarding Portal",
    ],
    technologies: ["Vue.js", "Nuxt.js", "Lumen (Laravel)", "MySQL", "Figma", "REST APIs", "Git"],
  },
  {
    year: "2025 - 2026",
    period: "Final Year Capstone",
    role: "Full-Stack Project Developer",
    roleTh: "Full-Stack Project Developer (Capstone)",
    company: "University of the Thai Chamber of Commerce (UTCC)",
    type: "Institution Project",
    badge: "Final Capstone Project",
    summary:
      "Architected and engineered Unifind — the full-stack UTCC Lost & Found and Smart AI Matching platform with Staff-Only Portal and LINE OA integration for campus-wide operations.",
    summaryTh:
      "ออกแบบและพัฒนาระบบบริหารจัดการของหายและทรัพย์สินตกหล่นแบบครบวงจร (Unifind) สำหรับมหาวิทยาลัยหอการค้าไทย ผสาน Staff-Only Portal, ผู้ช่วย AI อัจฉริยะ (Google Gemini) และแจ้งเตือนผ่าน LINE Official Account",
    responsibilities: [
      "Architected full-stack web application using Nuxt 3, Vue 3 (Composition API), Pinia, and Tailwind CSS for the Staff-Only Portal.",
      "Engineered backend RESTful APIs with Node.js & Express.js, featuring JWT authentication, OTP email verification, and Role-Based Access Control (RBAC).",
      "Designed and integrated AI Smart Matching Service utilizing Google Gemini AI SDK with automated multi-model fallback for high accuracy.",
      "Implemented LINE Official Account Webhook and interactive Flex Messages for student notifications, instant search, and claim workflows.",
      "Modeled relational database schemas on Supabase (PostgreSQL) with 13+ relational tables, locker storage tracking, and claim audit logs.",
      "Configured containerized environment with Docker Compose for seamless testing and production deployment.",
    ],
    projectsInvolved: ["UTCC Lost & Found Platform (Unifind)"],
    technologies: ["Nuxt 3", "Vue 3", "Node.js", "Express.js", "Supabase", "Gemini AI", "LINE OA API", "Tailwind CSS", "Docker"],
  },
  {
    year: "2022 - 2026",
    period: "Undergraduate Studies",
    role: "Computer Science Student (Bachelor's Degree)",
    roleTh: "นิสิตปริญญาตรี สาขาวิทยาการคอมพิวเตอร์",
    company: "University of the Thai Chamber of Commerce (UTCC)",
    type: "Academic Foundation",
    badge: "GPAX 3.52 (High Distinction)",
    summary:
      "Graduating senior in Computer Science with a strong academic record (GPAX 3.52). Focused on Software Engineering, Database Systems, Web Architecture, Algorithms, and Human-Computer Interaction.",
    summaryTh:
      "นิสิตชั้นปีสุดท้าย สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยหอการค้าไทย (GPAX 3.52) มุ่งเน้นด้านวิศวกรรมซอฟต์แวร์, ระบบฐานข้อมูล และสถาปัตยกรรมเว็บ",
    responsibilities: [
      "Maintained top-tier academic performance (GPAX 3.52 / 4.00).",
      "Deep-dived into Object-Oriented Programming, Data Structures, System Analysis, and Database Management.",
      "Proactively initiated software house internships to bridge academic theory with production software standards.",
    ],
    projectsInvolved: [
      "Dormitory Management & Mock BI Platform",
      "UTCC Phobia 3D Computer Graphics Game",
    ],
    technologies: ["JavaScript", "Java", "C#", "PHP", "MySQL", "Data Structures", "OOP"],
  },
];

export const RESUME_DATA = {
  header: {
    name: "PHUTANES TRISIRI",
    role: "FULL-STACK SOFTWARE DEVELOPER",
    summary:
      "Final-year university student and Full-Stack Developer with hands-on experience developing real-world B2B CRM and internal business platforms, working across frontend, backend, databases, enterprise authentication, AI integration, and deployment.",
    contacts: [
      { label: "Email", value: "phutanes.tri@gmail.com", href: "mailto:phutanes.tri@gmail.com", icon: "bi-envelope-at-fill" },
      { label: "GitHub", value: "github.com/Phxtanes", href: "https://github.com/Phxtanes", icon: "bi-github" },
      { label: "LinkedIn", value: "linkedin.com/in/phutanes-trisiri", href: "https://linkedin.com/in/phutanes-trisiri", icon: "bi-linkedin" },
      { label: "Location", value: "Bangkok, Thailand", href: "#", icon: "bi-geo-alt-fill" },
    ],
  },
  experience: {
    sectionNum: "01",
    title: "EXPERIENCE",
    role: "SOFTWARE DEVELOPER",
    company: "Qonnect",
    year: "2026",
    description:
      "Developed and enhanced a B2B CRM and Sales Opportunity platform supporting real internal business workflows.",
    bullets: [
      "Developed a full-stack B2B CRM and Sales Opportunity platform using Nuxt 3, Vue 3, TailwindCSS, Express.js, MySQL, and Sequelize ORM.",
      "Implemented enterprise authentication using Azure AD / MSAL with Role-Based Access Control across frontend routes and backend APIs.",
      "Designed and integrated AI-assisted workflows using LLM and Retrieval-Augmented Generation (RAG), including Milvus vector search and knowledge ingestion.",
      "Developed LINE OA integrations including webhook handling, Flex Messages, duplicate-event protection, conversational workflows, and human handoff.",
      "Built CI/CD workflows using GitLab CI/CD and Docker Compose for testing and deployment.",
    ],
  },
  selectedWork: {
    sectionNum: "02",
    title: "SELECTED WORK",
    projectId: "qonnect-crm",
    name: "QONNECT CRM",
    subName: "B2B CRM & Sales Opportunity Management Platform",
    image: "",
    roles: ["Full-Stack Development", "Requirement Analysis", "UX/UI Design", "Database Modeling", "API Integration", "Deployment"],
    modulesWorkedOn: [
      "ระบบ CRM",
      "Sales Pipeline",
      "แดชบอร์ดสรุปยอด",
      "Revenue Tracking",
      "Azure AD Auth",
      "Role Management",
      "AI & RAG Assistant",
      "LINE OA Integration",
      "Automation Jobs",
      "Reporting & KPI",
    ],
  },
  engineeringCapabilities: {
    sectionNum: "03",
    title: "ENGINEERING CAPABILITIES",
    groups: [
      {
        num: "01",
        name: "FRONTEND",
        icon: "bi-layout-text-window-reverse",
        items: ["Nuxt 3", "Vue 3", "Composition API", "Pinia", "TailwindCSS", "Chart.js"],
      },
      {
        num: "02",
        name: "BACKEND",
        icon: "bi-hdd-network",
        items: ["Node.js", "Express.js", "RESTful API", "Background Jobs", "node-cron", "Nodemailer"],
      },
      {
        num: "03",
        name: "DATABASE",
        icon: "bi-database",
        items: ["MySQL", "Sequelize ORM", "Data Modeling", "Database Relationships", "Migrations"],
      },
      {
        num: "04",
        name: "AI & RAG",
        icon: "bi-stars",
        items: [
          "LLM Integration",
          "Prompt Engineering",
          "RAG",
          "Milvus Vector Database",
          "Vector Embeddings",
          "Knowledge Ingestion",
          "AI Guardrails",
          "Human Handoff",
        ],
      },
      {
        num: "05",
        name: "ENTERPRISE",
        icon: "bi-shield-lock",
        items: ["Azure AD", "MSAL", "SSO", "RBAC", "Route Guards", "Authorization Middleware"],
      },
      {
        num: "06",
        name: "DEVOPS & SERVERS",
        icon: "bi-terminal",
        items: ["Linux", "Nginx", "PM2", "Docker", "Docker Compose", "GitLab CI/CD", "Automated Deployment", "Testing"],
      },
      {
        num: "07",
        name: "INTEGRATION",
        icon: "bi-chat-left-dots",
        items: ["LINE Messaging API", "LINE OA Webhook", "Flex Messages", "Quick Replies", "External APIs"],
      },
    ],
  },
  howIWork: {
    label: "HOW I WORK",
    heading: "BEYOND THE CODE.",
    steps: [
      { name: "BUSINESS PROBLEM", desc: "ค้นหาโจทย์ ความท้าทาย และจุดติดขัด (Bottlenecks) ในการทำงานของผู้มีส่วนได้ส่วนเสีย" },
      { name: "REQUIREMENT ANALYSIS", desc: "แปลงความต้องการทางธุรกิจให้เป็นข้อกำหนดเชิงเทคนิคและสเปกระบบที่ชัดเจน" },
      { name: "USER FLOW", desc: "วางเส้นทางการใช้งานของผู้ใช้และพนักงาน เพื่อลดความซ้ำซ้อนและป้องกันความสับสน" },
      { name: "UX / UI", desc: "ออกแบบหน้าจอที่ใช้งานได้จริงบน Figma ให้สอดคล้องกับขั้นตอนการทำงานของธุรกิจ" },
      { name: "SYSTEM DESIGN", desc: "ออกแบบโครงสร้างฐานข้อมูลเชิงสัมพันธ์, ข้อกำหนด API และการกำหนดสิทธิ์ความปลอดภัย" },
      { name: "DEVELOPMENT", desc: "พัฒนา Frontend Component ที่แยกส่วนได้ และ Backend API ที่เสถียรและปลอดภัย" },
      { name: "TESTING", desc: "ตรวจสอบ Edge Cases, ความถูกต้องของข้อมูล, การกำหนดสิทธิ์ และประสิทธิภาพของระบบ" },
      { name: "DEPLOYMENT", desc: "ทำระบบติดตั้งแบบ Containerization และติดตามความเสถียรของระบบบน Production" },
    ],
  },
  businessKnowledge: {
    sectionNum: "04",
    title: "BUSINESS & PRODUCT",
    items: [
      {
        title: "CRM & SALES PIPELINE",
        desc: "เข้าใจกระบวนการขายแบบ B2B ในแต่ละขั้นตอนอย่างลึกซึ้ง:",
        flow: ["Lead", "Sales Opportunity", "Quotation", "Purchase Order", "Revenue"],
      },
      {
        title: "REQUIREMENT ANALYSIS",
        desc: "แปลงความต้องการและปัญหาทางธุรกิจที่ซับซ้อนของผู้มีส่วนได้ส่วนเสีย ให้เป็นข้อกำหนดของระบบที่ชัดเจนและพัฒนาได้จริง",
      },
      {
        title: "REQUIREMENT TRACEABILITY",
        desc: "เชื่อมโยงความต้องการทางธุรกิจเข้ากับ User Flow, หน้าจอ, API, ตารางฐานข้อมูล และเงื่อนไขการตรวจสอบข้อมูลอย่างเป็นระบบ",
      },
      {
        title: "UX/UI & WORKFLOW DESIGN",
        desc: "ออกแบบหน้าจอที่ใช้งานง่ายและลดความผิดพลาด โดยยึดกระบวนการทำงานจริงและประสบการณ์ผู้ใช้เป็นศูนย์กลาง",
      },
    ],
  },
  architecturePipeline: [
    { name: "FRONTEND", tech: "Nuxt 3 / Vue 3 / React", icon: "bi-display" },
    { name: "BACKEND", tech: "Express.js / Spring Boot / Lumen", icon: "bi-cpu" },
    { name: "DATABASE", tech: "MySQL / Relational Database", icon: "bi-database" },
    { name: "AI / RAG", tech: "Milvus / LLM / Vector Search", icon: "bi-stars" },
    { name: "INTEGRATION", tech: "LINE OA / Azure AD / Webhooks", icon: "bi-diagram-2" },
    { name: "CI/CD", tech: "GitLab CI/CD / Docker Compose", icon: "bi-gear-wide-connected" },
    { name: "PRODUCTION", tech: "Containerized & Monitored", icon: "bi-rocket-takeoff" },
  ],
  education: {
    sectionNum: "05",
    title: "EDUCATION",
    university: "University of the Thai Chamber of Commerce (UTCC)",
    degree: "Bachelor of Science",
    major: "Computer Science",
    gpax: "3.52",
    status: "Final-Year Student",
    expectedGraduation: "2026",
  },
};

export const HERO_TECH_STACK = [
  {
    id: "frontend",
    title: "Nuxt 3  /  Vue 3",
    subtitle: "Frontend Framework",
    iconType: "vue",
  },
  {
    id: "backend",
    title: "Node.js  /  Express",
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
    title: "RAG  /  AI Agent",
    subtitle: "AI Integration",
    iconType: "ai",
  },
];

