# Kim Liheng — Software Developer Portfolio

Personal portfolio website for **Kim Liheng**, a Year 2 Management Information Systems (MIS) student at **SETEC Institute** in Phnom Penh, Cambodia, built around two core engineering specialties:

**`01 Full-Stack Web` + `02 Full-Stack Mobile App` = `Software Developer`**

Designed in a **Neo-Brutalist** UI style with warm cream (`#FFF9E8`), cobalt blue (`#2563EB`), sunny yellow (`#FACC15`), mint green (`#86EFAC`), bubblegum pink (`#F9A8D4`), crisp `2px` dark borders (`#111827`), hard offset shadows, and a curved dark-navy (`#0D152B`) footer.

- **Repository:** <https://github.com/kimliheng95-smos/Portfolio>
- **GitHub Pages URL:** <https://kimliheng95-smos.github.io/Portfolio/> *(requires `Settings -> Pages -> Source: GitHub Actions` enabled on the repository)*
- **GitHub Profile:** <https://github.com/kimliheng95-smos>
- **Telegram:** <https://t.me/Heng77777> (`@Heng77777`)

---

## Features
 
- **Bilingual UI (`EN | ខ្មែរ`):** Instant toggle between English and Khmer across navigation, hero copy, specialties, projects, certificates, contact form, and footer (`src/data/translations.ts`).
- **Top Announcement Ticker & Sticky Navbar:** Blue scrolling status strip (`#2563EB`) and sticky Neo-Brutalist navigation bar with quick skill pills and live stat counters (`8` Websites, `2` Mobile Apps, `1` Web System, `11` Distinctions, `21` Technologies).
- **Interactive Hero Banner:** Cobalt blue hero section paired with a magnetic-hover portrait card (`Magnet.tsx`) showcasing `public/images/profile.png`.
- **Dual-Row Auto-Scrolling Website Marquee:** Continuous bidirectional marquee (`MarqueeSection.tsx`) displaying real PNG screenshots of all 8 deployed websites (top row moving left-to-right, bottom row moving right-to-left, pausing on hover).
- **2 Core Engineering Tracks (`AboutSection.tsx`):**
  - `01` **Full-Stack Web:** React, Next.js, Angular, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Java, Spring Boot, PHP, Laravel, Node.js, REST API, MySQL, PostgreSQL, Neo4j.
  - `02` **Full-Stack Mobile App:** Flutter, Dart, Cross-Platform UI, State Management, REST API, Laravel, Spring Boot, Firebase, MySQL, PostgreSQL.
- **Featured Projects, Web System & Mobile App Video Demos (`ProjectsSection.tsx`):** Filterable showcase (`All`, `Web Systems`, `Mobile Apps`, `Web Apps`, `E-Commerce`, `Games`) featuring 1 Full-Stack School Management System (`ZENO University`), 2 Flutter mobile apps (`CINEFLOW`, `LH Fashion`) with playable MP4 demo videos & modal viewer, alongside 8 live websites (`1280x800` PNGs).
- **Certificates & Credentials (`CertificatesSection.tsx`):** 15 verified certificates with summary counters, category filters (`All`, `Backend & APIs`, `Frontend & Web`, `Databases`, `Full-Stack & Mobile`), and an interactive detail modal supporting keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`) and Previous/Next buttons.
- **Education Speech-Bubble Timeline & Contact (`ContactSection.tsx`):** Milestone cards for SETEC Institute, ETEC Center, and December 2026 certifications, plus a Telegram contact form and curved `#0D152B` footer.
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
    │   │   ├── profile.png             # Cutout portrait photo
    │   │   ├── certificates/           # 15 certificate images (.png / .jpg)
    │   │   └── projects/               # 8 website UI screenshots (01..08 .png)
    │   └── videos/
    │       ├── cineflow-demo.mp4                 # CINEFLOW Flutter app demo video
    │       ├── lh-fashion-demo.mp4               # LH Fashion Flutter app demo video
    │       └── school-management-system-demo.mp4 # ZENO University School Management System demo video
    └── src/
        ├── App.tsx                     # Main app shell & language state (en / kh)
        ├── main.tsx                    # React root mount
        ├── index.css                   # Tailwind entry, Neo-Brutalist classes & marquee keyframes
        ├── vite-env.d.ts               # Vite client types
        ├── components/
        │   ├── FadeIn.tsx              # Framer Motion scroll-reveal wrapper
        │   └── Magnet.tsx              # requestAnimationFrame magnetic pointer effect
        ├── data/
        │   ├── portfolioData.ts        # Core tracks, 21 skills, 8 websites, 2 mobile apps, 1 web system, 15 certificates
        │   └── translations.ts         # Bilingual EN & KH text dictionary
        └── sections/
            ├── HeroSection.tsx         # Top ticker, sticky navbar, sub-nav & hero banner
            ├── MarqueeSection.tsx      # Dual opposite-direction auto website marquee
            ├── AboutSection.tsx        # Profile tabs, 2 core tracks & 21 technology tags
            ├── ProjectsSection.tsx     # 1 Web system demo + 2 mobile app video demos + 8 website cards
            ├── CertificatesSection.tsx # Filterable 15-certificate grid & detail modal
            └── ContactSection.tsx      # Education speech bubbles, contact form & navy footer
```

---

## Tech Skills (`21` Total)

| Track | Technologies |
| :--- | :--- |
| **Full-Stack Web** | `HTML5`, `CSS3`, `JavaScript`, `TypeScript`, `Bootstrap`, `Tailwind CSS`, `Angular`, `React`, `Next.js`, `Java`, `Spring Boot`, `PHP`, `Laravel`, `Node.js`, `REST API`, `Neo4j`, `MySQL`, `PostgreSQL` |
| **Full-Stack Mobile App** | `Flutter`, `Dart`, `REST API`, `Laravel`, `Spring Boot`, `Firebase`, `MySQL`, `PostgreSQL` |

---

## Web System Project (`1` School Management System with Video Demo)

| # | System Name | Category | Features | Key Highlights | Demo Video |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `S1` | **ZENO University** | School Management System | Full-Stack Web, KH / EN Bilingual, Dark / Light Mode, PDF & ID Print | Interactive dashboard KPIs & tuition analytics, student/teacher CRUD with QR batch ID card printing, attendance & schedule PDF exports (KH & EN), courses, enrollments, exams & fees | `public/videos/school-management-system-demo.mp4` |

---

## Mobile App Projects (`2` Flutter Apps with Video Demos)

| # | App Name | Category | Tech Stack | Key Highlights | Demo Video |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `M1` | **CINEFLOW** | Cinema Booking App | Flutter, Dart, KHQR Payment, QR E-Ticket | Movie carousel & showtimes, interactive Standard/VIP/Twin seat picker, promo codes, Bakong/KHQR payment, instant QR E-Ticket pass | `public/videos/cineflow-demo.mp4` |
| `M2` | **LH Fashion** | Mobile E-Commerce App | Flutter, Dart, KHQR Payment, E-Commerce | Sign-in auth, product search & category filters, wishlist favorites, live cart calculation, ABA/Bakong KHQR checkout, order tracking & profile | `public/videos/lh-fashion-demo.mp4` |

---

## Featured Websites (`8` Live Websites)

| # | Project Name | Category | Filter Group | Tech Stack | Screenshot | Live Link |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | **25 Provinces of Cambodia** | Web Development | Web Apps | HTML5, CSS3, JavaScript | `public/images/projects/01-provinces.png` | <https://kimliheng95-smos.github.io/25-Country-in-Cambodia-SETEC.github.io/> |
| `02` | **Khmer Card Arena** | Game Platform | Games | Angular, Spring Boot | `public/images/projects/02-khmer-card-arena.png` | <https://kimliheng95-smos.github.io/khmer-card-arena/> |
| `03` | **HengShop Guitar Store** | E-Commerce | E-Commerce | HTML5, CSS3, JavaScript | `public/images/projects/03-guitar-store.png` | <https://kimliheng95-smos.github.io/Heng-Store-for-guitar/pages/en/index.html> |
| `04` | **Romduol Arcade Game** | Game Development | Games | HTML5, CSS3, JavaScript | `public/images/projects/04-romduol-arcade.png` | <https://kimliheng95-smos.github.io/Romduol-Arcade-Game/> |
| `05` | **Heng's GameStore** | E-Commerce | E-Commerce | HTML5, CSS3, JavaScript | `public/images/projects/05-heng-gamestore.png` | <https://kimliheng95-smos.github.io/Heng-Stream-Game/> |
| `06` | **LH Store** | E-Commerce | E-Commerce | HTML5, CSS3, JavaScript | `public/images/projects/06-lh-store.png` | <https://kimliheng95-smos.github.io/LH-Store-Setec-Year1.github.io/> |
| `07` | **Khmer Life Helper** | Web Application | Web Apps | HTML5, CSS3, JavaScript | `public/images/projects/07-khmer-life-helper.png` | <https://kimliheng95-smos.github.io/khmer-life-helper/> |
| `08` | **Khmer Calculator Hub** | Web Application | Web Apps | HTML5, CSS3, JavaScript | `public/images/projects/08-khmer-calculator-hub.png` | <https://kimliheng95-smos.github.io/Khmer-Calculator-Hub/> |

---

## Certificates (`15` Credentials)

Summary metrics displayed in `CertificatesSection.tsx`: **`15`** Total Certificates · **`4`** Issuing Organizations · **`11`** With Distinction · **`10`** 100% Skill Scores.

| # | Certificate Title | Issuer | Category | Date Issued | Score / Status | Credential ID / Verification | Asset File |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Neo4j Certified Professional** | Neo4j GraphAcademy | Databases | Dec 8, 2026 | Certified Professional | `fadaeed3-7a3f-4d83-9b52-ec3638932367` | `neo4j-certified-professional.png` |
| 2 | **Basic/Advance Flutter, Dart, API, Laravel & Project Courses** | ETEC Center | Full-Stack & Mobile | Jul 15, 2026 | I.T Training Completed | `2608219 ETEC` | `etec-flutter-dart-api-laravel.jpg` |
| 3 | **API Design and Integration** | Science of Apps | Backend & APIs | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-api-design-and-integration.jpg` |
| 4 | **Back-End Development** | Science of Apps | Backend & APIs | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-backend-development.jpg` |
| 5 | **Next.js Development** | Science of Apps | Frontend & Web | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-nextjs-development.jpg` |
| 6 | **Advanced SQL** | Science of Apps | Databases | Dec 9, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-advanced-sql.jpg` |
| 7 | **Database Design & Normalization** | Science of Apps | Databases | Dec 9, 2026 | 95% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-database-design-normalization.jpg` |
| 8 | **Spring Boot** | Science of Apps | Backend & APIs | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-spring-boot.jpg` |
| 9 | **PHP and Laravel Development** | Science of Apps | Backend & APIs | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-php-laravel-development.jpg` |
| 10 | **Java Programming** | Science of Apps | Backend & APIs | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-java-programming.jpg` |
| 11 | **Angular Developer** | Science of Apps | Frontend & Web | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-angular-developer.jpg` |
| 12 | **TypeScript Fundamentals** | Science of Apps | Frontend & Web | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-typescript-fundamentals.jpg` |
| 13 | **JavaScript Fundamentals** | Science of Apps | Frontend & Web | Dec 8, 2026 | 100% · With Distinction | QR / `scienceofapps.com/certification/verify` | `soa-javascript-fundamentals.jpg` |
| 14 | **Node.js Development** | Science of Apps | Backend & APIs | Dec 8, 2026 | 87% · Certified | QR / `scienceofapps.com/certification/verify` | `soa-nodejs-development.jpg` |
| 15 | **Angular Fundamentals** | Coddy | Frontend & Web | Dec 8, 2026 | Section Completed | `A1B2C3-D4E5F6` | `coddy-angular-fundamentals.jpg` |

---

## Education & Milestones

1. **2025 — Present · SETEC Institute:** Management Information Systems (MIS) — software engineering, databases, and full-stack architecture.
2. **July 2026 · ETEC Center:** Basic/Advance Flutter, Dart, API, Laravel & Project Courses (ID: `2608219 ETEC`, signed by Director Mr. Heng Pheakna).
3. **December 2026 · Neo4j GraphAcademy, Science of Apps & Coddy:** 14 industry & skill certifications (`11` With Distinction, `10` with 100% scores).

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