import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface MarqueeWebsiteCardProps {
  project: ProjectItem;
}

const MarqueeWebsiteCard: React.FC<MarqueeWebsiteCardProps> = ({ project }) => {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.name} website`}
      style={{ contain: "layout style paint" }}
      className="group relative w-[290px] h-[195px] sm:w-[370px] sm:h-[240px] shrink-0 rounded-2xl overflow-hidden bg-white border-2 border-[#111827] shadow-[4px_4px_0_#111827] hover:translate-y-[-2px] transition-transform duration-200 flex flex-col"
    >
      <div className="relative flex-1 overflow-hidden bg-[#F1F5F9] border-b-2 border-[#111827]">
        <img
          src={project.screenshot}
          alt={`${project.name} UI preview`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-[#FACC15] border-2 border-[#111827] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#111827]">
          {project.number} · {project.category}
        </span>
      </div>

      <div className="px-3.5 py-2.5 bg-white flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display text-sm font-bold text-[#111827] truncate">
            {project.name}
          </h3>
          <p className="text-[11px] font-medium text-[#475569] truncate">
            {project.tech.join(" · ")}
          </p>
        </div>
        <span className="w-7 h-7 rounded-full bg-[#2563EB] border-2 border-[#111827] text-white flex items-center justify-center shrink-0 group-hover:bg-[#FACC15] group-hover:text-[#111827] transition-colors">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </a>
  );
};

interface MarqueeSectionProps {
  lang: Lang;
}

export const MarqueeSection: React.FC<MarqueeSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const topRowItems = [...PROJECTS, ...PROJECTS];
  const bottomRowBase = [...PROJECTS.slice(4), ...PROJECTS.slice(0, 4)];
  const bottomRowItems = [...bottomRowBase, ...bottomRowBase];

  return (
    <section
      aria-label="Live websites marquee showcase"
      className="w-full py-6 sm:py-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111827]">
          {t.marqueeHeading}
        </h2>
        <span className="neo-card-sm rounded-full bg-[#86EFAC] px-3.5 py-1 text-xs font-bold text-[#111827] -rotate-1">
          {t.marqueeBadge}
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {/* Top Row: Auto Left -> Right */}
        <div className="marquee-row overflow-hidden py-1">
          <div className="animate-marquee-right gap-4 pr-4">
            {topRowItems.map((project, idx) => (
              <MarqueeWebsiteCard
                key={`top-${project.number}-${idx}`}
                project={project}
              />
            ))}
          </div>
        </div>

        {/* Bottom Row: Auto Right -> Left */}
        <div className="marquee-row overflow-hidden py-1">
          <div className="animate-marquee-left gap-4 pr-4">
            {bottomRowItems.map((project, idx) => (
              <MarqueeWebsiteCard
                key={`bottom-${project.number}-${idx}`}
                project={project}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
