# Kim Liheng — Software Developer Portfolio

Personal portfolio website for **Kim Liheng**, a Year 2 Management Information Systems (MIS) student at **SETEC Institute** in Phnom Penh, Cambodia, built around two core engineering specialties:

**`01 Full-Stack Web` + `02 Full-Stack Mobile App` = `Software Developer`**

Designed in a **Dark Obsidian Minimalist Developer** UI style with matte charcoal surfaces (`#111111` / `#171717`), warm copper-orange accents (`#DF7F59`), emerald/amber status pills, subtle hairline borders (`#27272A`), pixel/mono branding (`KIM {លីហេង}`), horizon glow arc, and clean horizontal list cards with checkmark detail modals.

- **Career Objective / Target Role:** Actively seeking a **Junior Software Developer Internship** (Full-Stack Web & Flutter Mobile App)
- **Repository:** <https://github.com/kimliheng95-smos/Portfolio>
- **GitHub Pages URL:** <https://kimliheng95-smos.github.io/Portfolio/> *(requires `Settings -> Pages -> Source: GitHub Actions` enabled on the repository)*
- **GitHub Profile:** <https://github.com/kimliheng95-smos>
- **Telegram:** <https://t.me/Heng77777> (`@Heng77777`)

---

## Features
 
- **Bilingual UI (`EN | ខ្មែរ`):** Instant toggle between English and Khmer across navigation, hero copy, specialties, projects, certificates, contact form, and footer (`src/data/translations.ts`).
- **Minimal Dark Sticky Navbar & Interactive Spotlight Hero (`HeroSection.tsx`):** Clean obsidian navigation bar (`KIM {លីហេង}` + mobile quick-jump strip), behind-portrait dual opposite-scrolling typography marquee, centered transparent portrait (`public/images/profile.png`) with cursor/touch spotlight hover swap to the Suit-Up reveal (`public/images/profile-armor.png`), internship goal banner, and 7 core tech tiles.
- **Dual-Row Auto-Scrolling Website Marquee:** Continuous bidirectional marquee (`MarqueeSection.tsx`) displaying real PNG screenshots of all 8 deployed websites (top row moving left-to-right, bottom row moving right-to-left, pausing on hover).
- **2 Core Engineering Tracks (`AboutSection.tsx`):**
  - `01` **Full-Stack Web:** React, Next.js, Angular, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Java, Spring Boot, PHP, Laravel, Node.js, REST API, MySQL, PostgreSQL, Neo4j.
  - `02` **Full-Stack Mobile App:** Flutter, Dart, Cross-Platform UI, State Management, REST API, Laravel, Spring Boot, Firebase, MySQL, PostgreSQL.
- **Featured Projects, Web System & Mobile App Video Demos (`ProjectsSection.tsx`):** Filterable showcase (`All`, `Web Systems`, `Mobile Apps`, `Web Apps`, `E-Commerce`, `Games`) featuring 1 Full-Stack School Management System (`ZENO University`), 2 Flutter mobile apps (`CINEFLOW`, `LH Fashion`) with playable MP4 demo videos & modal viewer, and 8 live websites (`1280x800` PNGs) — every project displays verified GitHub languages/tech stacks, bilingual EN/KH purpose, an interactive detail modal, and direct GitHub repository links.
- **Certificates & Credentials (`CertificatesSection.tsx`):** 16 verified certificates with summary counters, category filters (`All`, `Cloud & DevOps`, `Backend & APIs`, `Frontend & Web`, `Databases`, `Full-Stack & Mobile`), and an interactive detail modal supporting keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`) and Previous/Next buttons.
- **SETEC Institute Logo, Year 1 Basic Results & Contact (`AboutSection.tsx` / `ContactSection.tsx`):** Showcases the official SETEC Institute logo (`public/images/setec-logo.png`), current **Year 2 MIS Student** status, and full **Year 1 Basic (Group SX11 Final Semester 2)** academic record (`824 / 880` Total · `93.64%` Average · **`3.94 / 4.00` GPA**) with a modal preview of the official score sheet (`public/images/setec-year1-result.jpg`), milestone cards, Telegram contact form, and minimal dark `#0B0B0C` footer.
- **Optional Express Contact API (`backend/server.js`):** Standalone Node.js + Express backend relaying `POST /api/contact` submissions to a Telegram bot via `.env` configuration.

---

## Tech Stack

### Frontend (`frontend/`)
- **Framework:** React `^18.3.1`, React DOM `^18.3.1`
- **Language:** TypeScript `^5.6.3`
- **Build Tool:** Vite `^5.4.11` (`base: "./"` for subpath / GitHub Pages compatibility)
- **Styling:** Tailwind CSS `^3.4.1`, PostCSS `^8.4.49`, Autoprefixer `^10.4.20`
- **Animations:** Framer Motion `^12.38.0` + CSS GPU-composited marquee keyframes
- **Icons:** Lucide React `^0.344.0`
- **Fonts:** Google Fonts (`Space Grotesk`, `Plus Jakarta Sans`, `Kantumruy Pro`)

### Backend (`backend/`)
- **Runtime & Server:** Node.js, Express `^5.3.0`
- **Middleware & Config:** `cors` `^2.8.6`, `dotenv` `^18.0.10`, `nodemon` `^3.1.14` (dev)

### Deployment (`.github/workflows/deploy.yml`)
- **CI/CD:** GitHub Actions building `frontend/` on Node.js `20` and publishing `frontend/dist` with `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.
---
## Project Structure
```text
Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # GitHub Pages CI/CD build & deploy workflow
├── backend/
│   ├── .gitignore                      # Ignores node_modules/ and .env
│   ├── package.json                    # Express 5 backend manifest & scripts
│   ├── package-lock.json
│   └── server.js                       # Express POST /api/contact -> Telegram Bot API
└── frontend/
    ├── .gitignore                      # Ignores node_modules/, dist/, .DS_Store
    ├── index.html                      # Vite HTML entry with Google Fonts
    ├── package.json                    # React, TS, Vite, Tailwind, Framer Motion
    ├── package-lock.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── tsconfig.json
    ├── vite.config.ts                  # Vite config with base: "./"
    ├── public/
    │   ├── images/
    │   │   ├── profile.png             # Transparent cutout portrait photo (Navy blazer & white tee)
    │   │   ├── profile-armor.png       # Aligned Suit-Up hover spotlight reveal PNG
    │   │   ├── setec-logo.png          # Official SETEC Institute logo
    │   │   ├── setec-year1-result.jpg  # Year 1 Basic (Group SX11 Final Semester 2) score sheet
    │   │   ├── certificates/           # 16 certificate images (.png / .jpg)
    │   │   └── projects/               # 8 website UI screenshots (01..08 .png)
    │   └── videos/
    │       ├── cineflow-demo.mp4                 # CINEFLOW Flutter app demo video
    │       ├── lh-fashion-demo.mp4               # LH Fashion Flutter app demo video
    │       └── school-management-system-demo.mp4 # ZENO University School Management System demo video
    └── src/
        ├── App.tsx                     # Main app shell & language state (en / kh)
        ├── main.tsx                    # React root mount
        ├── index.css                   # Tailwind entry, Dark Obsidian/Copper tokens & marquee keyframes
        ├── vite-env.d.ts               # Vite client types
        ├── components/
        │   ├── FadeIn.tsx              # Framer Motion scroll-reveal wrapper
        │   └── Magnet.tsx              # requestAnimationFrame magnetic pointer effect
        ├── data/
        │   ├── portfolioData.ts        # Core tracks, 22 skills, 8 websites, 2 mobile apps, 1 web system, 16 certificates
        │   └── translations.ts         # Bilingual EN & KH text dictionary
        └── sections/
            ├── HeroSection.tsx         # Minimal dark navbar, mobile quick-jump, behind-portrait marquee & spotlight swap
            ├── MarqueeSection.tsx      # Dual opposite-direction auto website marquee
            ├── AboutSection.tsx        # Profile tabs, SETEC logo, 2 core tracks & 22 technology tags
            ├── ProjectsSection.tsx     # Filter pills, horizontal row cards & emerald checkmark detail modals
            ├── CertificatesSection.tsx # Filterable 16-certificate grid & dark detail modal
            └── ContactSection.tsx      # SETEC Year 1 GPA/Year 2 progress, milestones, contact form & dark footer
```

---

## Tech Skills (`22` Total)

| Track | Technologies |
| :--- | :--- |
| **Full-Stack Web** | `HTML5`, `CSS3`, `JavaScript`, `TypeScript`, `Bootstrap`, `Tailwind CSS`, `Angular`, `React`, `Next.js`, `Java`, `Spring Boot`, `PHP`, `Laravel`, `Node.js`, `REST API`, `Neo4j`, `MySQL`, `PostgreSQL` |
| **Full-Stack Mobile App** | `Flutter`, `Dart`, `REST API`, `Laravel`, `Spring Boot`, `AWS Cloud`, `Firebase`, `MySQL`, `PostgreSQL` |

---

## Web System Project (`1` School Management System with Video Demo)

| # | System Name | Languages & Tech Stack | Purpose (គោលបំណង) | GitHub Repository & Demo |
| :--- | :--- | :--- | :--- | :--- |
| `S1` | **ZENO University** | **TypeScript**, **React 19**, **Vite 8**, **Tailwind CSS v4**, **shadcn/ui**, **Recharts**, **PHP 8.3**, **Laravel 13** (Sanctum API), **Blade**, **SQLite**, **Docker** | Digitize university & school administration in one bilingual (`EN / KH`) ERP with Dark/Light mode — managing students, teachers, courses, enrollments, attendance & schedule PDF exports (`KH/EN`), exams, tuition analytics, and QR/barcode batch ID card printing. | [ZENO-School](https://github.com/kimliheng95-smos/ZENO-School) · `public/videos/school-management-system-demo.mp4` |

---

## Mobile App Projects (`2` Flutter Apps with Video Demos)

| # | App Name | Languages & Tech Stack | Purpose (គោលបំណង) | GitHub Repository & Demo |
| :--- | :--- | :--- | :--- | :--- |
| `M1` | **CINEFLOW** | **Dart**, **Flutter** (GetX, Dio, `qr_flutter`), **PHP 8.2**, **Laravel 12** Modular Monolith API (Sanctum), **TypeScript**, **Angular 22** Admin Dashboard, **MySQL / MariaDB** (InnoDB `FOR UPDATE`), **Redis**, **Firebase Cloud Messaging**, **Bakong KHQR** | Full-stack cinema ticketing and branch operations ecosystem built to prevent double-booked seats under concurrency, let customers book seats & pay via Bakong KHQR (`USD / KHR`), receive single-use offline cryptographic QR E-Tickets, and enable staff QR gate check-in. | [CENEFLOW-Movie](https://github.com/kimliheng95-smos/CENEFLOW-Movie) · `public/videos/cineflow-demo.mp4` |
| `M2` | **LH Fashion** | **Dart**, **Flutter** (Material 3, GetX, `qr_flutter`, `shared_preferences`), **PHP**, **Laravel REST API**, **MySQL** (`product_db`), **Firebase Auth**, **Cloud Firestore**, **Dynamic EMVCo ABA/Bakong KHQR** (`CRC-16`) | Built as a complete Final Laravel & Flutter fashion e-commerce mobile app — combining Firebase email authentication, live clothing inventory served by Laravel + MySQL, size/colorway selection with Fly-to-Cart animation, order tracking, EN/KH UI, and dynamic KHQR checkout. | [Final-Laravel-Project](https://github.com/kimliheng95-smos/Final-Laravel-Project) · `public/videos/lh-fashion-demo.mp4` |

---

## Featured Websites (`8` Live Websites)

> **Officially Published & Indexed on Google Search Console (`4` Websites):**
> - **Khmer Calculator Hub** (`08`) · **Khmer Life Helper** (`07`) · **Romduol Arcade Game** (`04`) · **Khmer Card Arena** (`02`)

| # | Project Name | Category | Languages & Tech Stack | Purpose (គោលបំណង) | Google Search Console & Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | **25 Provinces of Cambodia** | Web Apps | **HTML5**, **CSS3**, **JavaScript**, HTML Image Map (`<map>`/`<area>`), Font Awesome | Created at SETEC Institute to help students and travelers explore all 25 Cambodian provinces interactively by clicking regions on the Cambodia map or navbar to read Khmer provincial guides. | [GitHub](https://github.com/kimliheng95-smos/25-Country-in-Cambodia-SETEC.github.io) · [Live Site](https://kimliheng95-smos.github.io/25-Country-in-Cambodia-SETEC.github.io/) · `public/images/projects/01-provinces.png` |
| `02` | **Khmer Card Arena** | Games | **Java 17**, **Spring Boot 4** (WebSocket/STOMP, Security + JWT, Data JPA), **TypeScript**, **Angular 22**, **Tailwind CSS v4**, **PostgreSQL**, **HTML5 / CSS3**, **Docker** | Built as a real-time multiplayer gaming platform where friends open private/public rooms (`2–6` players) to play Pok Deng PvP, Tien Len, Khmer Dice / Sic Bo, and Baccarat with AI bots, live chat, and win/loss stats. | **Google Search Console** · [GitHub](https://github.com/kimliheng95-smos/khmer-card-arena) · [Live Site](https://kimliheng95-smos.github.io/khmer-card-arena/) · `public/images/projects/02-khmer-card-arena.png` |
| `03` | **HengShop Guitar Store** | E-Commerce | **HTML5**, **CSS3**, **JavaScript**, Font Awesome, Multi-page `EN / ខ្មែរ` | Built as a specialized bilingual e-commerce storefront helping guitarists and buyers browse acoustic guitars, electric guitars, and accessories cleanly with a shopping cart badge. | [GitHub](https://github.com/kimliheng95-smos/Heng-Store-for-guitar) · [Live Site](https://kimliheng95-smos.github.io/Heng-Store-for-guitar/pages/en/index.html) · `public/images/projects/03-guitar-store.png` |
| `04` | **Romduol Arcade Game** | Games | **TypeScript**, **Angular 22** (+ SSR), **Tailwind CSS v4**, **HTML5**, **CSS3**, **Java 17**, **Spring Boot 4**, **Docker** | Created to bring 10 classic childhood games (Super Mario, Contra, Tank 1990, Pac-Man, Snake, Tetris, Bomberman, Galaga, Brick Breaker, Flappy Bird) to desktop and mobile browsers — offline-ready, no login required, with `localStorage` high scores. | **Google Search Console** · [GitHub](https://github.com/kimliheng95-smos/Romduol-Arcade-Game) · [Live Site](https://kimliheng95-smos.github.io/Romduol-Arcade-Game/) · `public/images/projects/04-romduol-arcade.png` |
| `05` | **Heng's GameStore** | E-Commerce | **HTML5**, **CSS3**, **JavaScript**, Bilingual `EN / ខ្មែរ` | Built as a dark-themed digital PC game storefront enabling gamers to browse pre-installed Steam titles by genre (Horror, Racing, Trending), filter in real time, and manage a cart. | [GitHub](https://github.com/kimliheng95-smos/Heng-Stream-Game) · [Live Site](https://kimliheng95-smos.github.io/Heng-Stream-Game/) · `public/images/projects/05-heng-gamestore.png` |
| `06` | **LH Store** | E-Commerce | **HTML5**, **CSS3**, **JavaScript**, AOS Scroll Animations, Bilingual `EN / ខ្មែរ` | Developed as the SETEC Year 1 Final Project to deliver a 12-page bilingual (`EN` & `KH`) multi-category e-commerce store covering Health & Beauty, Men's Fashion, Kitchen, and Food & Drinks. | [GitHub](https://github.com/kimliheng95-smos/LH-Store-Setec-Year1.github.io) · [Live Site](https://kimliheng95-smos.github.io/LH-Store-Setec-Year1.github.io/) · `public/images/projects/06-lh-store.png` |
| `07` | **Khmer Life Helper** | Web Apps | **JavaScript** (ES Modules), **React 19**, **React Router v7**, **Vite 8**, **Bootstrap 5** + Icons, **HTML5 / CSS3**, `localStorage` | Designed to empower Cambodian students and youth to **build CVs (CV Builder)**, follow structured **learning roadmaps**, explore scholarships & career paths, budget daily expenses, and track a personalized **12-week roadmap**. | **Google Search Console** · [GitHub](https://github.com/kimliheng95-smos/khmer-life-helper) · [Live Site](https://kimliheng95-smos.github.io/khmer-life-helper/) · `public/images/projects/07-khmer-life-helper.png` |
| `08` | **Khmer Calculator Hub** | Web Apps | **HTML5**, **JavaScript** (ES Modules), **CSS3**, **Vite 8**, **Firebase Authentication**, **Cloud Firestore**, `localStorage` | Built as an all-in-one online calculator computing everything — **GPA**, **Tax**, **Salary**, personal finance, and academic computations — upgraded to Vite + Firebase Auth + Cloud Firestore to persist authenticated user calculation history on the cloud. | **Google Search Console** · [GitHub](https://github.com/kimliheng95-smos/Khmer-Calculator-Hub) · [Live Site](https://kimliheng95-smos.github.io/Khmer-Calculator-Hub/) · `public/images/projects/08-khmer-calculator-hub.png` |

### Other Public Repositories on GitHub (`kimliheng95-smos`)

- **[khmer-photomath](https://github.com/kimliheng95-smos/khmer-photomath):** **TypeScript** (`Angular 22`), **Tailwind CSS v4**, **Java 21** (`Spring Boot 4.2.0`), **PostgreSQL**, **Docker** — Bilingual (`ខ្មែរ / EN`) step-by-step math solver web app with Khmer/Arabic numeral toggle, camera/photo OCR review, interactive math keyboard, SVG graph preview, and bookmarked history.
- **[Bookvers.github.io](https://github.com/kimliheng95-smos/Bookvers.github.io):** **HTML5**, **CSS3**, Multi-page Bilingual (`EN / ខ្មែរ`) — Online bookstore web UI featuring genres (Fantasy, History, Manga, Mystery, Romance, Self-Help), New Arrivals, Authors, Wishlist, Cart, and Profile pages.

---

## Certificates (`16` Credentials)

Summary metrics displayed in `CertificatesSection.tsx`: **`16`** Total Certificates · **`5`** Issuing Organizations · **`11`** With Distinction · **`10`** 100% Skill Scores.

| # | Certificate Title | Issuer | Category | Date Issued | Score / Status | Credential ID / Verification | Asset File |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **AWS Academy Graduate - Cloud Foundations - Training Badge** | AWS Academy | Cloud & DevOps | Nov 14, 2026 | 20 Hours Completed | `credly.com/go/ZN14hPY8` | `aws-academy-cloud-foundations.jpg` |
| 2 | **Neo4j Certified Professional** | Neo4j GraphAcademy | Databases | Dec 8, 2026 | Certified Professional | `fadaeed3-7a3f-4d83-9b52-ec3638932367` | `neo4j-certified-professional.png` |
| 3 | **Basic/Advance Flutter, Dart, API, Laravel & Project Courses** | ETEC Center | Full-Stack & Mobile | Jul 15, 2026 | I.T Training Completed | `2608219 ETEC` | `etec-flutter-dart-api-laravel.jpg` |
| 4 | **API Design and Integration** | Science of Apps | Backend & APIs | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-api-design-and-integration.jpg` |
| 5 | **Back-End Development** | Science of Apps | Backend & APIs | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-backend-development.jpg` |
| 6 | **Next.js Development** | Science of Apps | Frontend & Web | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-nextjs-development.jpg` |
| 7 | **Advanced SQL** | Science of Apps | Databases | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-advanced-sql.jpg` |
| 8 | **Database Design & Normalization** | Science of Apps | Databases | Dec 9, 2026 | 95% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-database-design-normalization.jpg` |
| 9 | **Spring Boot** | Science of Apps | Backend & APIs | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-spring-boot.jpg` |
| 10 | **PHP and Laravel Development** | Science of Apps | Backend & APIs | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-php-laravel-development.jpg` |
| 11 | **Java Programming** | Science of Apps | Backend & APIs | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-java-programming.jpg` |
| 12 | **Angular Developer** | Science of Apps | Frontend & Web | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-angular-developer.jpg` |
| 13 | **TypeScript Fundamentals** | Science of Apps | Frontend & Web | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-typescript-fundamentals.jpg` |
| 14 | **JavaScript Fundamentals** | Science of Apps | Frontend & Web | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-javascript-fundamentals.jpg` |
| 15 | **Node.js Development** | Science of Apps | Backend & APIs | Dec 8, 2026 | 87% · Certified | QR / `scienceofapps.com/certification/verify` | `soa-nodejs-development.jpg` |
| 16 | **Angular Fundamentals** | Coddy | Frontend & Web | Dec 8, 2026 | Section Completed | `A1B2C3-D4E5F6` | `coddy-angular-fundamentals.jpg` |

---

## Education, SETEC Year 1 Basic Results & Milestones

- **University:** SETEC Institute · Phnom Penh, Cambodia (`public/images/setec-logo.png`)
- **Current Standing:** **Year 2 Student** in Management Information Systems (MIS)
- **Year 1 Basic Completion (`Group SX11 · Final Semester 2`):**
  - **Total Score:** **`824 / 880`** (`7` subjects out of `100` + `GD II T` & `PR T` out of `90`) · **Average:** **`93.64%`** · **GPA:** **`3.94 / 4.00`** (`35.50 / 9` on Cambodian `4.0` scale from normalized `%`: `85–100% = A/4.00`, `80–84.99% = B+/3.50`, `70–79.99% = B/3.00`) · **Overall Grade:** **`A`**

### Year 1 — Semester 1 Foundation Curriculum (`9` Core Courses Completed)

| Code | Subject (English) | Subject (Khmer) |
| :--- | :--- | :--- |
| `A+ I` | A+ Computer Repairing I | ការជួសជុលកុំព្យូទ័រ A+ វគ្គទី១ |
| `C++` | C++ Programming | ការសរសេរកូដភាសា C++ |
| `OA` | Office Application | កម្មវិធីការិយាល័យ |
| `DS I` | Data Structure I | រចនាសម្ព័ន្ធទិន្នន័យ វគ្គទី១ |
| `HIST` | History | ប្រវត្តិសាស្ត្រ |
| `MGT` | Management | គ្រប់គ្រងទូទៅ |
| `CM` | Computer Mathematics | គណិតវិទ្យាកុំព្យូទ័រ |
| `GD I` | Graphic Design I | ការរចនាក្រាហ្វិក វគ្គទី១ |
| `ENG 1` | English 1 | ភាសាអង់គ្លេស វគ្គទី១ |

### Year 1 — Semester 2 Final Results (`Group SX11 · Final Semester 2`)

| Subject Code | Subject (English & Khmer) | Score | Normalized `%` | Grade | Grade Point |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `A/C T` | Accounting (គណនេយ្យ) | `99 / 100` | `99.00%` | `A` | `4.00` |
| `A+ II T` | A+ Computer Repairing II (ការជួសជុលកុំព្យូទ័រ A+ វគ្គទី២) | `100 / 100` | `100.00%` | `A` | `4.00` |
| `C# I T` | C# Programming I (ការសរសេរកូដភាសា C# វគ្គទី១) | `98 / 100` | `98.00%` | `A` | `4.00` |
| `CC T` | Culture & Civilisation (វប្បធម៌ និងអរិយធម៌) | `95 / 100` | `95.00%` | `A` | `4.00` |
| `DS II T` | Data Structure II (រចនាសម្ព័ន្ធទិន្នន័យ វគ្គទី២) | `93 / 100` | `93.00%` | `A` | `4.00` |
| `ENG 2 T` | English 2 (ភាសាអង់គ្លេស វគ្គទី២) | `85 / 100` | `85.00%` | `A` | `4.00` |
| `GD II T` | Graphic Design II (ការរចនាក្រាហ្វិក វគ្គទី២) | `75 / 90` | `83.33%` | `B+` | `3.50` |
| `PR T` | Public Relations (ទំនាក់ទំនងសាធារណៈ) | `80 / 90` | `88.89%` | `A` | `4.00` |
| `WD I T` | Web Development I (ការអភិវឌ្ឍន៍គេហទំព័រ វគ្គទី១) | `99 / 100` | `99.00%` | `A` | `4.00` |

### Year 2 — Semester 1 Courses (`9` Courses · Currently Studying / កំពុងសិក្សា)

| Code | Subject (English) | Subject (Khmer) | Status |
| :--- | :--- | :--- | :--- |
| `NET I` | Networking I | បណ្តាញកុំព្យូទ័រ វគ្គទី១ | Currently Studying (`កំពុងសិក្សា`) |
| `C# II` | C# Programming II | ការសរសេរកូដភាសា C# វគ្គទី២ | Currently Studying (`កំពុងសិក្សា`) |
| `WD II` | Web Development II | ការអភិវឌ្ឍន៍គេហទំព័រ វគ្គទី២ | Currently Studying (`កំពុងសិក្សា`) |
| `DATA` | Data Modeling | ការរចនាគំរូទិន្នន័យ | Currently Studying (`កំពុងសិក្សា`) |
| `DSA I` | Database Server Applications I | កម្មវិធីម៉ាស៊ីនមេមូលដ្ឋានទិន្នន័យ វគ្គទី១ | Currently Studying (`កំពុងសិក្សា`) |
| `SP I` | Studio and Photography I | ស្ទូឌីយោ និងការថតរូប វគ្គទី១ | Currently Studying (`កំពុងសិក្សា`) |
| `C A/C` | Cost Accounting / Computerized Accounting | គណនេយ្យថ្លៃដើម ឬគណនេយ្យកុំព្យូទ័រ | Currently Studying (`កំពុងសិក្សា`) |
| `GD III` | Graphic Design III | ការរចនាក្រាហ្វិក វគ្គទី៣ | Currently Studying (`កំពុងសិក្សា`) |
| `UX/UI` | User Experience / User Interface Design | ការរចនាបទពិសោធន៍ និងផ្ទៃអ្នកប្រើប្រាស់ | Currently Studying (`កំពុងសិក្សា`) |

1. **Year 1 -> Year 2 Sem 1 (Currently Studying) · SETEC Institute:** Completed Foundation Year (`Year 1 Basic`) with `824/880` (`93.64%`, `3.94 GPA`); currently studying Year 2 Semester 1 (`Networking I`, `C# II`, `Web Development II`, `Data Modeling`, `Database Server Applications I`, `UX/UI`, etc.).
2. **July 2026 · ETEC Center:** Basic/Advance Flutter, Dart, API, Laravel & Project Courses (ID: `2608219 ETEC`, signed by Director Mr. Heng Pheakna).
3. **November – December 2026 · AWS Academy, Neo4j GraphAcademy, Science of Apps & Coddy:** Completed AWS Academy Cloud Foundations (`20 hours`, Credly badge) plus `13` industry & skill certifications (`11` With Distinction, `10` with 100% scores).

---

## Running Locally

### 1. Frontend (Vite + React + TypeScript)

```bash
cd frontend
npm install
npm run dev
```

Build and preview the production bundle:

```bash
cd frontend
npm run build      # runs tsc --noEmit && vite build -> outputs frontend/dist/
npm run preview
```

### 2. Backend (Optional Telegram Contact API)

> Note: The live frontend sends messages directly via `https://t.me/Heng77777?text=...`, so the static GitHub Pages deployment works without running the backend server.

If you want to run the Express contact relay API locally:

```bash
cd backend
npm install
```

Create `backend/.env` with:

```env
PORT=3000
BOT_TOKEN=your_telegram_bot_token
CHAT_ID=your_telegram_chat_id
```

Start the server:

```bash
npm run dev     # nodemon server.js
# or
npm start       # node server.js
```

Endpoint: `POST /api/contact` with JSON body `{ "name": "...", "email": "...", "message": "..." }`.

---

## GitHub Pages Deployment

The workflow at `.github/workflows/deploy.yml` runs automatically on every push to `main` (and supports manual `workflow_dispatch`):

1. Checks out the repository and sets up Node.js 20.
2. Runs `npm ci` and `npm run build` inside `frontend/`.
3. Uploads `frontend/dist` and deploys it to GitHub Pages.

To activate GitHub Pages on the repository (one-time setup):

1. Open **Settings → Pages** in the `kimliheng95-smos/Portfolio` GitHub repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Re-run the workflow in the **Actions** tab (or push to `main`).