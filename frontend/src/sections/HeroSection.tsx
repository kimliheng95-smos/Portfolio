import React, { useEffect, useRef, useState } from "react";
import {
  Award,
  Code2,
  Cpu,
  Database,
  Flame,
  Globe,
  Layers,
  Menu,
  Smartphone,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { TypewriterText } from "../components/TypewriterText";
import {
  assetUrl,
  CERTIFICATES,
  SKILLS,
  YEAR1_ACADEMIC_RESULT,
} from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface HeroSectionProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
}

const HERO_TECH_TILES = [
  { name: "React", Icon: Code2, tint: "text-[#61DAFB]" },
  { name: "Angular", Icon: Layers, tint: "text-[#F87171]" },
  { name: "TypeScript", Icon: Terminal, tint: "text-[#60A5FA]" },
  { name: "Spring Boot", Icon: Cpu, tint: "text-[#34D399]" },
  { name: "Laravel", Icon: Flame, tint: "text-[#DF7F59]" },
  { name: "Flutter", Icon: Smartphone, tint: "text-[#38BDF8]" },
  { name: "PostgreSQL", Icon: Database, tint: "text-[#E6B465]" },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onToggleLang,
}) => {
  const t = TRANSLATIONS[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fullArmor, setFullArmor] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const baseImgRef = useRef<HTMLImageElement | null>(null);
  const armorImgRef = useRef<HTMLImageElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const pointerRef = useRef({
    active: false,
    tx: 180,
    ty: 220,
    tr: 0,
    cx: 180,
    cy: 220,
    cr: 0,
    alpha: 0,
    targetAlpha: 0,
  });

  const navItems = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#services" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.certificates, href: "#certificates" },
    { label: t.nav.education, href: "#education" },
  ];

  const updatePointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const radius = Math.max(82, Math.min(130, Math.round(rect.width * 0.27)));
    const p = pointerRef.current;
    const nx = clientX - rect.left;
    const ny = clientY - rect.top;
    if (!p.active) {
      // Snap initial position on first enter so it blooms right under cursor
      p.cx = nx;
      p.cy = ny;
    }
    p.tx = nx;
    p.ty = ny;
    p.tr = radius;
    p.active = true;
    p.targetAlpha = 1;
  };

  const leavePointer = () => {
    const p = pointerRef.current;
    p.active = false;
    p.tr = 0;
    p.targetAlpha = 0;
  };

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const el = stageRef.current;
      const baseImg = baseImgRef.current;
      const armorImg = armorImgRef.current;
      const ring = ringRef.current;
      if (!el || !baseImg || !armorImg) return;

      const p = pointerRef.current;
      const w = el.clientWidth || 370;
      const h = el.clientHeight || 493;

      const targetR = fullArmor ? Math.hypot(w, h) * 1.15 : p.tr;
      const targetX = fullArmor ? w * 0.5 : p.tx;
      const targetY = fullArmor ? h * 0.45 : p.ty;
      const targetAlpha = fullArmor ? 0 : p.targetAlpha;

      // Smooth 60fps easing (no snapping)
      p.cx += (targetX - p.cx) * 0.2;
      p.cy += (targetY - p.cy) * 0.2;
      p.cr += (targetR - p.cr) * (fullArmor ? 0.14 : 0.16);
      p.alpha += (targetAlpha - p.alpha) * 0.18;

      if (p.cr < 0.5) {
        baseImg.style.webkitMaskImage = "none";
        baseImg.style.maskImage = "none";
        baseImg.style.opacity = "1";
        armorImg.style.opacity = "0";
        armorImg.style.webkitMaskImage = "none";
        armorImg.style.maskImage = "none";
        if (ring) ring.style.opacity = "0";
        return;
      }

      if (fullArmor && p.cr > Math.hypot(w, h) * 0.98) {
        baseImg.style.opacity = "0";
        baseImg.style.webkitMaskImage = "none";
        baseImg.style.maskImage = "none";
        armorImg.style.opacity = "1";
        armorImg.style.webkitMaskImage = "none";
        armorImg.style.maskImage = "none";
        if (ring) ring.style.opacity = "0";
        return;
      }

      const x = p.cx.toFixed(1);
      const y = p.cy.toFixed(1);
      const inner = (p.cr * 0.56).toFixed(1);
      const mid = (p.cr * 0.82).toFixed(1);
      const outer = (p.cr * 1.16).toFixed(1);

      const armorMask = `radial-gradient(circle at ${x}px ${y}px, black ${inner}px, rgba(0,0,0,0.68) ${mid}px, transparent ${outer}px)`;
      const baseMask = `radial-gradient(circle at ${x}px ${y}px, transparent ${inner}px, rgba(0,0,0,0.34) ${mid}px, black ${outer}px)`;

      baseImg.style.opacity = "1";
      baseImg.style.webkitMaskImage = baseMask;
      baseImg.style.maskImage = baseMask;

      armorImg.style.opacity = "1";
      armorImg.style.webkitMaskImage = armorMask;
      armorImg.style.maskImage = armorMask;

      if (ring) {
        const ringSize = p.cr * 2;
        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;
        ring.style.width = `${ringSize.toFixed(1)}px`;
        ring.style.height = `${ringSize.toFixed(1)}px`;
        ring.style.opacity = p.alpha.toFixed(3);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [fullArmor]);

  const bgTopPhrase =
    "FULL-STACK WEB & MOBILE DEV · JUNIOR SOFTWARE DEVELOPER INTERNSHIP · ";
  const bgBottomPhrase =
    "KIM LIHENG · BUILD BEYOND · SETEC INSTITUTE · SOFTWARE DEVELOPER · ";

  return (
    <>
      {/* Sticky Minimal Obsidian Navbar + Mobile Quick-Jump Bar */}
      <nav
        aria-label="Primary Navigation"
        className="sticky top-0 z-40 w-full bg-[#111111]/95 backdrop-blur-md border-b border-white/[0.07]"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-12 sm:h-16 flex items-center justify-between gap-2">
          {/* Pixel/Mono Brand Mark */}
          <a href="#home" className="flex items-center gap-2 min-w-0 shrink-0">
            <span className="font-mono-brand font-extrabold text-[15px] sm:text-xl tracking-tight text-white">
              KIM <span className="text-[#A3E635]">{"{"}លីហេង{"}"}</span>
            </span>
            <span className="hidden md:inline-flex items-center rounded-md status-zinc px-2 py-0.5 text-[11px] font-semibold">
              {t.brandPill}
            </span>
          </a>

          {/* Desktop Center Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-[#A1A1AA] hover:text-white hover:bg-white/[0.05] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="#education"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg status-amber px-2.5 py-1 text-xs font-semibold hover:brightness-110 transition"
            >
              <span>SETEC Y2</span>
              <span className="opacity-70">·</span>
              <span>GPA {YEAR1_ACADEMIC_RESULT.gpa}</span>
            </a>

            {/* KH | EN Switch */}
            <div className="inline-flex items-center rounded-lg border border-[#2A2A2E] bg-[#18181A] p-0.5">
              <button
                type="button"
                onClick={() => onToggleLang("kh")}
                className={`rounded-md px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold transition-colors ${
                  lang === "kh"
                    ? "bg-[#DF7F59] text-white"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                ខ្មែរ
              </button>
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                className={`rounded-md px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold transition-colors ${
                  lang === "en"
                    ? "bg-[#DF7F59] text-white"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contact"
              className="copper-btn rounded-lg px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-sm font-bold whitespace-nowrap"
            >
              {t.nav.contact}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile navigation"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden dev-pill rounded-lg p-1.5 sm:p-2 text-[#E4E4E7]"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Always-Accessible Mobile Quick-Jump Strip for HR */}
        <div className="lg:hidden border-t border-white/[0.06] bg-[#141416]/95">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-3 py-1.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="dev-pill rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#education"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full status-amber px-2.5 py-1 text-[11px] font-bold whitespace-nowrap shrink-0"
            >
              GPA {YEAR1_ACADEMIC_RESULT.gpa}
            </a>
          </div>
        </div>

        {/* Expandable Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/[0.07] bg-[#151517] px-4 py-3 space-y-1.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#E4E4E7] hover:bg-white/[0.05]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-bold text-[#DF8764] hover:bg-white/[0.05]"
            >
              {t.nav.contact}
            </a>
          </div>
        )}
      </nav>

      <header id="home" className="w-full relative overflow-x-clip">
      {/* Interactive Midnight Portrait Hero with Dual Marquee Behind Cutout & Spotlight Suit-Up */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#071828]/70 via-[#0B2239]/55 to-transparent pt-3.5 sm:pt-7">
        {/* Subtle Center Ambient Glow Behind Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full bg-[#1D4ED8]/20 blur-[90px] sm:blur-[110px]"
        />

        {/* Top Compact Goal Bar */}
        <div className="relative z-20 max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center sm:justify-between gap-2 mb-1 sm:mb-2">
          <span className="inline-flex items-center gap-1.5 rounded-full status-emerald px-3 py-1 text-[11px] sm:text-xs font-semibold text-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
            {t.hero.goalBadge}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-medium text-[#CBD5E1]">
            2 Client · {t.statProjects}: 8 · {t.statMobile}: 2 · {t.statSystems}: 1 ·{" "}
            {CERTIFICATES.length} Certs
          </span>
        </div>

        {/* Behind-Portrait Dual Typography Marquee + Centered Dual-Layer Spotlight Cutout */}
        <div className="relative w-full min-h-[340px] sm:min-h-[540px] lg:min-h-[600px] flex items-end justify-center">
          {/* GIANT MARQUEE ROWS BEHIND PORTRAIT (z-0) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[42%] -translate-y-1/2 z-0 flex flex-col gap-1 sm:gap-2 overflow-hidden"
          >
            {/* Top Row: Muted Translucent Text Scrolling Right */}
            <div className="animate-marquee-right">
              <span className="font-display font-black uppercase text-[14vw] sm:text-[9.5vw] lg:text-[7.2rem] leading-[0.88] tracking-tight text-white/[0.13] whitespace-nowrap">
                {bgTopPhrase}
              </span>
              <span className="font-display font-black uppercase text-[14vw] sm:text-[9.5vw] lg:text-[7.2rem] leading-[0.88] tracking-tight text-white/[0.13] whitespace-nowrap">
                {bgTopPhrase}
              </span>
            </div>

            {/* Bottom Row: Bright White Display Text Scrolling Left */}
            <div className="animate-marquee-left">
              <span className="font-display font-black uppercase text-[14vw] sm:text-[9.5vw] lg:text-[7.2rem] leading-[0.88] tracking-tight text-white/95 whitespace-nowrap">
                {bgBottomPhrase}
              </span>
              <span className="font-display font-black uppercase text-[14vw] sm:text-[9.5vw] lg:text-[7.2rem] leading-[0.88] tracking-tight text-white/95 whitespace-nowrap">
                {bgBottomPhrase}
              </span>
            </div>
          </div>

          {/* CENTERED CUTOUT PORTRAIT WITH HOVER SPOTLIGHT SUIT-UP (z-10) */}
          <div
            ref={stageRef}
            onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
            onMouseEnter={(e) => updatePointer(e.clientX, e.clientY)}
            onMouseLeave={leavePointer}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              if (touch) updatePointer(touch.clientX, touch.clientY);
            }}
            onTouchMove={(e) => {
              const touch = e.touches[0];
              if (touch) updatePointer(touch.clientX, touch.clientY);
            }}
            onTouchEnd={leavePointer}
            onClick={() => setFullArmor((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-label={
              lang === "kh"
                ? "រំកិល Mouse ឬចុចលើរូបភាពដើម្បីប្តូរឈុត Suit Up"
                : "Move cursor or click portrait to toggle Suit Up mode"
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFullArmor((prev) => !prev);
              }
            }}
            className="relative z-10 w-[245px] sm:w-[370px] md:w-[430px] lg:w-[465px] aspect-[3/4] mx-auto select-none cursor-crosshair touch-pan-y"
          >
            {/* Base Cutout Portrait: Navy Blazer & White Tee */}
            <img
              ref={baseImgRef}
              src={assetUrl("images/profile.png")}
              alt="Kim Liheng portrait"
              className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_38px_rgba(0,0,0,0.65)] pointer-events-none will-change-[opacity,mask-image]"
              draggable={false}
            />

            {/* Reveal Layer: Full Crimson & Titanium-Silver Iron Man Suit + Matched Helmet */}
            <img
              ref={armorImgRef}
              src={assetUrl("images/profile-armor.png")}
              alt="Kim Liheng full Iron Man armored suit up reveal"
              draggable={false}
              style={{ opacity: 0 }}
              className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none drop-shadow-[0_18px_38px_rgba(0,0,0,0.65)] will-change-[opacity,mask-image]"
            />

            {/* Soft Glowing Cursor Halo Inside Spotlight */}
            <div
              ref={ringRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#38BDF8]/40 shadow-[0_0_32px_rgba(56,189,248,0.28)]"
            >
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#38BDF8]/90 shadow-[0_0_12px_3px_rgba(56,189,248,0.85)]" />
            </div>
          </div>

          {/* Smooth Bottom Gradient Blend into Night Sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 z-20 bg-gradient-to-t from-[#080B14]/85 via-[#080B14]/40 to-transparent"
          />

          {/* Bottom Corner HUD Matching Reference Screenshot */}
          <div className="absolute inset-x-0 bottom-2.5 sm:bottom-5 z-30 max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-center sm:justify-between gap-2">
            <button
              type="button"
              onClick={() => setFullArmor((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717]/90 border border-white/15 hover:border-[#38BDF8]/60 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[#E2E8F0] transition-colors backdrop-blur-sm"
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  fullArmor ? "bg-[#DF7F59]" : "bg-[#38BDF8] animate-pulse"
                }`}
              />
              <span>
                {fullArmor
                  ? lang === "kh"
                    ? "ប្តូរទៅឈុតដើមវិញ"
                    : "Tap to reset outfit"
                  : lang === "kh"
                  ? "ដាក់ Mouse ឬចុចលើរូបដើម្បី Suit Up"
                  : "Hover or tap to Suit Up"}
              </span>
            </button>

            <a
              href="#education"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#171717]/90 border border-white/15 hover:border-[#DF8764]/60 px-3.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors"
            >
              <span>
                Kim Liheng · SETEC MIS · GPA {YEAR1_ACADEMIC_RESULT.gpa}
              </span>
              <span className="w-5 h-5 rounded-full bg-white text-[#111111] flex items-center justify-center font-bold text-[10px]">
                <Sparkles className="w-3 h-3 text-[#DF7F59]" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Hero Info Bar + Action CTAs + 7 Core Tech Tiles Below Portrait Stage */}
      <section className="relative bg-[#090C15]/55 border-b border-white/[0.06] pt-4 sm:pt-6 pb-7 sm:pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn delay={0.04} y={14}>
            <h1 className="font-display font-bold tracking-tight leading-[1.2] mb-2">
              <span className="block min-h-[2.4em] sm:min-h-[1.25em] text-[20px] sm:text-3xl lg:text-[2.25rem] text-[#DF8764]">
                <TypewriterText
                  phrases={
                    lang === "kh"
                      ? [
                          t.hero.title,
                          "ស្វែងរក Internship · Junior Software Developer",
                          "React · Angular · Spring Boot · Laravel · Flutter",
                        ]
                      : [
                          t.hero.title,
                          "Junior Software Developer (Internship)",
                          "React · Angular · Spring Boot · Laravel · Flutter",
                        ]
                  }
                  caretClassName="bg-[#DF8764] shadow-[0_0_10px_rgba(223,135,100,0.85)]"
                />
              </span>
              <span className="block text-xs sm:text-lg text-[#D4D4D8] mt-1 font-medium">
                {t.brandSub}
              </span>
            </h1>

            {/* Mobile-First HR Quick Metrics Strip */}
            <div className="sm:hidden flex flex-wrap items-center justify-center gap-1.5 mb-3">
              <a
                href="#education"
                className="rounded-full status-amber px-2.5 py-0.5 text-[11px] font-bold"
              >
                SETEC Y2 · GPA {YEAR1_ACADEMIC_RESULT.gpa}
              </a>
              <a
                href="#projects"
                className="rounded-full status-zinc px-2.5 py-0.5 text-[11px] font-semibold"
              >
                13 Projects
              </a>
              <a
                href="#certificates"
                className="rounded-full status-zinc px-2.5 py-0.5 text-[11px] font-semibold"
              >
                {CERTIFICATES.length} Certs
              </a>
            </div>

            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed max-w-2xl mx-auto mb-4 sm:mb-5">
              {t.hero.subtitle}
            </p>

            {/* Responsive Thumb-Friendly CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 sm:gap-2.5 max-w-md sm:max-w-none mx-auto mb-6 sm:mb-8">
              <a
                href="#projects"
                className="copper-btn rounded-xl px-5 min-h-[44px] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4 shrink-0" />
                <span>{t.hero.ctaProjects}</span>
              </a>
              <div className="grid grid-cols-2 sm:flex gap-2 sm:gap-2.5">
                <a
                  href="#certificates"
                  className="dev-pill rounded-xl px-3 sm:px-5 min-h-[44px] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2"
                >
                  <Award className="w-4 h-4 text-[#DF8764] shrink-0" />
                  <span className="truncate">{t.hero.ctaCerts}</span>
                </a>
                <a
                  href="#contact"
                  className="dev-pill rounded-xl px-3 sm:px-5 min-h-[44px] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2"
                >
                  <span className="truncate">{t.hero.ctaContact}</span>
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Centered 7 Square Tech Icons Row */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-7 max-w-sm sm:max-w-none mx-auto">
            {HERO_TECH_TILES.map(({ name, Icon, tint }, idx) => (
              <a
                key={name}
                href="#services"
                className="group flex flex-col items-center gap-1.5 sm:gap-2 w-[68px] sm:w-auto"
              >
                <div
                  style={{ animationDelay: `${idx * 0.28}s` }}
                  className="fire-tile-wrap w-11 h-11 sm:w-14 sm:h-14 rounded-xl transition-transform duration-200 group-hover:scale-105"
                >
                  <span
                    aria-hidden="true"
                    style={{ animationDelay: `${-idx * 0.42}s` }}
                    className="fire-tile-ring"
                  />
                  <div className="relative z-10 w-full h-full rounded-[10.5px] bg-[#141418] group-hover:bg-[#1B1618] transition-colors flex items-center justify-center">
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${tint}`} />
                  </div>
                </div>
                <span className="text-[10px] sm:text-[11px] font-medium text-[#71717A] group-hover:text-[#E4E4E7] transition-colors truncate max-w-full">
                  {name}
                </span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-[11px] font-medium text-[#71717A]">
            {SKILLS.length} Technologies · {CERTIFICATES.length} Certificates
          </p>
        </div>
      </section>
      </header>
    </>
  );
};
