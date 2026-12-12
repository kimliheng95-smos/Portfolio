import React, { useState } from "react";
import { ArrowUpRight, Github, Send } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { PROJECTS } from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

const EDUCATION_MILESTONES = [
  {
    period: "2025 — PRESENT",
    quote:
      "«Studying Management Information Systems (MIS) at SETEC Institute — mastering software engineering, databases, and full-stack architecture.»",
    author: "SETEC Institute · Phnom Penh",
  },
  {
    period: "JULY 2026",
    quote:
      "«Completed I.T Training Courses in Basic/Advance Flutter, Dart, API, Laravel & Project Courses (ID: 2608219 ETEC).»",
    author: "ETEC Center · Director Certified",
  },
  {
    period: "DECEMBER 2026",
    quote:
      "«Earned Neo4j Certified Professional plus 12 Science of Apps & Coddy credentials (11 With Distinction, 10 with 100% scores).»",
    author: "Neo4j, Science of Apps & Coddy",
  },
];

interface ContactSectionProps {
  lang: Lang;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello! I am ${name}.\nEmail: ${email}\n\nMessage:\n${message}`;
    const telegramLink = `https://t.me/Heng77777?text=${encodeURIComponent(text)}`;
    window.open(telegramLink, "_blank", "noopener,noreferrer");
    setStatus(t.contact.statusSent);
  };

  return (
    <>
      {/* Education Speech-Bubble Row (Matches Screenshot 1) */}
      <section
        id="education"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14"
      >
        <FadeIn delay={0} y={24}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827]">
              {t.education.title}
            </h2>
            <span className="neo-card-sm rounded-full bg-[#86EFAC] px-3.5 py-1 text-xs font-extrabold text-[#111827] -rotate-2">
              {t.education.sticker}
            </span>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_MILESTONES.map((item, idx) => (
            <FadeIn key={item.author} delay={idx * 0.08} y={20}>
              <div className="flex flex-col">
                <div className="speech-bubble rounded-2xl p-5 sm:p-6 mb-5">
                  <span className="inline-block rounded-full bg-[#FACC15] border border-[#111827] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#111827] mb-3">
                    {item.period}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#111827] leading-relaxed">
                    {item.quote}
                  </p>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#475569] pl-6">
                  — {item.author}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Blue Contact Info Card */}
          <FadeIn delay={0.05} y={24} className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#2563EB] border-2 border-[#111827] shadow-[5px_5px_0_#111827] p-6 text-white space-y-4">
              <span className="inline-block rounded-full bg-[#FACC15] border-2 border-[#111827] px-3.5 py-1 text-xs font-bold text-[#111827]">
                {t.contact.badge}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {t.contact.title}
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">
                {t.contact.sub}
              </p>

              <a
                href="https://t.me/Heng77777"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn rounded-2xl bg-white text-[#111827] p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB] border-2 border-[#111827] text-white flex items-center justify-center">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#475569]">
                      Telegram
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      @Heng77777
                    </strong>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#111827]" />
              </a>

              <a
                href="https://github.com/kimliheng95-smos"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn rounded-2xl bg-[#FFF9E8] text-[#111827] p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FACC15] border-2 border-[#111827] text-[#111827] flex items-center justify-center">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#475569]">
                      GitHub
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      kimliheng95-smos
                    </strong>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#111827]" />
              </a>
            </div>
          </FadeIn>

          {/* Right Form Card */}
          <FadeIn delay={0.1} y={24} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="neo-card rounded-[28px] p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111827] mb-1.5"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl bg-[#FFF9E8] border-2 border-[#111827] px-4 py-2.5 text-sm font-medium text-[#111827] placeholder-[#64748B] focus:outline-none focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111827] mb-1.5"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl bg-[#FFF9E8] border-2 border-[#111827] px-4 py-2.5 text-sm font-medium text-[#111827] placeholder-[#64748B] focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111827] mb-1.5"
                >
                  {t.contact.msgLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-xl bg-[#FFF9E8] border-2 border-[#111827] px-4 py-3 text-sm font-medium text-[#111827] placeholder-[#64748B] focus:outline-none focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="neo-btn rounded-full bg-[#FACC15] text-[#111827] px-7 py-3 text-sm font-extrabold inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.contact.sendBtn}</span>
              </button>

              {status && (
                <p className="text-sm font-bold text-[#2563EB] pt-1">
                  {status}
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </section>

      {/* Curved Dark-Navy Footer Matching Screenshot 1 */}
      <footer className="relative bg-[#0D152B] text-white pt-6 pb-10">
        {/* Smooth Top Wave Divider */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden leading-none -mt-12 sm:-mt-16 mb-6"
        >
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-16 block"
          >
            <path
              d="M0,48 C360,0 1080,0 1440,48 L1440,70 L0,70 Z"
              fill="#0D152B"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Huge Bold Yellow Banner Heading */}
          <h2 className="font-display font-black uppercase text-center text-[#FACC15] tracking-tight leading-none text-[13vw] sm:text-[11vw] lg:text-[9.5rem] mb-10 select-none">
            KIM LIHENG
          </h2>

          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-white/15">
            {/* Left Summary */}
            <div className="md:col-span-4 space-y-4">
              <span className="inline-block rounded-full bg-[#2563EB] border-2 border-white/25 px-3.5 py-1 text-xs font-bold text-white">
                ★ Full-Stack Web + Mobile = Software Developer
              </span>
              <p className="text-sm text-white/75 leading-relaxed">
                {t.footer.desc}
              </p>
            </div>

            {/* Middle Quick Links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-3">
                  {t.footer.linksTitle}
                </h3>
                <ul className="space-y-2 text-white/85">
                  <li>
                    <a href="#about" className="hover:text-[#FACC15]">
                      → {t.nav.about}
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-[#FACC15]">
                      → {t.nav.skills}
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="hover:text-[#FACC15]">
                      → {t.nav.projects}
                    </a>
                  </li>
                  <li>
                    <a href="#certificates" className="hover:text-[#FACC15]">
                      → {t.nav.certificates}
                    </a>
                  </li>
                  <li>
                    <a href="#education" className="hover:text-[#FACC15]">
                      → {t.nav.education}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-3">
                  {t.footer.projectsTitle}
                </h3>
                <ul className="space-y-2 text-white/85">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <li key={p.number}>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FACC15] truncate block"
                      >
                        → {p.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Yellow-Bordered Author Badge Card (Matches Screenshot 1!) */}
            <div className="md:col-span-4">
              <div className="rounded-2xl border-2 border-[#FACC15] bg-white text-[#111827] p-4 shadow-[4px_4px_0_#FACC15]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-[#2563EB]">
                    ✦ {t.footer.creatorTitle}
                  </span>
                  <span className="rounded-full bg-[#F9A8D4] border border-[#111827] px-2.5 py-0.5 text-[10px] font-extrabold text-[#111827]">
                    {t.footer.creatorBadge}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://github.com/kimliheng95-smos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border-2 border-[#111827] bg-[#FFF9E8] px-3 py-2 flex-1 min-w-[160px] hover:bg-[#FACC15] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#2563EB] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      KL
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-xs font-bold text-[#111827] truncate">
                        Kim Liheng
                      </strong>
                      <span className="block text-[10px] text-[#475569] truncate">
                        SETEC Institute · MIS Y2
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://t.me/Heng77777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border-2 border-[#111827] bg-white px-3 py-2 flex-1 min-w-[140px] hover:bg-[#86EFAC] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#FACC15] text-[#111827] font-bold text-xs flex items-center justify-center shrink-0">
                      TG
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-xs font-bold text-[#111827] truncate">
                        @Heng77777
                      </strong>
                      <span className="block text-[10px] text-[#475569] truncate">
                        Direct Telegram
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>© 2026 Kim Liheng — Software Developer Portfolio</p>
            <div className="flex flex-wrap items-center gap-2">
              {["React 18", "TypeScript", "Tailwind CSS", "Framer Motion"].map(
                (tech, i) => (
                  <span
                    key={tech}
                    className={`rounded-full px-3 py-1 font-bold ${
                      i === 3
                        ? "bg-[#FACC15] text-[#111827]"
                        : "bg-white/10 text-white/85 border border-white/15"
                    }`}
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
