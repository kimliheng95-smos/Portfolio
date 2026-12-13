export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "./";
  const clean = path.replace(/^\/+/, "");
  return `${base}${clean}`;
}

export interface CoreTrack {
  number: string;
  name: string;
  nameKh: string;
  summary: string;
  summaryKh: string;
  layers: { label: string; items: string[] }[];
  badgeBg: string;
}

export const CORE_TRACKS: CoreTrack[] = [
  {
    number: "01",
    name: "Full-Stack Web",
    nameKh: "Full-Stack Web",
    summary:
      "End-to-end modern web applications — from responsive front-end interfaces to scalable back-end APIs and databases.",
    summaryKh:
      "អភិវឌ្ឍន៍គេហទំព័រពេញលេញ ទាំងផ្នែក Frontend ទំនើប និង Backend API ព្រមទាំងការគ្រប់គ្រង Database។",
    layers: [
      {
        label: "Frontend",
        items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap"],
      },
      {
        label: "Backend & DB",
        items: ["Java", "Spring Boot", "PHP", "Laravel", "Node.js", "REST API", "MySQL", "PostgreSQL", "Neo4j"],
      },
    ],
    badgeBg: "bg-[#FACC15]",
  },
  {
    number: "02",
    name: "Full-Stack Mobile App",
    nameKh: "Full-Stack Mobile App",
    summary:
      "Cross-platform mobile apps powered by Flutter & Dart, connected seamlessly to REST APIs, Laravel, Spring Boot, and Firebase.",
    summaryKh:
      "អភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទពេញលេញដោយ Flutter & Dart ភ្ជាប់ជាមួយ Backend API, Laravel, Spring Boot និង Firebase។",
    layers: [
      {
        label: "Mobile App",
        items: ["Flutter", "Dart", "Cross-Platform UI", "State Management"],
      },
      {
        label: "Backend & Cloud",
        items: ["REST API", "Laravel", "Spring Boot", "Firebase", "MySQL", "PostgreSQL"],
      },
    ],
    badgeBg: "bg-[#86EFAC]",
  },
];

export const SKILLS: string[] = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "Bootstrap",
  "Tailwind CSS",
  "Angular",
  "React",
  "Next.js",
  "Flutter",
  "Dart",
  "Java",
  "Spring Boot",
  "PHP",
  "Laravel",
  "Node.js",
  "Neo4j",
  "MySQL",
  "PostgreSQL",
  "Firebase",
  "REST API",
];

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  filterGroup: "Web Apps" | "E-Commerce" | "Games";
  description: string;
  tech: string[];
  link: string;
  screenshot: string;
  highlights: string[];
  accentGradient: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    name: "25 Provinces of Cambodia",
    category: "Web Development",
    filterGroup: "Web Apps",
    description:
      "Interactive map exploring Cambodia's 25 provinces with cultural facts and geographic navigation.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/25-Country-in-Cambodia-SETEC.github.io/",
    screenshot: assetUrl("images/projects/01-provinces.png"),
    highlights: ["Interactive SVG Map", "25 Provincial Guides", "Responsive UI"],
    accentGradient: "from-[#18011F] via-[#7621B0] to-[#1B3A57]",
  },
  {
    number: "02",
    name: "Khmer Card Arena",
    category: "Game Platform",
    filterGroup: "Games",
    description:
      "A Cambodian card game platform concept blending traditional gameplay with modern web architecture.",
    tech: ["Angular", "Spring Boot"],
    link: "https://kimliheng95-smos.github.io/khmer-card-arena/",
    screenshot: assetUrl("images/projects/02-khmer-card-arena.png"),
    highlights: ["Angular Front-End", "Spring Boot API", "Arena Lobby"],
    accentGradient: "from-[#0E172A] via-[#B600A8]/65 to-[#1E293B]",
  },
  {
    number: "03",
    name: "HengShop Guitar Store",
    category: "E-Commerce",
    filterGroup: "E-Commerce",
    description:
      "Online guitar storefront showcasing acoustic, electric guitars, and musical accessories.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/Heng-Store-for-guitar/pages/en/index.html",
    screenshot: assetUrl("images/projects/03-guitar-store.png"),
    highlights: ["Product Catalog", "Instrument Categories", "Clean Storefront"],
    accentGradient: "from-[#1F1209] via-[#BE4C00]/75 to-[#141414]",
  },
  {
    number: "04",
    name: "Romduol Arcade Game",
    category: "Game Development",
    filterGroup: "Games",
    description:
      "Classic arcade games inspired by childhood favorites, playable directly in the browser.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/Romduol-Arcade-Game/",
    screenshot: assetUrl("images/projects/04-romduol-arcade.png"),
    highlights: ["Arcade Controls", "Retro Mechanics", "Instant Play"],
    accentGradient: "from-[#130824] via-[#7621B0]/70 to-[#0C0C0C]",
  },
  {
    number: "05",
    name: "Heng's GameStore",
    category: "E-Commerce",
    filterGroup: "E-Commerce",
    description:
      "A digital PC game storefront featuring curated game titles and product categories.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/Heng-Stream-Game/",
    screenshot: assetUrl("images/projects/05-heng-gamestore.png"),
    highlights: ["Game Storefront", "Category Browsing", "Modern Dark Layout"],
    accentGradient: "from-[#111827] via-[#4F46E5]/55 to-[#0C0C0C]",
  },
  {
    number: "06",
    name: "LH Store",
    category: "E-Commerce",
    filterGroup: "E-Commerce",
    description:
      "Bilingual online shopping website supporting both Khmer and English experiences.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/LH-Store-Setec-Year1.github.io/",
    screenshot: assetUrl("images/projects/06-lh-store.png"),
    highlights: ["Khmer & English", "Shopping UI", "SETEC Year 1 Build"],
    accentGradient: "from-[#1B0B1E] via-[#B600A8]/55 to-[#0C0C0C]",
  },
  {
    number: "07",
    name: "Khmer Life Helper",
    category: "Web Application",
    filterGroup: "Web Apps",
    description:
      "A collection of practical everyday web tools designed for quick daily tasks.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/khmer-life-helper/",
    screenshot: assetUrl("images/projects/07-khmer-life-helper.png"),
    highlights: ["Everyday Utilities", "Fast Client Tools", "Clean Layout"],
    accentGradient: "from-[#091A1A] via-[#0F766E]/60 to-[#0C0C0C]",
  },
  {
    number: "08",
    name: "Khmer Calculator Hub",
    category: "Web Application",
    filterGroup: "Web Apps",
    description:
      "Online calculators built for education, finance, and everyday computations.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/Khmer-Calculator-Hub/",
    screenshot: assetUrl("images/projects/08-khmer-calculator-hub.png"),
    highlights: ["Finance & Study", "Multi-Calculator", "Instant Results"],
    accentGradient: "from-[#121324] via-[#6366F1]/55 to-[#0C0C0C]",
  },
];

export interface DemoProjectItem {
  number: string;
  name: string;
  category: string;
  description: string;
  descriptionKh: string;
  tech: string[];
  features: string[];
  video: string;
  badgeBg: string;
  aspect?: "portrait" | "landscape";
}

export type MobileAppItem = DemoProjectItem;

export const MOBILE_APPS: MobileAppItem[] = [
  {
    number: "M1",
    name: "CINEFLOW",
    category: "Cinema Booking App",
    description:
      "Bilingual (Khmer & English) Flutter cinema ticket booking app with showtimes across branches, interactive Standard/VIP/Twin seat picker, promo codes, KHR/USD KHQR payment, and instant QR E-Tickets.",
    descriptionKh:
      "កម្មវិធីកក់សំបុត្រកុនដោយ Flutter (ខ្មែរ & អង់គ្លេស) មានរើសរោងកុន ម៉ោងបញ្ចាំង រើសកៅអីផ្ទាល់ ប្រូម៉ូកូដ បង់ប្រាក់តាម KHQR និង E-Ticket QR។",
    tech: ["Flutter", "Dart", "KHQR Payment", "QR E-Ticket"],
    features: [
      "Movie Carousel & Showtimes",
      "Interactive Seat Selection",
      "Bakong / KHQR Checkout",
      "Instant QR E-Ticket Pass",
    ],
    video: assetUrl("videos/cineflow-demo.mp4"),
    badgeBg: "bg-[#F9A8D4]",
    aspect: "portrait",
  },
  {
    number: "M2",
    name: "LH Fashion",
    category: "Mobile E-Commerce App",
    description:
      "Flutter streetwear & fashion shopping app featuring authentication, category filtering, wishlist favorites, live cart quantity & total calculation, ABA/Bakong KHQR checkout, order tracking, and user profile.",
    descriptionKh:
      "កម្មវិធីទិញសម្លៀកបំពាក់ដោយ Flutter មានមុខងារ Sign In ស្វែងរកទំនិញ Favorites កន្ត្រកទំនិញ បង់ប្រាក់ KHQR តាមដានការបញ្ជាទិញ និង Profile។",
    tech: ["Flutter", "Dart", "KHQR Payment", "E-Commerce"],
    features: [
      "Auth & Product Catalog",
      "Favorites & Live Cart",
      "ABA / Bakong KHQR Pay",
      "Order Status & Profile",
    ],
    video: assetUrl("videos/lh-fashion-demo.mp4"),
    badgeBg: "bg-[#86EFAC]",
    aspect: "portrait",
  },
];

export const SYSTEM_PROJECTS: DemoProjectItem[] = [
  {
    number: "S1",
    name: "ZENO University",
    category: "School Management System",
    description:
      "Bilingual (Khmer & English) university & school management web system with Dark/Light mode, interactive KPI analytics dashboard, student & teacher management, batch ID card printing with QR/barcodes, attendance tracking with KH/EN PDF export, class schedules, exams, tuition fees, and announcements.",
    descriptionKh:
      "ប្រព័ន្ធគ្រប់គ្រងសាលារៀន ZENO University (ភាសាខ្មែរ & អង់គ្លេស + Dark/Light Mode) មានផ្ទាំង Dashboard ស្ថិតិ, គ្រប់គ្រងសិស្ស និងគ្រូ, Print កាតសិស្ស-គ្រូជាឈុតមាន QR Code, ស្រង់វត្តមាន Export PDF (ខ្មែរ/អង់គ្លេស), កាលវិភាគសិក្សា, ប្រឡង និងបង់ថ្លៃសិក្សា។",
    tech: ["Full-Stack Web", "KH / EN Bilingual", "Dark / Light Mode", "PDF & ID Print"],
    features: [
      "Dashboard Analytics & Tuition KPIs",
      "Student & Teacher Batch ID Card Print",
      "Attendance & Schedule PDF Export (KH/EN)",
      "Courses, Enrollments, Exams & Fees",
    ],
    video: assetUrl("videos/school-management-system-demo.mp4"),
    badgeBg: "bg-[#FACC15]",
    aspect: "landscape",
  },
];

export type CertificateCategory =
  | "All"
  | "Backend & APIs"
  | "Frontend & Web"
  | "Databases"
  | "Full-Stack & Mobile";

export interface CertificateItem {
  title: string;
  issuer: string;
  shortIssuer: string;
  type: string;
  category: Exclude<CertificateCategory, "All">;
  date: string;
  recipient: string;
  score: string | null;
  distinction: boolean;
  statusLabel: string;
  credentialId: string | null;
  verifyUrl: string | null;
  verifyLabel: string | null;
  signatory: string | null;
  description: string;
  image: string;
}

function createSoaCertificate({
  title,
  category,
  date,
  score,
  image,
  distinction = true,
  credentialId = null,
}: {
  title: string;
  category: Exclude<CertificateCategory, "All">;
  date: string;
  score: string;
  image: string;
  distinction?: boolean;
  credentialId?: string | null;
}): CertificateItem {
  return {
    title,
    issuer: "Science of Apps",
    shortIssuer: "Science of Apps",
    type: "Certificate of Achievement",
    category,
    date,
    recipient: "Kim Liheng",
    score,
    distinction,
    statusLabel: distinction ? `${score} · With Distinction` : `${score} · Certified`,
    credentialId,
    verifyUrl: "https://scienceofapps.com/certification/verify",
    verifyLabel: "scienceofapps.com/certification/verify",
    signatory: "Science of Apps Official Stamp",
    description: `For demonstrating proficiency in ${title}, having passed the Science of Apps skill test.`,
    image: assetUrl(`images/certificates/${image}`),
  };
}

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Neo4j Certified Professional",
    issuer: "Neo4j GraphAcademy",
    shortIssuer: "Neo4j GraphAcademy",
    type: "Certificate of Completion",
    category: "Databases",
    date: "December 8, 2026",
    recipient: "Kim Liheng",
    score: null,
    distinction: false,
    statusLabel: "Certified Professional",
    credentialId: "fadaeed3-7a3f-4d83-9b52-ec3638932367",
    verifyUrl: "https://graphacademy.neo4j.com/certificates/",
    verifyLabel: "graphacademy.neo4j.com/certificates",
    signatory: null,
    description:
      "Successfully completed all requirements for Neo4j Certified Professional.",
    image: assetUrl("images/certificates/neo4j-certified-professional.png"),
  },
  {
    title: "Basic/Advance Flutter, Dart, API, Laravel & Project Courses",
    issuer: "ETEC Center (Engineering of Technology and Electronic Center)",
    shortIssuer: "ETEC Center",
    type: "Certificate of Completion",
    category: "Full-Stack & Mobile",
    date: "July 15, 2026",
    recipient: "KIM LIHENG",
    score: null,
    distinction: false,
    statusLabel: "I.T Training Completed",
    credentialId: "2608219 ETEC",
    verifyUrl: null,
    verifyLabel: null,
    signatory: "Mr. HENG PHEAKNA, Director",
    description:
      "Successfully completed all requirements for completion of the I.T Training Courses in Basic/Advance Flutter, Dart, API, Laravel & Project Courses.",
    image: assetUrl("images/certificates/etec-flutter-dart-api-laravel.jpg"),
  },
  createSoaCertificate({
    title: "API Design and Integration",
    category: "Backend & APIs",
    date: "December 9, 2026",
    score: "100%",
    image: "soa-api-design-and-integration.jpg",
  }),
  createSoaCertificate({
    title: "Back-End Development",
    category: "Backend & APIs",
    date: "December 9, 2026",
    score: "100%",
    image: "soa-backend-development.jpg",
  }),
  createSoaCertificate({
    title: "Next.js Development",
    category: "Frontend & Web",
    date: "December 9, 2026",
    score: "100%",
    image: "soa-nextjs-development.jpg",
  }),
  createSoaCertificate({
    title: "Advanced SQL",
    category: "Databases",
    date: "December 9, 2026",
    score: "100%",
    image: "soa-advanced-sql.jpg",
  }),
  createSoaCertificate({
    title: "Database Design & Normalization",
    category: "Databases",
    date: "December 9, 2026",
    score: "95%",
    image: "soa-database-design-normalization.jpg",
  }),
  createSoaCertificate({
    title: "Spring Boot",
    category: "Backend & APIs",
    date: "December 8, 2026",
    score: "100%",
    image: "soa-spring-boot.jpg",
  }),
  createSoaCertificate({
    title: "PHP and Laravel Development",
    category: "Backend & APIs",
    date: "December 8, 2026",
    score: "100%",
    image: "soa-php-laravel-development.jpg",
  }),
  createSoaCertificate({
    title: "Java Programming",
    category: "Backend & APIs",
    date: "December 8, 2026",
    score: "100%",
    image: "soa-java-programming.jpg",
  }),
  createSoaCertificate({
    title: "Angular Developer",
    category: "Frontend & Web",
    date: "December 8, 2026",
    score: "100%",
    image: "soa-angular-developer.jpg",
  }),
  createSoaCertificate({
    title: "TypeScript Fundamentals",
    category: "Frontend & Web",
    date: "December 8, 2026",
    score: "100%",
    image: "soa-typescript-fundamentals.jpg",
  }),
  createSoaCertificate({
    title: "JavaScript Fundamentals",
    category: "Frontend & Web",
    date: "December 8, 2026",
    score: "100%",
    image: "soa-javascript-fundamentals.jpg",
  }),
  createSoaCertificate({
    title: "Node.js Development",
    category: "Backend & APIs",
    date: "December 8, 2026",
    score: "87%",
    distinction: false,
    image: "soa-nodejs-development.jpg",
  }),
  {
    title: "Angular Fundamentals",
    issuer: "Coddy",
    shortIssuer: "Coddy",
    type: "Certificate of Completion",
    category: "Frontend & Web",
    date: "December 8, 2026",
    recipient: "Kim Liheng",
    score: null,
    distinction: false,
    statusLabel: "Section Completed",
    credentialId: "A1B2C3-D4E5F6",
    verifyUrl: null,
    verifyLabel: null,
    signatory: "Kevin Spektor, CTO",
    description: "Completed the Angular Fundamentals section on Coddy.",
    image: assetUrl("images/certificates/coddy-angular-fundamentals.jpg"),
  },
];

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  "All",
  "Backend & APIs",
  "Frontend & Web",
  "Databases",
  "Full-Stack & Mobile",
];
