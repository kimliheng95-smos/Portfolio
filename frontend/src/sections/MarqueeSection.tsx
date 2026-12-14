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
      className="group relative w-[250px] h-[168px] sm:w-[370px] sm:h-[240px] shrink-0 rounded-2xl overflow-hidden dev-card hover:border-[#DF8764]/60 flex flex-col"
    >
      <div className="relative flex-1 overflow-hidden bg-[#141416] border-b border-[#27272A]">
        <img
          src={project.screenshot}
          alt={`${project.name} UI preview`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
        />
        <span className="absolute top-2.5 left-2.5 rounded-md bg-[#111111]/90 border border-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#DF8764]">
          {project.number} · {project.category}
        </span>
      </div>

      <div className="px-3.5 py-2.5 bg-[#171717] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display text-sm font-bold text-white truncate">
            {project.name}
          </h3>
          <p className="text-[11px] font-medium text-[#A1A1AA] truncate">
            {project.tech.join(" · ")}
          </p>
        </div>
        <span className="w-7 h-7 rounded-lg bg-[#222226] border border-[#34343A] text-[#E4E4E7] flex items-center justify-center shrink-0 group-hover:bg-[#DF7F59] group-hover:border-[#DF7F59] group-hover:text-white transition-colors">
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
      className="w-full py-5 sm:py-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-3.5 sm:mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        <h2 className="font-display font-bold text-base sm:text-xl text-white">
          {t.marqueeHeading}
        </h2>
        <span className="self-start sm:self-auto rounded-full status-amber px-3 py-1 text-[11px] sm:text-xs font-semibold">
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
