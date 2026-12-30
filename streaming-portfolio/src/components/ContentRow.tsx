import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Layers, Briefcase, Award, ArrowUpRight } from "lucide-react";
import {
  DetailItem,
  ProjectEntry,
  SkillEntry,
  ExperienceEntry,
  CertificationEntry,
  RowKey,
} from "@/data/portfolioData";

interface ContentRowProps {
  rowKey: RowKey;
  title: string;
  subtitle: string;
  items: DetailItem[];
  onSelect: (item: DetailItem) => void;
  isTopRow?: boolean;
}

export const ContentRow: React.FC<ContentRowProps> = ({
  rowKey,
  title,
  subtitle,
  items,
  onSelect,
  isTopRow = false,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollButtons();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [items.length]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(280, Math.floor(el.clientWidth * 0.78));
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <section
      id={`row-${rowKey}`}
      aria-labelledby={`heading-${rowKey}`}
      className="relative max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-8 scroll-mt-20"
    >
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2
              id={`heading-${rowKey}`}
              className="text-xl sm:text-2xl font-bold tracking-tight text-ink"
            >
              {title}
            </h2>
            {isTopRow && (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-accent/15 text-accent border border-accent/30">
                Up Next
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-muted mt-0.5">{subtitle}</p>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            disabled={!canScrollLeft}
            aria-label={`Scroll ${title} left`}
            className="w-8 h-8 rounded-full border border-line bg-surface flex items-center justify-center text-ink hover:border-accent hover:text-accent disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            disabled={!canScrollRight}
            aria-label={`Scroll ${title} right`}
            className="w-8 h-8 rounded-full border border-line bg-surface flex items-center justify-center text-ink hover:border-accent hover:text-accent disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="row-scroll flex gap-4 overflow-x-auto pb-5 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {items.map((item) => {
          if (item.kind === "project") {
            return <ProjectCard key={item.id} item={item} onSelect={onSelect} />;
          }
          if (item.kind === "skill") {
            return <SkillCard key={item.id} item={item} onSelect={onSelect} />;
          }
          if (item.kind === "experience") {
            return <ExperienceCard key={item.id} item={item} onSelect={onSelect} />;
          }
          return <CertificationCard key={item.id} item={item} onSelect={onSelect} />;
        })}
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{
  item: ProjectEntry;
  onSelect: (item: DetailItem) => void;
}> = ({ item, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(item)}
    className="row-card group relative shrink-0 w-[82vw] sm:w-[320px] md:w-[340px] rounded-lg overflow-hidden bg-card border border-line text-left flex flex-col"
  >
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
      <img
        src={item.image}
        alt={`${item.title} preview`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80"
        aria-hidden="true"
      />
      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-canvas/85 border border-line/80 text-[10px] font-mono uppercase tracking-wider text-ink">
        {item.statusLabel}
      </span>
    </div>

    <div className="p-4 flex flex-col flex-1">
      <div className="flex items-start justify-between gap-2 mb-1">
        <h3 className="text-base font-bold text-ink group-hover:text-white leading-snug">
          {item.title}
        </h3>
        <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent shrink-0 mt-0.5 transition-colors" />
      </div>
      <p className="text-xs font-mono text-accent mb-2">{item.category}</p>
      <p className="text-xs text-muted line-clamp-2 leading-relaxed mb-3">
        {item.description}
      </p>
      <div className="mt-auto flex flex-wrap gap-1.5">
        {item.technologies.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded bg-surface border border-line text-[10px] font-mono text-ink/85"
          >
            {tech}
          </span>
        ))}
        {item.technologies.length > 3 && (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono text-muted">
            +{item.technologies.length - 3}
          </span>
        )}
      </div>
    </div>
  </button>
);

const SkillCard: React.FC<{
  item: SkillEntry;
  onSelect: (item: DetailItem) => void;
}> = ({ item, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(item)}
    className="row-card group shrink-0 w-[80vw] sm:w-[300px] rounded-lg p-5 bg-card border border-line text-left flex flex-col"
  >
    <div className="w-10 h-10 rounded-md bg-surface border border-line group-hover:border-accent/60 group-hover:bg-accent/10 flex items-center justify-center mb-3 transition-colors">
      <Layers className="w-5 h-5 text-accent" />
    </div>
    <h3 className="text-base font-bold text-ink group-hover:text-white mb-1.5">
      {item.title}
    </h3>
    <p className="text-xs text-muted leading-relaxed mb-4 line-clamp-2">
      {item.summary}
    </p>
    <div className="mt-auto flex flex-wrap gap-1.5">
      {item.items.slice(0, 5).map((skill) => (
        <span
          key={skill}
          className="px-2 py-0.5 rounded bg-surface border border-line text-[10px] font-mono text-ink/90"
        >
          {skill}
        </span>
      ))}
      {item.items.length > 5 && (
        <span className="px-2 py-0.5 rounded text-[10px] font-mono text-muted">
          +{item.items.length - 5}
        </span>
      )}
    </div>
  </button>
);

const ExperienceCard: React.FC<{
  item: ExperienceEntry;
  onSelect: (item: DetailItem) => void;
}> = ({ item, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(item)}
    className="row-card group shrink-0 w-[84vw] sm:w-[340px] rounded-lg p-5 bg-card border border-line text-left flex flex-col"
  >
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="w-10 h-10 rounded-md bg-surface border border-line group-hover:border-accent/60 group-hover:bg-accent/10 flex items-center justify-center shrink-0 transition-colors">
        <Briefcase className="w-5 h-5 text-accent" />
      </div>
      <div className="text-right">
        <span className="block text-[11px] font-mono text-ink/90">{item.period}</span>
        {item.durationLabel && (
          <span className="block text-[11px] font-mono text-accent mt-0.5">
            {item.durationLabel}
          </span>
        )}
      </div>
    </div>

    <h3 className="text-base font-bold text-ink group-hover:text-white leading-snug">
      {item.company}
    </h3>
    <p className="text-xs font-medium text-ink/85 mb-2">{item.role}</p>
    <p className="text-xs text-muted leading-relaxed line-clamp-2 mb-4">
      {item.summary}
    </p>

    <div className="mt-auto flex flex-wrap gap-1.5">
      {item.technologies.slice(0, 4).map((tech) => (
        <span
          key={tech}
          className="px-2 py-0.5 rounded bg-surface border border-line text-[10px] font-mono text-ink/85"
        >
          {tech}
        </span>
      ))}
    </div>
  </button>
);

const CertificationCard: React.FC<{
  item: CertificationEntry;
  onSelect: (item: DetailItem) => void;
}> = ({ item, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(item)}
    className="row-card group shrink-0 w-[80vw] sm:w-[300px] rounded-lg p-5 bg-card border border-line text-left flex flex-col"
  >
    <div className="w-10 h-10 rounded-md bg-surface border border-line group-hover:border-accent/60 flex items-center justify-center mb-3">
      <Award className="w-5 h-5 text-accent" />
    </div>
    <h3 className="text-base font-bold text-ink group-hover:text-white mb-1 leading-snug">
      {item.title}
    </h3>
    <p className="text-xs font-mono text-muted">
      {item.issuer}
      {item.date ? ` · ${item.date}` : ""}
    </p>
  </button>
);
