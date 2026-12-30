import React from "react";
import { Briefcase, Code2, Sparkles, Compass, ArrowRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { ProfileId, ProfileOption, portfolioData } from "@/data/portfolioData";

interface ProfileSelectorProps {
  onSelect: (id: ProfileId) => void;
  onSkip: () => void;
}

const iconMap: Record<ProfileId, React.ComponentType<{ className?: string }>> = {
  recruiter: Briefcase,
  developer: Code2,
  friend: Sparkles,
  visitor: Compass,
};

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({ onSelect, onSkip }) => {
  return (
    <div
      className="animate-page-in min-h-screen w-full bg-canvas text-ink flex flex-col items-center justify-center px-5 py-10 relative overflow-hidden"
      role="region"
      aria-labelledby="whos-watching-title"
    >
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, #ea5525 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl text-center">
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <BrandMark size={30} />
          <span className="text-sm font-semibold tracking-wider uppercase text-ink/90">
            {portfolioData.brand.name}
          </span>
        </div>

        <h1
          id="whos-watching-title"
          className="text-3xl sm:text-5xl font-bold tracking-tight text-ink mb-3"
        >
          Who&rsquo;s watching?
        </h1>
        <p className="text-sm sm:text-base text-muted mb-10 max-w-md mx-auto">
          Pick a view to bring the most relevant row to the top.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {portfolioData.profiles.map((profile: ProfileOption) => {
            const Icon = iconMap[profile.id];
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => onSelect(profile.id)}
                className="group flex flex-col items-center p-4 rounded-xl bg-surface border border-line hover:border-accent hover:bg-card transition-all duration-150 focus-visible:border-accent"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-card border border-line group-hover:bg-accent/15 group-hover:border-accent/60 flex items-center justify-center mb-3 transition-colors duration-150">
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-ink group-hover:text-accent transition-colors duration-150" />
                </div>
                <span className="text-sm sm:text-base font-semibold text-ink group-hover:text-white">
                  {profile.label}
                </span>
                <span className="text-[11px] sm:text-xs text-muted mt-1 leading-snug">
                  {profile.tagline}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line text-sm font-medium text-muted hover:text-ink hover:border-ink/40 transition-colors"
        >
          <span>Skip</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
