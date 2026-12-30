import React from "react";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 28, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 240"
    width={size}
    height={size}
    fill="none"
    className={`inline-block shrink-0 ${className}`}
    role="img"
    aria-label="Karthik Naramala monogram"
  >
    <defs>
      <clipPath id="knBrandClip">
        <rect x="0" y="16" width="200" height="208" />
      </clipPath>
    </defs>
    <g clipPath="url(#knBrandClip)">
      <line x1="98" y1="16" x2="98" y2="230" stroke="#ea5525" strokeWidth="14" strokeLinecap="butt" />
      <line x1="60" y1="22" x2="98" y2="22" stroke="#ea5525" strokeWidth="14" strokeLinecap="square" />
      <line x1="62" y1="22" x2="98" y2="58" stroke="#ea5525" strokeWidth="14" strokeLinecap="butt" />
      <path d="M 60 22 C 44 42, 24 100, 24 162 C 24 188, 27 210, 29 230" stroke="#ea5525" strokeWidth="14" strokeLinecap="butt" />
      <line x1="34" y1="34" x2="102" y2="102" stroke="#ea5525" strokeWidth="14" strokeLinecap="butt" />
      <line x1="102" y1="94" x2="52" y2="198" stroke="#ea5525" strokeWidth="14" strokeLinecap="butt" />
      <path d="M 98 22 L 138 22 C 164 22, 178 38, 178 60 C 178 82, 164 98, 138 98 L 98 98" stroke="#ea5525" strokeWidth="14" strokeLinecap="butt" strokeLinejoin="miter" />
      <line x1="94" y1="94" x2="178" y2="230" stroke="#ea5525" strokeWidth="14" strokeLinecap="butt" />
      <circle cx="98" cy="98" r="8" fill="#f4f3ef" />
    </g>
  </svg>
);

