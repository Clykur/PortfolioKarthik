import React, { useState } from "react";
import { Mail, FileText, Check, Copy, ArrowUpRight, GraduationCap } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { portfolioData } from "@/data/portfolioData";

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.brand.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolioData.brand.email}`;
    }
  };

  return (
    <footer
      id="contact-footer"
      className="mt-8 border-t border-line bg-surface/60"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={portfolioData.brand.profileImage}
                alt={portfolioData.brand.name}
                loading="lazy"
                decoding="async"
                className="w-14 h-14 rounded-full object-cover object-top border border-line"
              />
              <div>
                <div className="flex items-center gap-2">
                  <BrandMark size={18} />
                  <h2 className="text-base font-bold text-ink">
                    {portfolioData.brand.name}
                  </h2>
                </div>
                <p className="text-xs text-muted mt-0.5">
                  {portfolioData.brand.location} · {portfolioData.brand.availability}
                </p>
              </div>
            </div>

            <p className="text-sm text-muted leading-relaxed max-w-md">
              {portfolioData.brand.bio}
            </p>

            <div className="flex items-start gap-2.5 text-xs text-muted pt-1">
              <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-ink font-medium">{portfolioData.education.degree}</span>
                <span className="block font-mono text-[11px] mt-0.5">
                  {portfolioData.education.period}
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted">
              Contact &amp; Links
            </h3>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${portfolioData.brand.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>{portfolioData.brand.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center w-7 h-7 rounded border border-line bg-card text-muted hover:text-ink hover:border-accent transition-colors shrink-0"
                title={copied ? "Copied!" : "Copy email"}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
              {portfolioData.brand.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink transition-colors"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted">
              Resume
            </h3>
            <p className="text-xs text-muted leading-relaxed">
              View the print-ready resume page and save as PDF anytime.
            </p>
            <a
              href={portfolioData.brand.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent hover:bg-accent/90 text-white text-sm font-semibold transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>View / Download Resume</span>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <span>&copy; {new Date().getFullYear()} {portfolioData.brand.name}</span>
          <a href="#top" className="hover:text-ink transition-colors">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
};
