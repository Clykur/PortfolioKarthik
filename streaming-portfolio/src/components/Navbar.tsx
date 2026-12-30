import React, { useEffect, useState } from "react";
import { Search, X, Users, Menu } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { ProfileId, RowKey, portfolioData } from "@/data/portfolioData";

interface NavbarProps {
  activeProfile: ProfileId;
  visibleRows: RowKey[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSwitchProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeProfile,
  visibleRows,
  searchQuery,
  onSearchChange,
  onSwitchProfile,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const profileLabel =
    portfolioData.profiles.find((p) => p.id === activeProfile)?.label ?? "Visitor";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? "bg-canvas/95 backdrop-blur-md border-b border-line"
          : "bg-gradient-to-b from-canvas/90 via-canvas/55 to-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-6 min-w-0">
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label={`${portfolioData.brand.name} — Back to top`}
          >
            <BrandMark size={26} />
            <span className="font-bold tracking-tight text-sm sm:text-base text-ink group-hover:text-white whitespace-nowrap">
              {portfolioData.brand.name}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-5" aria-label="Portfolio sections">
            {visibleRows.map((key) => (
              <a
                key={key}
                href={`#row-${key}`}
                className="text-sm font-medium text-muted hover:text-ink transition-colors whitespace-nowrap"
              >
                {portfolioData.rowMeta[key].title}
              </a>
            ))}
            <a
              href="#contact-footer"
              className="text-sm font-medium text-muted hover:text-ink transition-colors whitespace-nowrap"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-muted absolute left-2.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search projects, skills..."
              aria-label="Search portfolio"
              className="w-36 sm:w-52 md:w-60 h-9 pl-8 pr-7 rounded-md bg-surface/90 border border-line text-xs sm:text-sm text-ink placeholder:text-muted/80 focus:border-accent focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2 text-muted hover:text-ink"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onSwitchProfile}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-md bg-surface/90 border border-line text-xs font-medium text-ink hover:border-accent transition-colors whitespace-nowrap"
            title="Switch viewer profile"
          >
            <Users className="w-3.5 h-3.5 text-accent" />
            <span>{profileLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface/90 border border-line text-ink hover:border-accent transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="lg:hidden border-t border-line bg-canvas px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {visibleRows.map((key) => (
            <a
              key={key}
              href={`#row-${key}`}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-2 rounded-md text-sm font-medium text-ink hover:bg-surface"
            >
              {portfolioData.rowMeta[key].title}
            </a>
          ))}
          <a
            href="#contact-footer"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 rounded-md text-sm font-medium text-ink hover:bg-surface"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSwitchProfile();
            }}
            className="mt-1 py-2 px-2 rounded-md text-sm font-medium text-accent hover:bg-surface flex items-center gap-2 text-left"
          >
            <Users className="w-4 h-4" />
            <span>Switch profile ({profileLabel})</span>
          </button>
        </nav>
      )}
    </header>
  );
};
