import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  QrCode,
  ShieldCheck,
  X,
  ZoomIn,
} from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { TypewriterText } from "../components/TypewriterText";
import {
  CERTIFICATES,
  CERTIFICATE_CATEGORIES,
  CertificateCategory,
} from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface CertificatesSectionProps {
  lang: Lang;
}

const CountUpNumber: React.FC<{ target: number; triggerKey: number }> = ({
  target,
  triggerKey,
}) => {
  const [display, setDisplay] = useState(0);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    if (triggerKey === 0) {
      setDisplay(0);
      setIsCounting(false);
      return;
    }

    setIsCounting(true);
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsCounting(false);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, triggerKey]);

  return (
    <span
      style={
        isCounting
          ? {
              textShadow:
                "0 0 14px currentColor, 0 0 28px currentColor, 0 0 42px rgba(255,255,255,0.55)",
              filter: "brightness(1.38)",
            }
          : undefined
      }
      className={`inline-block transition-all duration-300 ${
        isCounting ? "scale-110" : "scale-100"
      }`}
    >
      {display}
    </span>
  );
};

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [statsTrigger, setStatsTrigger] = useState(0);
  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setStatsTrigger((k) => k + 1);
        } else {
          setStatsTrigger(0);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const stats = useMemo(() => {
    const issuers = new Set(CERTIFICATES.map((c) => c.shortIssuer)).size;
    const distinctions = CERTIFICATES.filter((c) => c.distinction).length;
    const perfectScores = CERTIFICATES.filter((c) => c.score === "100%").length;

    return [
      { value: CERTIFICATES.length, label: "Total Certificates", tint: "text-[#DF8764]" },
      { value: issuers, label: "Issuing Orgs", tint: "text-[#34D399]" },
      { value: distinctions, label: "With Distinction", tint: "text-[#E6B465]" },
      { value: perfectScores, label: "100% Skill Scores", tint: "text-white" },
    ];
  }, []);

  const selectedCert =
    selectedIndex !== null ? filteredCertificates[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowLeft" && filteredCertificates.length > 1) {
        setSelectedIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + filteredCertificates.length) %
              filteredCertificates.length
        );
      } else if (e.key === "ArrowRight" && filteredCertificates.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % filteredCertificates.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredCertificates.length]);

  const handleCategoryChange = (cat: CertificateCategory) => {
    setActiveCategory(cat);
    setSelectedIndex(null);
  };

  return (
    <section
      id="certificates"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-16"
    >
      {/* Header */}
      <FadeIn delay={0} y={20}>
        <div className="text-center mb-6 sm:mb-8">
          <span className="inline-flex items-center rounded-full status-amber px-3.5 py-1 text-xs font-semibold mb-3">
            {t.certificates.sticker}
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2 min-h-[1.3em]">
            <TypewriterText
              phrases={[t.certificates.title]}
              pauseAfterType={1900}
              caretClassName="bg-[#DF8764]"
            />
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-2xl mx-auto">
            {t.certificates.subtitle}
          </p>
        </div>
      </FadeIn>

      {/* Summary Stats */}
      <div
        ref={statsRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3.5 mb-6 sm:mb-7"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="dev-card rounded-2xl px-3 py-3 sm:px-4 sm:py-4 text-center"
          >
            <strong
              className={`font-display block text-xl sm:text-3xl font-bold tabular-nums ${stat.tint}`}
            >
              <CountUpNumber target={stat.value} triggerKey={statsTrigger} />
            </strong>
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Category Filters (Mobile Horizontal Swipe / Desktop Centered) */}
      <div className="flex sm:flex-wrap items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 mb-7 sm:mb-8">
        {CERTIFICATE_CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? CERTIFICATES.length
              : CERTIFICATES.filter((c) => c.category === category).length;
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 ${
                isActive ? "dev-pill-active" : "dev-pill"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                  isActive ? "status-copper" : "status-zinc"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCertificates.map((cert, index) => (
          <motion.article
            key={`${cert.title}-${cert.shortIssuer}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "40px", amount: 0 }}
            transition={{ duration: 0.3, delay: (index % 6) * 0.04 }}
            className="dev-card rounded-2xl overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative w-full h-[155px] sm:h-[200px] p-2.5 sm:p-3 bg-[#111113] border-b border-[#27272A] flex items-center justify-center overflow-hidden cursor-pointer"
              aria-label={`View details for ${cert.title}`}
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-[#171717]/95 border border-white/15 text-white text-[11px] font-semibold px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5 text-[#DF8764]" />
                Preview
              </span>
            </button>

            <div className="p-4 sm:p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DF8764]">
                  {cert.shortIssuer} · {cert.date}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                    cert.distinction ? "status-amber" : "status-emerald"
                  }`}
                >
                  {cert.statusLabel}
                </span>
              </div>

              <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug mb-1.5 sm:mb-2 min-h-[2.6em]">
                <TypewriterText
                  phrases={[cert.title]}
                  typingSpeed={48}
                  deletingSpeed={24}
                  pauseAfterType={1800 + (index % 5) * 320}
                  caretClassName="bg-[#DF8764]"
                />
              </h3>

              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed line-clamp-2 sm:line-clamp-none mb-3.5 sm:mb-4">
                {cert.description}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-1.5 mb-4">
                <span className="rounded-md status-zinc px-2 py-0.5 text-[11px] font-semibold">
                  {cert.category}
                </span>
                {cert.credentialId ? (
                  <span className="inline-flex items-center gap-1 rounded-md status-zinc px-2 py-0.5 text-[11px] font-medium truncate max-w-full">
                    <Award className="w-3 h-3 shrink-0 text-[#DF8764]" />
                    {cert.credentialId}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-md status-zinc px-2 py-0.5 text-[11px] font-medium">
                    <QrCode className="w-3 h-3 shrink-0 text-[#34D399]" />
                    QR on Certificate
                  </span>
                )}
              </div>

              <div
                style={{ animationDelay: `${(index % 6) * 0.25}s` }}
                className="fire-btn-wrap rounded-xl w-full"
              >
                <span
                  aria-hidden="true"
                  style={{ animationDelay: `${-(index % 6) * 0.35}s` }}
                  className="fire-btn-ring"
                />
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="relative z-10 rounded-[10.5px] bg-[#16161A] hover:bg-[#1E1718] text-[#E4E4E7] hover:text-white transition-colors w-full px-4 min-h-[44px] flex items-center justify-between text-xs font-bold uppercase tracking-wider"
                >
                  <span>{t.certificates.viewBtn}</span>
                  <ExternalLink className="w-4 h-4 text-[#DF8764]" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Certificate Detail Modal (Matching Screenshot 1 Dark Style) */}
      <AnimatePresence>
        {selectedCert && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[92dvh] overflow-y-auto space-y-2.5 sm:space-y-3"
            >
              <div className="flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{lang === "kh" ? "ត្រឡប់ក្រោយ" : "Back to Certificates"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close certificate preview"
                  className="dev-pill rounded-lg p-1.5 text-[#A1A1AA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl bg-[#171717] border border-[#2A2A2F] overflow-hidden shadow-2xl">
                <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#27272A]">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#DF8764] mb-0.5">
                    {selectedCert.issuer} · {selectedCert.type}
                  </p>
                  <h4
                    id="cert-modal-title"
                    className="font-display text-lg sm:text-2xl font-bold text-white"
                  >
                    {selectedCert.title}
                  </h4>
                </div>

                <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
                  <div className="rounded-xl bg-[#0E0E10] border border-[#26262A] p-3 flex items-center justify-center">
                    <img
                      src={selectedCert.image}
                      alt={`${selectedCert.title} preview`}
                      className="max-h-[48vh] w-auto object-contain rounded-lg"
                    />
                  </div>

                  <p className="text-sm text-[#B4B4BC] leading-relaxed">
                    {selectedCert.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#121214] border border-[#26262A] p-3.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1">
                        Recipient
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        {selectedCert.recipient}
                      </strong>
                    </div>
                    <div className="rounded-xl bg-[#121214] border border-[#26262A] p-3.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1">
                        Issued By
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        {selectedCert.issuer}
                      </strong>
                    </div>
                    <div className="rounded-xl bg-[#121214] border border-[#26262A] p-3.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1">
                        Date Issued
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        {selectedCert.date}
                      </strong>
                    </div>
                    <div className="rounded-xl bg-[#121214] border border-[#26262A] p-3.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1">
                        Result / Honor
                      </span>
                      <strong className="text-sm font-semibold text-[#34D399]">
                        {selectedCert.statusLabel}
                      </strong>
                    </div>
                    <div className="rounded-xl bg-[#121214] border border-[#26262A] p-3.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1">
                        Category
                      </span>
                      <strong className="text-sm font-semibold text-white">
                        {selectedCert.category}
                      </strong>
                    </div>
                    {selectedCert.credentialId && (
                      <div className="rounded-xl bg-[#121214] border border-[#26262A] p-3.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1">
                          Credential ID
                        </span>
                        <code className="text-xs font-semibold text-[#E6B465] break-all">
                          {selectedCert.credentialId}
                        </code>
                      </div>
                    )}
                    {selectedCert.signatory && (
                      <div className="rounded-xl bg-[#121214] border border-[#26262A] p-3.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1">
                          Authorized By
                        </span>
                        <strong className="text-sm font-semibold text-white">
                          {selectedCert.signatory}
                        </strong>
                      </div>
                    )}
                  </div>

                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl status-emerald px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:brightness-110 transition"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verify at {selectedCert.verifyLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Modal Navigation Footer */}
                <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 bg-[#121214] border-t border-[#27272A]">
                  <button
                    type="button"
                    disabled={filteredCertificates.length <= 1}
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredCertificates.length) %
                          filteredCertificates.length
                      )
                    }
                    className="dev-pill inline-flex items-center gap-1.5 rounded-lg px-3.5 sm:px-4 min-h-[40px] text-xs font-semibold disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>

                  <span className="text-xs font-semibold text-[#A1A1AA]">
                    {selectedIndex + 1} / {filteredCertificates.length}
                  </span>

                  <button
                    type="button"
                    disabled={filteredCertificates.length <= 1}
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % filteredCertificates.length
                      )
                    }
                    className="copper-btn inline-flex items-center gap-1.5 rounded-lg px-4 min-h-[40px] text-xs font-bold disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
