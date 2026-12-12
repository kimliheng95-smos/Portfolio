import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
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
import {
  CERTIFICATES,
  CERTIFICATE_CATEGORIES,
  CertificateCategory,
} from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface CertificatesSectionProps {
  lang: Lang;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const stats = useMemo(() => {
    const issuers = new Set(CERTIFICATES.map((c) => c.shortIssuer)).size;
    const distinctions = CERTIFICATES.filter((c) => c.distinction).length;
    const perfectScores = CERTIFICATES.filter((c) => c.score === "100%").length;

    return [
      { value: CERTIFICATES.length, label: "Total Certificates", bg: "bg-[#FACC15]" },
      { value: issuers, label: "Issuing Orgs", bg: "bg-[#86EFAC]" },
      { value: distinctions, label: "With Distinction", bg: "bg-[#F9A8D4]" },
      { value: perfectScores, label: "100% Skill Scores", bg: "bg-[#93C5FD]" },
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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      {/* Header */}
      <FadeIn delay={0} y={24}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111827]">
                {t.certificates.title}
              </h2>
              <span className="neo-card-sm rounded-full bg-[#86EFAC] px-3.5 py-1 text-xs font-extrabold text-[#111827] -rotate-2">
                {t.certificates.sticker}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#475569] font-medium max-w-2xl">
              {t.certificates.subtitle}
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`neo-card-sm rounded-2xl ${stat.bg} px-4 py-4 text-center`}
          >
            <strong className="font-display block text-2xl sm:text-3xl font-bold text-[#111827]">
              {stat.value}
            </strong>
            <span className="text-xs font-bold uppercase tracking-wider text-[#111827]/85">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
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
              className={`neo-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold ${
                isActive
                  ? "bg-[#2563EB] text-white"
                  : "bg-white text-[#111827]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                  isActive
                    ? "bg-[#FACC15] text-[#111827]"
                    : "bg-[#FFF9E8] text-[#111827] border border-[#111827]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCertificates.map((cert, index) => (
          <motion.article
            key={`${cert.title}-${cert.shortIssuer}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "40px", amount: 0 }}
            transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
            className="neo-card rounded-[24px] overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative w-full h-[210px] p-3 bg-[#FFF9E8] border-b-2 border-[#111827] flex items-center justify-center overflow-hidden cursor-pointer"
              aria-label={`View details for ${cert.title}`}
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#111827] text-white text-[11px] font-bold px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5" />
                Preview
              </span>
            </button>

            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {cert.shortIssuer} · {cert.date}
                </span>
                <span
                  className={`rounded-full border border-[#111827] px-2.5 py-0.5 text-[11px] font-bold ${
                    cert.distinction
                      ? "bg-[#FACC15] text-[#111827]"
                      : "bg-[#86EFAC] text-[#111827]"
                  }`}
                >
                  {cert.statusLabel}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-[#111827] leading-snug mb-2">
                {cert.title}
              </h3>

              <p className="text-sm text-[#475569] leading-relaxed mb-4">
                {cert.description}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-2 mb-4">
                <span className="rounded-lg bg-[#FFF9E8] border border-[#111827] px-2.5 py-1 text-[11px] font-bold text-[#111827]">
                  {cert.category}
                </span>
                {cert.credentialId ? (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF9E8] border border-[#111827] px-2.5 py-1 text-[11px] font-semibold text-[#111827] truncate max-w-full">
                    <Award className="w-3 h-3 shrink-0 text-[#2563EB]" />
                    {cert.credentialId}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF9E8] border border-[#111827] px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
                    <QrCode className="w-3 h-3 shrink-0 text-[#2563EB]" />
                    QR on Certificate
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="neo-btn rounded-xl bg-[#FFF9E8] hover:bg-[#FACC15] text-[#111827] w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider"
              >
                <span>{t.certificates.viewBtn}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Modal Preview & Information */}
      <AnimatePresence>
        {selectedCert && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] rounded-[28px] bg-white text-[#111827] border-2 border-[#111827] shadow-[8px_8px_0_#111827] overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 px-6 py-4 bg-[#FACC15] border-b-2 border-[#111827]">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#111827]/80 mb-0.5">
                    {selectedCert.issuer} · {selectedCert.type}
                  </p>
                  <h4
                    id="cert-modal-title"
                    className="font-display text-xl sm:text-2xl font-bold text-[#111827]"
                  >
                    {selectedCert.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close certificate preview"
                  className="neo-btn rounded-full p-2 bg-white text-[#111827]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-5">
                <div className="rounded-2xl bg-[#FFF9E8] border-2 border-[#111827] p-3 flex items-center justify-center">
                  <img
                    src={selectedCert.image}
                    alt={`${selectedCert.title} preview`}
                    className="max-h-[50vh] w-auto object-contain rounded-lg"
                  />
                </div>

                <p className="text-sm sm:text-base text-[#334155] leading-relaxed font-medium">
                  {selectedCert.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] p-3.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      Recipient
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      {selectedCert.recipient}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] p-3.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      Issued By
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      {selectedCert.issuer}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] p-3.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      Date Issued
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      {selectedCert.date}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] p-3.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      Result / Honor
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      {selectedCert.statusLabel}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] p-3.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      Category
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      {selectedCert.category}
                    </strong>
                  </div>
                  {selectedCert.credentialId && (
                    <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] p-3.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                        Credential ID
                      </span>
                      <code className="text-xs font-bold text-[#111827] break-all">
                        {selectedCert.credentialId}
                      </code>
                    </div>
                  )}
                  {selectedCert.signatory && (
                    <div className="rounded-xl bg-[#FFF9E8] border-2 border-[#111827] p-3.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                        Authorized By
                      </span>
                      <strong className="text-sm font-bold text-[#111827]">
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
                    className="neo-btn rounded-full bg-[#86EFAC] text-[#111827] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify at {selectedCert.verifyLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#FFF9E8] border-t-2 border-[#111827]">
                <button
                  type="button"
                  disabled={filteredCertificates.length <= 1}
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredCertificates.length) %
                        filteredCertificates.length
                    )
                  }
                  className="neo-btn inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#111827] disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                <span className="text-xs font-bold text-[#111827]">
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
                  className="neo-btn inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
