import React, { useEffect, useRef } from "react";
import { X, ExternalLink, Github, MapPin, Calendar, Clock } from "lucide-react";
import { DetailItem } from "@/data/portfolioData";

interface DetailModalProps {
  item: DetailItem | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ item, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
      lastFocusedRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-labelledby="detail-modal-title"
      className="w-[calc(100%-1.5rem)] max-w-3xl max-h-[90vh] p-0 m-auto rounded-xl bg-surface text-ink border border-line shadow-2xl overflow-y-auto"
    >
      {item && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-canvas/85 border border-line flex items-center justify-center text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {item.kind === "project" && (
            <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-canvas">
              <img
                src={item.image}
                alt={`${item.title} screenshot`}
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-14">
                <span className="inline-block px-2 py-0.5 rounded bg-accent text-white text-[10px] font-mono uppercase tracking-wider mb-2">
                  {item.statusLabel}
                </span>
                <h2
                  id="detail-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                >
                  {item.title}
                </h2>
                <p className="text-xs font-mono text-ink/90 mt-1">{item.category}</p>
              </div>
            </div>
          )}

          {item.kind !== "project" && (
            <div className="px-6 pt-7 pb-4 border-b border-line pr-14">
              <span className="inline-block px-2 py-0.5 rounded bg-accent/15 border border-accent/30 text-accent text-[10px] font-mono uppercase tracking-wider mb-2">
                {item.kind}
              </span>
              <h2
                id="detail-modal-title"
                className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
              >
                {item.kind === "experience" ? item.company : item.title}
              </h2>
              {item.kind === "experience" && (
                <p className="text-sm text-ink/85 mt-1">{item.role}</p>
              )}
              {item.kind === "certification" && (
                <p className="text-sm text-ink/85 mt-1">
                  {item.issuer}
                  {item.date ? ` · ${item.date}` : ""}
                </p>
              )}
            </div>
          )}

          <div className="p-6 space-y-5">
            {item.kind === "project" && (
              <>
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
                      Overview
                    </h3>
                    <p className="text-sm sm:text-base text-ink/95 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
                      Problem &amp; Purpose
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{item.purpose}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-card border border-line text-xs font-mono text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {item.liveLink && (
                    <a
                      href={item.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent hover:bg-accent/90 text-white text-sm font-semibold transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {item.githubLink && (
                    <a
                      href={item.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-card border border-line hover:border-ink/50 text-ink text-sm font-semibold transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </>
            )}

            {item.kind === "skill" && (
              <>
                <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                  {item.summary}
                </p>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Tools &amp; Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-md bg-card border border-line text-xs font-mono text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {item.kind === "experience" && (
              <>
                <div className="flex flex-wrap gap-4 text-xs font-mono text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    {item.period}
                  </span>
                  {item.durationLabel && (
                    <span className="inline-flex items-center gap-1.5 text-accent">
                      <Clock className="w-3.5 h-3.5" />
                      {item.durationLabel}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    {item.location}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-ink/95 leading-relaxed">
                  {item.summary}
                </p>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2 text-sm text-muted list-disc pl-5">
                    {item.achievements.map((point, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-card border border-line text-xs font-mono text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {item.kind === "certification" && (
              <>
                {item.summary && (
                  <p className="text-sm text-ink/90 leading-relaxed">{item.summary}</p>
                )}
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent hover:bg-accent/90 text-white text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Credential</span>
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
};
