import React from "react";
import { Award, Code2, Globe, Sparkles } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { assetUrl, SKILLS, YEAR1_ACADEMIC_RESULT } from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface HeroSectionProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onToggleLang,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <header id="home" className="w-full">
      {/* Top Cobalt Blue Running Ticker Strip */}
      <div className="w-full bg-[#2563EB] text-white border-b-2 border-[#111827] overflow-hidden py-2">
        <div className="animate-marquee-top-strip text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap">
          <span className="px-6">{t.topTicker}</span>
          <span className="px-6">{t.topTicker}</span>
          <span className="px-6">{t.topTicker}</span>
          <span className="px-6">{t.topTicker}</span>
        </div>
      </div>

      {/* Main Sticky Neo-Brutalist White Navbar */}
      <nav
        aria-label="Primary Navigation"
        className="sticky top-0 z-40 w-full bg-white border-b-2 border-[#111827]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Left Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#111827] shadow-[2px_2px_0_#111827] flex items-center justify-center group-hover:bg-[#FACC15] transition-colors">
              <Code2 className="w-5 h-5 text-[#111827]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-base sm:text-lg text-[#111827] leading-none">
                  Kim Liheng
                </span>
                <span className="hidden sm:inline-block -rotate-2 rounded-full bg-[#F9A8D4] border-2 border-[#111827] px-2 py-0.5 text-[10px] font-bold text-[#111827] leading-none">
                  {t.brandPill}
                </span>
              </div>
              <p className="text-[11px] font-medium text-[#475569] mt-0.5">
                {t.brandSub}
              </p>
            </div>
          </a>

          {/* Center Links */}
          <div className="hidden lg:flex items-center gap-2">
            {[
              { label: t.nav.about, href: "#about" },
              { label: t.nav.skills, href: "#services" },
              { label: t.nav.projects, href: "#projects", highlight: true },
              { label: t.nav.certificates, href: "#certificates" },
              { label: t.nav.education, href: "#education" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  item.highlight
                    ? "neo-btn rounded-full bg-[#2563EB] text-white px-4 py-1.5 text-sm font-bold"
                    : "rounded-full px-3.5 py-1.5 text-sm font-semibold text-[#111827] hover:bg-[#FFF9E8] transition-colors"
                }
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Status Pills & Language Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href="#certificates"
              className="hidden md:inline-flex items-center gap-1.5 neo-btn rounded-full bg-[#86EFAC] text-[#111827] px-3.5 py-1.5 text-xs font-bold"
            >
              <Award className="w-3.5 h-3.5" />
              <span>15 {t.statCerts}</span>
            </a>

            <span className="hidden sm:inline-flex items-center justify-center neo-card-sm rounded-full bg-[#FACC15] text-[#111827] px-3 py-1.5 text-xs font-extrabold">
              11★
            </span>

            {/* KH | EN Switch Pill */}
            <div className="inline-flex items-center rounded-full border-2 border-[#111827] bg-white shadow-[2px_2px_0_#111827] p-0.5">
              <button
                type="button"
                onClick={() => onToggleLang("kh")}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
                  lang === "kh"
                    ? "bg-[#2563EB] text-white"
                    : "text-[#111827] hover:bg-[#FFF9E8]"
                }`}
              >
                ខ្មែរ
              </button>
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
                  lang === "en"
                    ? "bg-[#2563EB] text-white"
                    : "text-[#111827] hover:bg-[#FFF9E8]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contact"
              className="neo-btn rounded-full bg-[#FACC15] text-[#111827] px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-bold"
            >
              {t.nav.contact}
            </a>
          </div>
        </div>
      </nav>

      {/* Sub-Nav Quick Skill & Stat Strip */}
      <div className="w-full bg-[#FFF9E8] border-b-2 border-[#111827]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="neo-card-sm rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-bold text-[#111827]">
              {t.subNavBadge}
            </span>
            {["React / Next.js", "Angular", "Spring Boot", "Laravel", "Flutter", "Neo4j"].map(
              (tag) => (
                <a
                  key={tag}
                  href="#services"
                  className="neo-card-sm rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#111827] hover:bg-[#FACC15] transition-colors"
                >
                  {tag}
                </a>
              )
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="neo-card-sm rounded-full bg-white px-3 py-1 text-xs font-bold text-[#111827]">
              {t.statProjects}: 8
            </span>
            <span className="neo-card-sm rounded-full bg-[#93C5FD] px-3 py-1 text-xs font-bold text-[#111827]">
              {t.statMobile}: 2
            </span>
            <span className="neo-card-sm rounded-full bg-[#FACC15] px-3 py-1 text-xs font-bold text-[#111827]">
              {t.statSystems}: 1
            </span>
            <span className="neo-card-sm rounded-full bg-[#F9A8D4] px-3 py-1 text-xs font-bold text-[#111827]">
              {t.statDistinctions}: 11
            </span>
            <span className="neo-card-sm rounded-full bg-[#86EFAC] px-3 py-1 text-xs font-bold text-[#111827]">
              Skills: {SKILLS.length}
            </span>
            <a
              href="#education"
              className="neo-card-sm rounded-full bg-white px-3 py-1 text-xs font-bold text-[#111827] hover:bg-[#FACC15] transition-colors inline-flex items-center gap-1.5"
            >
              <span>SETEC Year 2 MIS</span>
              <span className="text-[#2563EB]">· GPA {YEAR1_ACADEMIC_RESULT.gpa}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Hero Banner Card (Cobalt Blue + White Portrait Card) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <FadeIn delay={0.05} y={24}>
          <div className="relative rounded-[28px] bg-[#2563EB] border-2 border-[#111827] shadow-[6px_6px_0_#111827] p-6 sm:p-8 lg:p-10 overflow-hidden">
            {/* Subtle Background Tech Glyphs */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 overflow-hidden opacity-15 font-display font-bold text-white"
            >
              <span className="absolute right-[38%] top-4 text-6xl sm:text-8xl">
                {"</>"}
              </span>
              <span className="absolute left-[42%] -bottom-6 text-7xl sm:text-9xl">
                {"{ }"}
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Text Content */}
              <div className="lg:col-span-7 text-white">
                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-4 py-1 text-xs sm:text-sm font-bold text-[#111827]">
                    {t.hero.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#86EFAC] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-4 py-1 text-xs sm:text-sm font-extrabold text-[#111827]">
                    {t.hero.goalBadge}
                  </span>
                </div>

                <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] tracking-tight text-white mb-4">
                  {t.hero.title}
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-white/90 font-normal leading-relaxed max-w-2xl mb-7">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="neo-btn rounded-full bg-[#FACC15] text-[#111827] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Globe className="w-4 h-4" />
                    {t.hero.ctaProjects}
                  </a>
                  <a
                    href="#certificates"
                    className="neo-btn rounded-full bg-white text-[#111827] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Award className="w-4 h-4" />
                    {t.hero.ctaCerts}
                  </a>
                  <a
                    href="#contact"
                    className="neo-btn rounded-full bg-[#86EFAC] text-[#111827] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    {t.hero.ctaContact}
                  </a>
                </div>
              </div>

              {/* Right Inner White Portrait Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl bg-white border-2 border-[#111827] shadow-[5px_5px_0_#111827] p-4 sm:p-5">
                  {/* Tilted Pink Sticker */}
                  <span className="absolute -top-3.5 right-4 rotate-3 rounded-full bg-[#F9A8D4] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3.5 py-1 text-xs font-extrabold text-[#111827] z-20">
                    {t.hero.cardSticker}
                  </span>

                  <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] overflow-hidden pt-4 px-4 flex justify-center">
                    <Magnet padding={100} strength={5}>
                      <img
                        src={assetUrl("images/profile.png")}
                        alt="Kim Liheng portrait"
                        className="w-[210px] sm:w-[240px] h-[250px] sm:h-[275px] object-contain object-bottom select-none"
                      />
                    </Magnet>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display font-bold text-base sm:text-lg text-[#111827]">
                        {t.hero.cardTitle}
                      </h2>
                      <p className="text-xs text-[#475569] font-medium">
                        {t.hero.cardSub}
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#2563EB] border-2 border-[#111827] px-2.5 py-1 text-xs font-bold text-white shrink-0">
                      KH
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </header>
  );
};
