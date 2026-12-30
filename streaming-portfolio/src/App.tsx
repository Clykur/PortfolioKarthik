import { useMemo, useState } from "react";
import {
  DetailItem,
  ProfileId,
  RowKey,
  heroProject,
  portfolioData,
} from "@/data/portfolioData";
import { ProfileSelector } from "@/components/ProfileSelector";
import { Navbar } from "@/components/Navbar";
import { HeroBanner } from "@/components/HeroBanner";
import { ContentRow } from "@/components/ContentRow";
import { DetailModal } from "@/components/DetailModal";
import { Footer } from "@/components/Footer";

const SESSION_KEY = "kn_streaming_profile";

function getInitialProfile(): ProfileId | null {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY) as ProfileId | null;
    if (saved && portfolioData.profiles.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
    // sessionStorage unavailable
  }
  return null;
}

export default function App() {
  const [selectedProfile, setSelectedProfile] = useState<ProfileId | null>(getInitialProfile);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState<DetailItem | null>(null);

  const handleChooseProfile = (id: ProfileId) => {
    setSelectedProfile(id);
    try {
      sessionStorage.setItem(SESSION_KEY, id);
    } catch {
      // ignore storage errors
    }
  };

  const handleSkip = () => {
    handleChooseProfile("visitor");
  };

  const handleSwitchProfile = () => {
    setSelectedProfile(null);
    setSearchQuery("");
  };

  const activeProfileObj = useMemo(
    () => portfolioData.profiles.find((p) => p.id === selectedProfile) ?? portfolioData.profiles[3],
    [selectedProfile]
  );

  const orderedRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matches = (text: string) => text.toLowerCase().includes(query);

    const rowDataMap: Record<RowKey, DetailItem[]> = {
      projects: portfolioData.projects.filter(
        (p) =>
          !query ||
          matches(p.title) ||
          matches(p.category) ||
          matches(p.description) ||
          matches(p.purpose) ||
          p.technologies.some(matches)
      ),
      skills: portfolioData.skills.filter(
        (s) =>
          !query ||
          matches(s.title) ||
          matches(s.summary) ||
          s.items.some(matches)
      ),
      experience: portfolioData.experience.filter(
        (e) =>
          !query ||
          matches(e.company) ||
          matches(e.role) ||
          matches(e.summary) ||
          e.achievements.some(matches) ||
          e.technologies.some(matches)
      ),
      certifications: portfolioData.certifications.filter(
        (c) =>
          !query ||
          matches(c.title) ||
          matches(c.issuer) ||
          (c.summary ? matches(c.summary) : false)
      ),
    };

    return activeProfileObj.rowOrder
      .map((key) => ({
        key,
        ...portfolioData.rowMeta[key],
        items: rowDataMap[key],
      }))
      .filter((row) => row.items.length > 0);
  }, [activeProfileObj, searchQuery]);

  const navVisibleRows = useMemo(() => {
    const nonEmpty: Record<RowKey, boolean> = {
      projects: portfolioData.projects.length > 0,
      skills: portfolioData.skills.length > 0,
      experience: portfolioData.experience.length > 0,
      certifications: portfolioData.certifications.length > 0,
    };
    return activeProfileObj.rowOrder.filter((key) => nonEmpty[key]);
  }, [activeProfileObj]);

  if (!selectedProfile) {
    return (
      <ProfileSelector
        onSelect={handleChooseProfile}
        onSkip={handleSkip}
      />
    );
  }

  return (
    <div className="animate-page-in min-h-screen bg-canvas text-ink flex flex-col">
      <a
        href="#main-rows"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2 focus:rounded-md focus:bg-accent focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar
        activeProfile={selectedProfile}
        visibleRows={navVisibleRows}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSwitchProfile={handleSwitchProfile}
      />

      <main id="main-rows" className="flex-1">
        {!searchQuery.trim() && (
          <HeroBanner
            project={heroProject}
            onOpenDetails={setActiveItem}
          />
        )}

        <div className={searchQuery.trim() ? "pt-24 pb-8" : "pt-4 pb-8"}>
          {searchQuery.trim() && (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-2">
              <p className="text-sm text-muted">
                Showing results for{" "}
                <span className="text-ink font-semibold">&ldquo;{searchQuery.trim()}&rdquo;</span>
              </p>
            </div>
          )}

          {orderedRows.length > 0 ? (
            orderedRows.map((row, idx) => (
              <ContentRow
                key={row.key}
                rowKey={row.key}
                title={row.title}
                subtitle={row.subtitle}
                items={row.items}
                onSelect={setActiveItem}
                isTopRow={idx === 0 && !searchQuery.trim()}
              />
            ))
          ) : (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 text-center">
              <p className="text-lg font-semibold text-ink mb-2">
                No matches found
              </p>
              <p className="text-sm text-muted mb-5">
                Try searching for a technology like &ldquo;TypeScript&rdquo;, &ldquo;SAP&rdquo;, or a project name like &ldquo;CusOwn&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 rounded-md bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <DetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
      />
    </div>
  );
}
