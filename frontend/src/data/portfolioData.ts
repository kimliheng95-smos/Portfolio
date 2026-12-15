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
        items: ["REST API", "Laravel", "Spring Boot", "AWS Cloud", "Firebase", "MySQL", "PostgreSQL"],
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
  "AWS Cloud",
  "REST API",
];

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  filterGroup: "Web Apps" | "E-Commerce" | "Games";
  description: string;
  descriptionKh: string;
  purpose: string;
  purposeKh: string;
  languages: string[];
  tech: string[];
  link: string;
  repoUrl: string;
  screenshot: string;
  highlights: string[];
  accentGradient: string;
  googleSearchConsole?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    name: "25 Provinces of Cambodia",
    category: "Web Development",
    filterGroup: "Web Apps",
    description:
      "Interactive clickable map exploring all 25 provinces and capital of Cambodia with dedicated Khmer provincial guides.",
    descriptionKh:
      "គេហទំព័រផែនទីអន្តរកម្មស្វែងយល់ពីរាជធានី-ខេត្តទាំង ២៥ នៃប្រទេសកម្ពុជា ដែលមានទំព័រព័ត៌មានខេត្តនីមួយៗជាភាសាខ្មែរ។",
    purpose:
      "Built at SETEC Institute to help students, learners, and travelers explore Cambodia's 25 provinces interactively through clickable SVG/HTML map regions and quick provincial navigation.",
    purposeKh:
      "បង្កើតឡើងនៅវិទ្យាស្ថាន SETEC ក្នុងគោលបំណងជួយសិស្ស និស្សិត និងអ្នកទេសចរស្វែងយល់ពីភូមិសាស្ត្រ និងវប្បធម៌រាជធានី-ខេត្តទាំង ២៥ នៃកម្ពុជា ដោយគ្រាន់តែចុចលើផែនទីផ្ទាល់។",
    languages: ["HTML5", "CSS3", "JavaScript", "HTML Image Map", "Font Awesome"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/25-Country-in-Cambodia-SETEC.github.io/",
    repoUrl: "https://github.com/kimliheng95-smos/25-Country-in-Cambodia-SETEC.github.io",
    screenshot: assetUrl("images/projects/01-provinces.png"),
    highlights: ["Interactive Map Regions", "25 Provincial Pages", "Responsive Navbar"],
    accentGradient: "from-[#18011F] via-[#7621B0] to-[#1B3A57]",
  },
  {
    number: "02",
    name: "Khmer Card Arena",
    category: "Game Platform",
    filterGroup: "Games",
    description:
      "Real-time multiplayer card and dice arena (Pok Deng PvP, Tien Len, Sic Bo, Baccarat) supporting private/public rooms up to 6 players.",
    descriptionKh:
      "វេទិកាលេងល្បែងបៀរ និងគ្រាប់ឡុកឡាក់អនឡាញ Real-time (ប៉ោកដេង PvP, ទៀនលេន, ទាយគ្រាប់ឡុកឡាក់, Baccarat) បង្កើតបន្ទប់លេង ២-៦ នាក់។",
    purpose:
      "Created as a real-time multiplayer social gaming platform so friends can play Cambodian card and dice games together online with WebSocket rooms, AI bots, live chat, and win/loss tracking.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងផ្តល់កន្លែងលេងហ្គេមបៀរ និងឡុកឡាក់បែបខ្មែរអនឡាញជាមួយមិត្តភក្តិ តាមរយៈបន្ទប់ WebSocket Real-time មាន Bot ជំនួយ Chat ផ្ទាល់ និងកត់ត្រាស្ថិតិឈ្នះ/ចាញ់។",
    languages: [
      "Java 17 (Spring Boot 4)",
      "TypeScript (Angular 22)",
      "PostgreSQL & JPA",
      "WebSocket / STOMP + JWT",
      "Tailwind CSS v4 & HTML5",
    ],
    tech: ["Angular 22", "TypeScript", "Spring Boot 4", "Java 17", "WebSocket", "PostgreSQL"],
    link: "https://kimliheng95-smos.github.io/khmer-card-arena/",
    repoUrl: "https://github.com/kimliheng95-smos/khmer-card-arena",
    screenshot: assetUrl("images/projects/02-khmer-card-arena.png"),
    highlights: [
      "WebSocket Multiplayer",
      "Spring Security + JWT",
      "4 Khmer & Casino Modes",
      "Google Search Console",
    ],
    accentGradient: "from-[#0E172A] via-[#B600A8]/65 to-[#1E293B]",
    googleSearchConsole: true,
  },
  {
    number: "03",
    name: "HengShop Guitar Store",
    category: "E-Commerce",
    filterGroup: "E-Commerce",
    description:
      "Bilingual (English & Khmer) guitar storefront showcasing acoustic, electric guitars, and musical accessories.",
    descriptionKh:
      "គេហទំព័រហាងលក់ឧបករណ៍តន្ត្រីពីរភាសា (ខ្មែរ/អង់គ្លេស) បង្ហាញហ្គីតាអាគូស្ទិក ហ្គីតាអគ្គិសនី និងគ្រឿងបន្ថែមតន្ត្រី។",
    purpose:
      "Built as a dedicated bilingual musical-instrument storefront to help guitarists and buyers browse instrument categories cleanly, switch Khmer/English pages, and preview cart selections online.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងជាហាងលក់ហ្គីតាតាមអនឡាញពីរភាសា (ខ្មែរ/អង់គ្លេស) ដើម្បីឱ្យអ្នកចូលចិត្តតន្ត្រីងាយស្រួលស្វែងរកប្រភេទហ្គីតា គ្រឿងបន្ថែម និងបង្កើតទំនុកចិត្តក្នុងការទិញទំនិញ។",
    languages: ["HTML5", "CSS3", "JavaScript", "Font Awesome", "Bilingual EN / KH"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/Heng-Store-for-guitar/pages/en/index.html",
    repoUrl: "https://github.com/kimliheng95-smos/Heng-Store-for-guitar",
    screenshot: assetUrl("images/projects/03-guitar-store.png"),
    highlights: ["Bilingual EN / KM", "Guitar Category Filters", "Interactive Cart Badge"],
    accentGradient: "from-[#1F1209] via-[#BE4C00]/75 to-[#141414]",
  },
  {
    number: "04",
    name: "Romduol Arcade Game",
    category: "Game Development",
    filterGroup: "Games",
    description:
      "Browser-based retro arcade hub featuring 10 playable childhood classics (Super Mario, Contra, Tank 1990, Pac-Man, Tetris, etc.).",
    descriptionKh:
      "គេហទំព័រល្បែងអាខេដបុរាណ ដែលប្រមូលផ្តុំហ្គេមកុមារភាពល្បីៗទាំង ១០ (Super Mario, Contra, Tank 1990, Pac-Man, Tetris ។ល។) លេងផ្ទាល់លើ Browser។",
    purpose:
      "Created to let players enjoy 10 nostalgic childhood arcade games instantly on desktop or mobile browsers — offline-ready with no login required, on-screen touch controls, and localStorage high scores.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងនាំយកល្បែងកុមារភាពទាំង ១០ មកលេងលើ Browser ទាំងកុំព្យូទ័រ និងទូរស័ព្ទដោយមិនបាច់ Login និងរក្សាទុកពិន្ទុខ្ពស់បំផុតក្នុង Browser ដោយស្វ័យប្រវត្តិ។",
    languages: [
      "TypeScript (Angular 22 + SSR)",
      "Tailwind CSS v4",
      "HTML5 & CSS3",
      "Java 17 (Spring Boot 4)",
      "Docker",
    ],
    tech: ["Angular 22", "TypeScript", "Tailwind CSS v4", "Java 17", "Spring Boot"],
    link: "https://kimliheng95-smos.github.io/Romduol-Arcade-Game/",
    repoUrl: "https://github.com/kimliheng95-smos/Romduol-Arcade-Game",
    screenshot: assetUrl("images/projects/04-romduol-arcade.png"),
    highlights: [
      "10 Retro Classics",
      "Keyboard & Touch Controls",
      "LocalStorage High Scores",
      "Google Search Console",
    ],
    accentGradient: "from-[#130824] via-[#7621B0]/70 to-[#0C0C0C]",
    googleSearchConsole: true,
  },
  {
    number: "05",
    name: "Heng's GameStore",
    category: "E-Commerce",
    filterGroup: "E-Commerce",
    description:
      "Bilingual dark-themed digital PC game store featuring curated Steam pre-installed titles, genre pages, search, and cart.",
    descriptionKh:
      "ហាងលក់ហ្គេមកុំព្យូទ័រឌីជីថលពីរភាសា (ខ្មែរ/អង់គ្លេស) បង្ហាញហ្គេម Steam Pre-Installed តាមប្រភេទ Horror, Racing, Trending មានមុខងារស្វែងរក និងកន្ត្រកទំនិញ។",
    purpose:
      "Built as a fast digital storefront for PC gamers to discover curated pre-installed Steam titles by genre, search games in real time, switch Khmer/English UI, and manage cart items.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងជាវេទិកាលក់ហ្គេមកុំព្យូទ័រឌីជីថល ដើម្បីឱ្យអ្នកលេងហ្គេមស្វែងរកហ្គេមតាមប្រភេទ មើលតម្លៃ និងដាក់ចូលកន្ត្រកទិញយ៉ាងងាយស្រួល។",
    languages: ["HTML5", "CSS3", "JavaScript", "Bilingual EN / KH"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/Heng-Stream-Game/",
    repoUrl: "https://github.com/kimliheng95-smos/Heng-Stream-Game",
    screenshot: assetUrl("images/projects/05-heng-gamestore.png"),
    highlights: ["Live Game Search", "Genre Catalogs", "Shopping Cart UI"],
    accentGradient: "from-[#111827] via-[#4F46E5]/55 to-[#0C0C0C]",
  },
  {
    number: "06",
    name: "LH Store",
    category: "E-Commerce",
    filterGroup: "E-Commerce",
    description:
      "Multi-page bilingual e-commerce retail site covering Health & Beauty, Men's Fashion, Kitchen, and Food & Drinks.",
    descriptionKh:
      "គេហទំព័រលក់ទំនិញពហុប្រភេទពីរភាសា (ខ្មែរ/អង់គ្លេស) រួមមាន Health & Beauty, Men's Fashion, Home & Kitchen និង Food & Drinks។",
    purpose:
      "Developed as the SETEC Institute Year 1 Final E-Commerce Project to deliver a full bilingual retail catalog across 6 English and 6 Khmer pages with smooth scroll animations and category navigation.",
    purposeKh:
      "បង្កើតឡើងជាគម្រោងបញ្ចប់ឆ្នាំទី១ នៅវិទ្យាស្ថាន SETEC ក្នុងគោលបំណងសាងសង់ហាងលក់ទំនិញពហុប្រភេទពីរភាសា (ខ្មែរ/អង់គ្លេស) មានទំព័រផលិតផល និងចលនា Scroll រស់រវើក។",
    languages: ["HTML5", "CSS3", "JavaScript", "AOS Animations", "Bilingual EN / KH"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://kimliheng95-smos.github.io/LH-Store-Setec-Year1.github.io/",
    repoUrl: "https://github.com/kimliheng95-smos/LH-Store-Setec-Year1.github.io",
    screenshot: assetUrl("images/projects/06-lh-store.png"),
    highlights: ["12 Bilingual Pages", "SETEC Year 1 Final", "Scroll-Spy & Filters"],
    accentGradient: "from-[#1B0B1E] via-[#B600A8]/55 to-[#0C0C0C]",
  },
  {
    number: "07",
    name: "Khmer Life Helper",
    category: "Web Application",
    filterGroup: "Web Apps",
    description:
      "React 19 platform built for CV Building, Learning Roadmaps, scholarships, career readiness, and personal 12-week goal tracking — published officially on Google Search Console.",
    descriptionKh:
      "កម្មវិធី Web App សម្រាប់បង្កើត CV (CV Builder), រៀបចំផែនទីការសិក្សា (Learning Roadmap), អាហារូបករណ៍, ត្រៀមអាជីព និងផែនការ ១២ សប្តាហ៍ — បោះពុម្ពលើ Google Search Console ជាផ្លូវការ។",
    purpose:
      "Designed to help Cambodian students and youth build CVs, map out structured learning roadmaps, prepare for interviews & scholarships, budget daily expenses, and track a personalized 12-week roadmap.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងជួយសិស្ស និស្សិត និងយុវជនកម្ពុជា បង្កើតប្រវត្តិរូបការងារ (Build CV), រៀបចំផែនទីការសិក្សា (Learning Roadmap), ស្វែងរកអាហារូបករណ៍ និងតាមដានគោលដៅ ១២ សប្តាហ៍ផ្ទាល់ខ្លួន។",
    languages: [
      "JavaScript (React 19)",
      "React Router v7",
      "Bootstrap 5 & Icons",
      "Vite 8",
      "CSS3 & HTML5",
    ],
    tech: ["React 19", "JavaScript", "Vite", "React Router", "Bootstrap 5"],
    link: "https://kimliheng95-smos.github.io/khmer-life-helper/",
    repoUrl: "https://github.com/kimliheng95-smos/khmer-life-helper",
    screenshot: assetUrl("images/projects/07-khmer-life-helper.png"),
    highlights: [
      "CV Builder",
      "Learning Roadmap",
      "12-Week Goal Tracker",
      "Google Search Console",
    ],
    accentGradient: "from-[#091A1A] via-[#0F766E]/60 to-[#0C0C0C]",
    googleSearchConsole: true,
  },
  {
    number: "08",
    name: "Khmer Calculator Hub",
    category: "Web Application",
    filterGroup: "Web Apps",
    description:
      "All-in-one online calculator computing everything — GPA, Tax, Salary, finance, education, and everyday formulas — powered by Vite, Firebase Auth & Cloud Firestore and indexed on Google Search Console.",
    descriptionKh:
      "គេហទំព័រគណនាអ្វីៗគ្រប់យ៉ាងគ្រប់មុខ ដូចជា ការគណនា GPA, ពន្ធ (Tax), ប្រាក់ខែ (Salary), ហិរញ្ញវត្ថុ និងការសិក្សា — ភ្ជាប់ Firebase Auth & Firestore និងបោះពុម្ពលើ Google Search Console ជាផ្លូវការ។",
    purpose:
      "Built as an all-in-one calculation platform for students, employees, and daily finance — covering GPA, Tax, Salary, loans, and academic math with Firebase Auth & Cloud Firestore history sync.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងផ្តល់កម្មវិធីគណនាអ្វីៗគ្រប់យ៉ាងសម្រាប់សិស្ស និងការងារប្រចាំថ្ងៃ ដូចជា គណនា GPA, គណនាពន្ធ (Tax), គណនាប្រាក់ខែ (Salary) និងហិរញ្ញវត្ថុ ដោយរក្សាទុកប្រវត្តិលើ Cloud Firestore។",
    languages: [
      "HTML5",
      "JavaScript (ES Modules)",
      "CSS3",
      "Vite 8",
      "Firebase Auth & Firestore",
    ],
    tech: ["HTML5", "JavaScript", "CSS3", "Vite", "Firebase Auth", "Firestore"],
    link: "https://kimliheng95-smos.github.io/Khmer-Calculator-Hub/",
    repoUrl: "https://github.com/kimliheng95-smos/Khmer-Calculator-Hub",
    screenshot: assetUrl("images/projects/08-khmer-calculator-hub.png"),
    highlights: [
      "GPA · Tax · Salary & More",
      "Firebase Auth & Firestore",
      "All-in-One Calculators",
      "Google Search Console",
    ],
    accentGradient: "from-[#121324] via-[#6366F1]/55 to-[#0C0C0C]",
    googleSearchConsole: true,
  },
];

export interface DemoProjectItem {
  number: string;
  name: string;
  category: string;
  description: string;
  descriptionKh: string;
  purpose: string;
  purposeKh: string;
  languages: string[];
  tech: string[];
  features: string[];
  video: string;
  repoUrl: string;
  badgeBg: string;
  aspect?: "portrait" | "landscape";
}

export type MobileAppItem = DemoProjectItem;

export interface ClientProjectItem {
  number: string;
  name: string;
  nameKh: string;
  client: string;
  clientKh: string;
  category: string;
  description: string;
  descriptionKh: string;
  purpose: string;
  purposeKh: string;
  languages: string[];
  highlights: string[];
  repoUrl: string;
  screenshot: string;
}

export const CLIENT_PROJECTS: ClientProjectItem[] = [
  {
    number: "C1",
    name: "WESDA Football School",
    nameKh: "សាលាបាល់ទាត់ WESDA",
    client: "WESDA Youth & Kids Football Academy",
    clientKh: "សាលាបាល់ទាត់កុមារ & យុវជន WESDA",
    category: "Client Web Portal",
    description:
      "Production client registration & ABA payment portal featuring Cloudflare Workers/Pages Functions Telegram API proxy, SHA-256 QR tamper-detection (MutationObserver), strict CSP security headers, and bilingual KH/EN pricing.",
    descriptionKh:
      "គេហទំព័រចុះឈ្មោះសិស្ស និងផ្ទៀងផ្ទាត់ការបង់ប្រាក់ ABA Bank ជូនសាលាបាល់ទាត់ WESDA — មាន Cloudflare Workers/Pages API ផ្ញើទិន្នន័យចូល Telegram ដោយសុវត្ថិភាព, ប្រព័ន្ធការពារការក្លែងបន្លំ QR (SHA-256 + MutationObserver), Strict CSP Headers និងប្តូរភាសា ខ្មែរ/EN។",
    purpose:
      "Built for WESDA Football School to automate student enrollment & payment verification while protecting ABA Bank QR integrity — combining conversion-focused $15/mo vs $2/day pricing, zero-secret Cloudflare serverless Telegram forwarding, and runtime anti-tamper security.",
    purposeKh:
      "បង្កើតជូនសាលាបាល់ទាត់ WESDA ដើម្បីទទួលការចុះឈ្មោះសិស្ស និងផ្ទៀងផ្ទាត់ការបង់ប្រាក់ ABA Bank ដោយស្វ័យប្រវត្តិចូល Telegram ក្រុមហ៊ុន — ភ្ជាប់ប្រព័ន្ធការពារការប្តូរ QR (SHA-256 + MutationObserver), Strict CSP, គ្មានការបង្ហាញ Secret Token ក្នុងកូដ និងជម្រើសតម្លៃ $15/ខែ ធៀបនឹង $2/ថ្ងៃ។",
    languages: [
      "HTML5 & CSS3",
      "Vanilla JavaScript",
      "Cloudflare Workers & Pages Functions",
      "Telegram Bot API",
      "SHA-256 + MutationObserver + Strict CSP",
    ],
    highlights: [
      "Cloudflare Serverless Telegram Proxy",
      "SHA-256 QR Anti-Tamper Guard",
      "Strict CSP & Security Headers (_headers)",
      "Bilingual KH / EN & ABA Checkout",
    ],
    repoUrl: "https://github.com/kimliheng95-smos/Wesda-Registration",
    screenshot: assetUrl("images/projects/wesda-football-school.jpg"),
  },
  {
    number: "C2",
    name: "Kampong Chhnang Culture & Fine Arts",
    nameKh: "មន្ទីរវប្បធម៌ និងវិចិត្រសិល្បៈ ខេត្តកំពង់ឆ្នាំង",
    client: "Dept. of Culture & Fine Arts, Kampong Chhnang",
    clientKh: "មន្ទីរវប្បធម៌ និងវិចិត្រសិល្បៈ ខេត្តកំពង់ឆ្នាំង",
    category: "Client Gov System",
    description:
      "Full-stack civil servant intake & official card system backed by Node.js, Cloudflare Pages Functions, Neon PostgreSQL (staff_records), and Telegram Bot notifications — featuring 4×6 photo upload, Khmer numerals (០-៩), live card preview, and PDF/PNG export.",
    descriptionKh:
      "ប្រព័ន្ធ Full-Stack ចុះឈ្មោះ និងគ្រប់គ្រងប្រវត្តិរូបមន្ត្រីរាជការជូនមន្ទីរវប្បធម៌ ខេត្តកំពង់ឆ្នាំង — ភ្ជាប់ Node.js, Cloudflare Pages Functions API, Neon PostgreSQL Database (staff_records) និង Telegram Bot, បញ្ចូលរូប ៤×៦, ប្តូរលេខខ្មែរ (០-៩), មើលកាតផ្លូវការជាក់ស្តែង និងទាញយក PDF/PNG។",
    purpose:
      "Engineered for the Kampong Chhnang Provincial Department of Culture and Fine Arts to digitize staff intake records into Neon PostgreSQL and send instant formatted notifications to Telegram via Cloudflare Pages Functions, while generating print-ready Ministry profile cards.",
    purposeKh:
      "បង្កើតជូនមន្ទីរវប្បធម៌ និងវិចិត្រសិល្បៈ ខេត្តកំពង់ឆ្នាំង ដើម្បីធ្វើឌីជីថលនីយកម្មទិន្នន័យមន្ត្រីរាជការរក្សាទុកក្នុង Neon PostgreSQL និងផ្ញើរបាយការណ៍ស្វ័យប្រវត្តិទៅ Telegram តាមរយៈ Cloudflare Pages Functions ព្រមទាំងបង្កើតកាតផ្លូវការសម្រាប់បោះពុម្ព PDF និង PNG។",
    languages: [
      "JavaScript (ES Modules) & Node.js",
      "Cloudflare Pages Functions & Wrangler",
      "Neon PostgreSQL (schema.sql)",
      "Telegram Bot API",
      "HTML5, CSS3 & Print/PNG Export",
    ],
    highlights: [
      "Neon PostgreSQL + Cloudflare Functions",
      "Automated Telegram Staff Reporting",
      "Live Official Card & Khmer Numerals (០-៩)",
      "One-Click Print / PDF & PNG Export",
    ],
    repoUrl: "https://github.com/kimliheng95-smos/Kampung-Chnang-Provincial-Culture-Register",
    screenshot: assetUrl("images/projects/kampong-chhnang-culture-system.jpg"),
  },
];

export const MOBILE_APPS: MobileAppItem[] = [
  {
    number: "M1",
    name: "CINEFLOW",
    category: "Cinema Booking App",
    description:
      "Full-stack cinema ticketing & branch operations platform combining a Flutter mobile app, Laravel 12 Modular Monolith API, and Angular 22 Admin & Staff Dashboard.",
    descriptionKh:
      "ប្រព័ន្ធកក់សំបុត្រកុន និងគ្រប់គ្រងរោងកុនពេញលេញ ដែលរួមបញ្ចូលកម្មវិធី Flutter, API Laravel 12 និងផ្ទាំងគ្រប់គ្រង Angular 22 Admin Dashboard។",
    purpose:
      "Engineered to eliminate double-booked seats under concurrency and deliver seamless mobile cinema booking — letting customers reserve seats, pay via Bakong KHQR (USD/KHR), receive single-use offline QR E-Tickets, and let gate staff validate tickets in real time.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងការពារការកក់កៅអីជាន់គ្នា និងផ្តល់ភាពងាយស្រួលក្នុងការកក់សំបុត្រកុន — អតិថិជនអាចរើសកៅអី បង់ប្រាក់តាម Bakong KHQR ទទួល E-Ticket QR ប្រើ Offline ចំណែកបុគ្គលិកស្កេនចូលរោងកុនបានភ្លាមៗ។",
    languages: [
      "Dart (Flutter + GetX + Dio)",
      "PHP 8.2 (Laravel 12 Sanctum)",
      "TypeScript (Angular 22 Admin)",
      "MySQL / MariaDB + Redis",
      "Blade, SCSS & Firebase FCM",
    ],
    tech: ["Flutter", "Dart", "Laravel 12", "PHP 8.2", "Angular 22", "MySQL", "Bakong KHQR"],
    features: [
      "Movie Carousel & Showtimes",
      "Concurrency-Safe Seat Lock",
      "Bakong / KHQR Checkout",
      "Offline Cryptographic QR Pass",
    ],
    video: assetUrl("videos/cineflow-demo.mp4"),
    repoUrl: "https://github.com/kimliheng95-smos/CENEFLOW-Movie",
    badgeBg: "bg-[#F9A8D4]",
    aspect: "portrait",
  },
  {
    number: "M2",
    name: "LH Fashion",
    category: "Mobile E-Commerce App",
    description:
      "Full-stack Flutter clothing e-commerce app powered by Laravel REST API, MySQL, Firebase Authentication, Cloud Firestore, and Dynamic ABA / Bakong KHQR checkout.",
    descriptionKh:
      "កម្មវិធីទិញសម្លៀកបំពាក់ដោយ Flutter ភ្ជាប់ Laravel REST API, MySQL, Firebase Auth, Cloud Firestore និងបង្កើត QR បង់ប្រាក់ ABA/Bakong ដោយស្វ័យប្រវត្តិ។",
    purpose:
      "Built as a complete Final Laravel & Flutter project to power modern mobile fashion retail — offering Firebase email sign-in, live clothing catalog from MySQL, size/colorway selection with Fly-to-Cart animation, order tracking, and Dynamic EMVCo KHQR payment.",
    purposeKh:
      "បង្កើតឡើងជាគម្រោងបញ្ចប់វគ្គ Laravel & Flutter ក្នុងគោលបំណងផ្តល់បទពិសោធន៍ទិញសម្លៀកបំពាក់តាមទូរស័ព្ទទំនើប ដែលភ្ជាប់ Firebase Auth, កាតាឡុកទំនិញពី MySQL, កត់ត្រាការបញ្ជាទិញ និងបង់ប្រាក់ ABA/Bakong KHQR។",
    languages: [
      "Dart (Flutter Material 3 + GetX)",
      "PHP (Laravel REST API)",
      "MySQL (product_db)",
      "Firebase Auth & Cloud Firestore",
      "EMVCo Dynamic KHQR (CRC-16)",
    ],
    tech: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "Firebase Auth", "Firestore", "KHQR"],
    features: [
      "Firebase Auth & Live Catalog",
      "Fly-to-Cart & Favorites",
      "Dynamic ABA / Bakong KHQR",
      "Order History & EN/KH UI",
    ],
    video: assetUrl("videos/lh-fashion-demo.mp4"),
    repoUrl: "https://github.com/kimliheng95-smos/Final-Laravel-Project",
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
      "Full-stack bilingual (Khmer & English) University ERP built with React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Recharts, and Laravel 13 PHP API.",
    descriptionKh:
      "ប្រព័ន្ធគ្រប់គ្រងសាលារៀន ZENO University (ខ្មែរ & អង់គ្លេស) សាងសង់ដោយ React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Recharts និង Backend Laravel 13 PHP API។",
    purpose:
      "Created to digitize university and school administration in one unified ERP — streamlining student/teacher records, course & class enrollments, bilingual attendance & schedule PDF exports, exams, tuition collection analytics, and QR batch ID card printing.",
    purposeKh:
      "បង្កើតឡើងក្នុងគោលបំណងធ្វើទំនើបកម្មការងាររដ្ឋបាលសាលារៀន និងសាកលវិទ្យាល័យឱ្យទៅជាប្រព័ន្ធឌីជីថលរួមតែមួយ — គ្រប់គ្រងសិស្ស-គ្រូ ថ្នាក់រៀន ការចុះឈ្មោះ វត្តមាន និងកាលវិភាគ (Export PDF ខ្មែរ/អង់គ្លេស) ការបង់ថ្លៃសិក្សា និង Print កាតសម្គាល់ខ្លួនមាន QR Code។",
    languages: [
      "TypeScript (React 19 + Vite 8)",
      "PHP 8.3 (Laravel 13 + Sanctum)",
      "Tailwind CSS v4 + shadcn/ui",
      "Recharts + Blade + CSS3",
      "SQLite + Docker",
    ],
    tech: ["React 19", "TypeScript", "Laravel 13", "PHP 8.3", "Tailwind CSS v4", "SQLite", "Docker"],
    features: [
      "Dashboard Analytics & Tuition KPIs",
      "Student & Teacher Batch ID Card Print",
      "Attendance & Schedule PDF Export (KH/EN)",
      "Courses, Enrollments, Exams & Fees",
    ],
    video: assetUrl("videos/school-management-system-demo.mp4"),
    repoUrl: "https://github.com/kimliheng95-smos/ZENO-School",
    badgeBg: "bg-[#FACC15]",
    aspect: "landscape",
  },
];

export type CertificateCategory =
  | "All"
  | "Cloud & DevOps"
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
    title: "AWS Academy Graduate - Cloud Foundations - Training Badge",
    issuer: "AWS Academy (Amazon Web Services)",
    shortIssuer: "AWS Academy",
    type: "Certificate of Completion",
    category: "Cloud & DevOps",
    date: "November 14, 2026",
    recipient: "Kim Liheng",
    score: null,
    distinction: false,
    statusLabel: "20 Hours Completed",
    credentialId: "ZN14hPY8",
    verifyUrl: "https://www.credly.com/go/ZN14hPY8",
    verifyLabel: "credly.com/go/ZN14hPY8",
    signatory: null,
    description:
      "Completed the 20-hour AWS Academy Cloud Foundations course and earned the official digital training badge issued on 11/14/2026.",
    image: assetUrl("images/certificates/aws-academy-cloud-foundations.jpg"),
  },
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
  "Cloud & DevOps",
  "Backend & APIs",
  "Frontend & Web",
  "Databases",
  "Full-Stack & Mobile",
];

export interface AcademicCourseInfo {
  code: string;
  label: string;
  labelKh: string;
}

export interface AcademicSubjectScore extends AcademicCourseInfo {
  score: number;
  maxScore: number;
}

export interface GradedSubjectScore extends AcademicSubjectScore {
  percent: number;
  grade: string;
  points: number;
}

export function scoreToGradeInfo(
  score: number,
  maxScore = 100
): { percent: number; grade: string; points: number } {
  const percent = (score / maxScore) * 100;
  if (percent >= 85) return { percent, grade: "A", points: 4.0 };
  if (percent >= 80) return { percent, grade: "B+", points: 3.5 };
  if (percent >= 70) return { percent, grade: "B", points: 3.0 };
  if (percent >= 65) return { percent, grade: "C+", points: 2.5 };
  if (percent >= 50) return { percent, grade: "C", points: 2.0 };
  return { percent, grade: "F", points: 0.0 };
}

export const YEAR1_SEMESTER1_COURSES: AcademicCourseInfo[] = [
  { code: "A+ I", label: "A+ Computer Repairing I", labelKh: "ការជួសជុលកុំព្យូទ័រ A+ វគ្គទី១" },
  { code: "C++", label: "C++ Programming", labelKh: "ការសរសេរកូដភាសា C++" },
  { code: "OA", label: "Office Application", labelKh: "កម្មវិធីការិយាល័យ" },
  { code: "DS I", label: "Data Structure I", labelKh: "រចនាសម្ព័ន្ធទិន្នន័យ វគ្គទី១" },
  { code: "HIST", label: "History", labelKh: "ប្រវត្តិសាស្ត្រ" },
  { code: "MGT", label: "Management", labelKh: "គ្រប់គ្រងទូទៅ" },
  { code: "CM", label: "Computer Mathematics", labelKh: "គណិតវិទ្យាកុំព្យូទ័រ" },
  { code: "GD I", label: "Graphic Design I", labelKh: "ការរចនាក្រាហ្វិក វគ្គទី១" },
  { code: "ENG 1", label: "English 1", labelKh: "ភាសាអង់គ្លេស វគ្គទី១" },
];

export const YEAR2_SEMESTER1_COURSES: AcademicCourseInfo[] = [
  { code: "NET I", label: "Networking I", labelKh: "បណ្តាញកុំព្យូទ័រ វគ្គទី១" },
  { code: "C# II", label: "C# Programming II", labelKh: "ការសរសេរកូដភាសា C# វគ្គទី២" },
  { code: "WD II", label: "Web Development II", labelKh: "ការអភិវឌ្ឍន៍គេហទំព័រ វគ្គទី២" },
  { code: "DATA", label: "Data Modeling", labelKh: "ការរចនាគំរូទិន្នន័យ" },
  { code: "DSA I", label: "Database Server Applications I", labelKh: "កម្មវិធីម៉ាស៊ីនមេមូលដ្ឋានទិន្នន័យ វគ្គទី១" },
  { code: "SP I", label: "Studio and Photography I", labelKh: "ស្ទូឌីយោ និងការថតរូប វគ្គទី១" },
  { code: "C A/C", label: "Cost Accounting / Computerized Accounting", labelKh: "គណនេយ្យថ្លៃដើម ឬគណនេយ្យកុំព្យូទ័រ" },
  { code: "GD III", label: "Graphic Design III", labelKh: "ការរចនាក្រាហ្វិក វគ្គទី៣" },
  { code: "UX/UI", label: "User Experience / User Interface Design", labelKh: "ការរចនាបទពិសោធន៍ និងផ្ទៃអ្នកប្រើប្រាស់" },
];

const RAW_YEAR1_SCORES: AcademicSubjectScore[] = [
  { code: "A/C T", label: "Accounting", labelKh: "គណនេយ្យ", score: 99, maxScore: 100 },
  { code: "A+ II T", label: "A+ Computer Repairing II", labelKh: "ការជួសជុលកុំព្យូទ័រ A+ វគ្គទី២", score: 100, maxScore: 100 },
  { code: "C# I T", label: "C# Programming I", labelKh: "ការសរសេរកូដភាសា C# វគ្គទី១", score: 98, maxScore: 100 },
  { code: "CC T", label: "Culture & Civilisation", labelKh: "វប្បធម៌ និងអរិយធម៌", score: 95, maxScore: 100 },
  { code: "DS II T", label: "Data Structure II", labelKh: "រចនាសម្ព័ន្ធទិន្នន័យ វគ្គទី២", score: 93, maxScore: 100 },
  { code: "ENG 2 T", label: "English 2", labelKh: "ភាសាអង់គ្លេស វគ្គទី២", score: 85, maxScore: 100 },
  { code: "GD II T", label: "Graphic Design II", labelKh: "ការរចនាក្រាហ្វិក វគ្គទី២", score: 75, maxScore: 90 },
  { code: "PR T", label: "Public Relations", labelKh: "ទំនាក់ទំនងសាធារណៈ", score: 80, maxScore: 90 },
  { code: "WD I T", label: "Web Development I", labelKh: "ការអភិវឌ្ឍន៍គេហទំព័រ វគ្គទី១", score: 99, maxScore: 100 },
];

const GRADED_YEAR1_SUBJECTS: GradedSubjectScore[] = RAW_YEAR1_SCORES.map((item) => ({
  ...item,
  ...scoreToGradeInfo(item.score, item.maxScore),
}));

const TOTAL_SCORE = GRADED_YEAR1_SUBJECTS.reduce((sum, item) => sum + item.score, 0);
const MAX_SCORE = GRADED_YEAR1_SUBJECTS.reduce((sum, item) => sum + item.maxScore, 0);
const GRADE_POINTS_SUM = GRADED_YEAR1_SUBJECTS.reduce((sum, item) => sum + item.points, 0);
const AVG_PERCENT = (TOTAL_SCORE / MAX_SCORE) * 100;

export const YEAR1_ACADEMIC_RESULT = {
  institution: "SETEC Institute",
  institutionKh: "វិទ្យាស្ថានស៊ីតិក (SETEC Institute)",
  logo: assetUrl("images/setec-logo.png"),
  transcriptImage: assetUrl("images/setec-year1-result.jpg"),
  group: "Group SX11 · Final Semester 2",
  program: "Year 1 Basic (Foundation Year) Completed",
  programKh: "លទ្ធផលបញ្ចប់ថ្នាក់មូលដ្ឋានគ្រឹះ ឆ្នាំទី ១ (Year 1 Basic)",
  currentStatus: "Currently Year 2 MIS Student",
  currentStatusKh: "បច្ចុប្បន្ន៖ និស្សិតឆ្នាំទី ២ ជំនាញ MIS",
  studentNo: "No. 12",
  dob: "28/09/07",
  semester1Courses: YEAR1_SEMESTER1_COURSES,
  year2Sem1Courses: YEAR2_SEMESTER1_COURSES,
  subjects: GRADED_YEAR1_SUBJECTS,
  subjectCount: GRADED_YEAR1_SUBJECTS.length,
  totalScore: TOTAL_SCORE,
  maxScore: MAX_SCORE,
  averagePercent: AVG_PERCENT.toFixed(2),
  gradePointsSum: GRADE_POINTS_SUM.toFixed(2),
  gpa: (GRADE_POINTS_SUM / GRADED_YEAR1_SUBJECTS.length).toFixed(2),
  overallGrade: scoreToGradeInfo(TOTAL_SCORE, MAX_SCORE).grade,
};
