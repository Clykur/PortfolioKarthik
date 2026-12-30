import cusownImg from "@/assets/cusown-dashboard.webp";
import ledgerosImg from "@/assets/ledgeros-dashboard.webp";
import clykurStudioImg from "@/assets/clykur-studio-platform.webp";
import drapevaSareeImg from "@/assets/drapeva-saree-platform.webp";
import neevLibraryImg from "@/assets/neev-digital-library.webp";
import careernovaImg from "@/assets/careernova-dashboard.webp";
import profileImg from "@/assets/karthik-professional.webp";
import { formatTenure } from "@/lib/tenure";

export type RowKey = "projects" | "skills" | "experience" | "certifications";
export type ProfileId = "recruiter" | "developer" | "friend" | "visitor";

export interface ProfileOption {
  id: ProfileId;
  label: string;
  tagline: string;
  initials: string;
  rowOrder: RowKey[];
}

export interface ProjectEntry {
  id: string;
  kind: "project";
  title: string;
  category: string;
  description: string;
  purpose: string;
  image: string;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
  featuredHero?: boolean;
  statusLabel: string;
}

export interface SkillEntry {
  id: string;
  kind: "skill";
  title: string;
  summary: string;
  items: string[];
}

export interface ExperienceEntry {
  id: string;
  kind: "experience";
  company: string;
  role: string;
  period: string;
  durationLabel?: string;
  location: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface EducationEntry {
  degree: string;
  period: string;
  focus: string;
}

export interface CertificationEntry {
  id: string;
  kind: "certification";
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  summary?: string;
}

export type DetailItem = ProjectEntry | SkillEntry | ExperienceEntry | CertificationEntry;

const wiproTenure = formatTenure("2025-09-15");

export const portfolioData = {
  brand: {
    name: "Karthik Naramala",
    shortName: "Karthik",
    role: "Software Engineer & Product Builder",
    subtitle: `Software Engineer @ Wipro (SAP ABAP & ABAP on HANA) · Software Developer @ Clykur`,
    location: "Bangalore, India",
    availability: "Available Worldwide",
    email: "karthik.naramala@clykur.com",
    profileImage: profileImg,
    resumeUrl: "/resume.html",
    siteUrl: "https://karthiknaramala.clykur.com",
    accentHex: "#ea5525",
    bio: `Software Developer and Product Builder working across enterprise systems and modern web/mobile architectures. Currently a Software Engineer at Wipro specializing in SAP ABAP & ABAP on HANA (${wiproTenure}), and Software Developer at Clykur.`,
    socials: [
      { label: "GitHub", href: "https://github.com/karthiknaramala9949" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/venkata-karthik-naramala-a35a7a224/" },
      { label: "X", href: "https://x.com/Karthiknara9949" },
      { label: "Clykur", href: "https://www.clykur.com" },
    ],
  },

  profiles: [
    {
      id: "recruiter",
      label: "Recruiter",
      tagline: "Experience first, then projects & stack",
      initials: "RC",
      rowOrder: ["experience", "projects", "skills", "certifications"],
    },
    {
      id: "developer",
      label: "Developer",
      tagline: "Systems, architecture & tech stack",
      initials: "DV",
      rowOrder: ["projects", "skills", "experience", "certifications"],
    },
    {
      id: "friend",
      label: "Friend",
      tagline: "What I've been building lately",
      initials: "FR",
      rowOrder: ["projects", "experience", "certifications", "skills"],
    },
    {
      id: "visitor",
      label: "Visitor",
      tagline: "Highlights across everything",
      initials: "VS",
      rowOrder: ["projects", "experience", "skills", "certifications"],
    },
  ] as ProfileOption[],

  rowMeta: {
    projects: {
      title: "Top Projects",
      subtitle: "Production web, mobile, and multi-tenant systems",
    },
    skills: {
      title: "Skills & Stack",
      subtitle: "Enterprise SAP HANA paired with modern TypeScript product engineering",
    },
    experience: {
      title: "Experience",
      subtitle: "Enterprise engineering, studio leadership, and education",
    },
    certifications: {
      title: "Certifications",
      subtitle: "Verified credentials and courses",
    },
  } as Record<RowKey, { title: string; subtitle: string }>,

  projects: [
    {
      id: "cusown",
      kind: "project",
      title: "CusOwn",
      category: "Slot Booking Platform",
      description:
        "Production multi-tenant slot booking & scheduling infrastructure with realtime availability synchronization.",
      purpose:
        "Eliminates double-booking race conditions under high concurrent demand using optimistic concurrency control, PostgreSQL Row-Level Security, and automated multi-channel client alerts.",
      image: cusownImg,
      technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Zustand"],
      liveLink: "https://cusown.clykur.com",
      githubLink: "https://github.com/Clykur/CusOwn",
      featuredHero: true,
      statusLabel: "Live Platform",
    },
    {
      id: "ledgeros",
      kind: "project",
      title: "LedgerOS",
      category: "AI Financial Systems",
      description:
        "AI-powered financial operating system for startup founders and early-stage ventures.",
      purpose:
        "Replaces fragmented spreadsheets with predictive burn-rate telemetry, interactive what-if financial modeling simulators, and verifiable PDF investor reports.",
      image: ledgerosImg,
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "Framer Motion", "jsPDF"],
      liveLink: "https://ledgeros.clykur.com",
      githubLink: "https://github.com/Clykur/LedgerOS",
      statusLabel: "Live Platform",
    },
    {
      id: "clykur-studio",
      kind: "project",
      title: "Clykur Studio Platform",
      category: "Company Studio Platform",
      description:
        "Official company website and client portal for Clykur, an AI-native digital product engineering studio.",
      purpose:
        "Engineered for sub-second edge response times with Google GenAI assistant integration, structured project intake pipelines, and fluid GPU-accelerated interaction physics.",
      image: clykurStudioImg,
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google GenAI SDK", "Supabase"],
      liveLink: "https://www.clykur.com",
      githubLink: "https://github.com/Clykur/Website",
      statusLabel: "Live Platform",
    },
    {
      id: "drapeva",
      kind: "project",
      title: "Drapeva",
      category: "Saree E-Commerce Platform",
      description:
        "Direct-to-consumer premium Indian saree and ethnic wear digital storefront.",
      purpose:
        "Engineered as an e-commerce platform showcasing authentic handloom weaves (Kanjivaram, Banarasi, Chanderi) with high-res fabric detail previews, Razorpay checkout, and monorepo order processing.",
      image: drapevaSareeImg,
      technologies: ["Next.js", "React", "TypeScript", "Node.js", "Express", "Supabase", "Razorpay"],
      liveLink: "https://drapeva.in",
      githubLink: "https://github.com/Clykur/drapeva",
      statusLabel: "Live Platform",
    },
    {
      id: "neev",
      kind: "project",
      title: "Neev",
      category: "Digital Library Platform",
      description:
        "Modern digital library discovery, cataloging, and reading management platform.",
      purpose:
        "Streamlines digital book borrowing and exploration with catalog search across academic and literature collections, reading progress tracking, and Gemini AI book analysis.",
      image: neevLibraryImg,
      technologies: ["React", "TypeScript", "Supabase", "PostgreSQL", "Google Gemini API", "TanStack Query"],
      liveLink: "https://nev-phygital-library.vercel.app",
      githubLink: "https://github.com/Clykur/nev-phygital-library",
      statusLabel: "Live Platform",
    },
    {
      id: "careernova",
      kind: "project",
      title: "CareerNova",
      category: "AI Talent Systems",
      description:
        "AI-assisted career acceleration platform with structured discovery and preparation.",
      purpose:
        "Streamlines technical recruitment preparation through LLM-assisted resume optimization, ATS structural analysis, and interactive technical interview simulations.",
      image: careernovaImg,
      technologies: ["React", "Vite", "TypeScript", "Express", "Drizzle ORM", "PostgreSQL", "OpenAI API"],
      githubLink: "https://github.com/Clykur/CareerNova-Beta",
      statusLabel: "Open Source",
    },
  ] as ProjectEntry[],

  skills: [
    {
      id: "languages-enterprise",
      kind: "skill",
      title: "Languages & Enterprise",
      summary: "Core programming languages spanning enterprise SAP development and modern full-stack products.",
      items: ["SAP ABAP", "ABAP on HANA", "CDS Views", "AMDP", "TypeScript", "JavaScript", "Python", "SQL"],
    },
    {
      id: "enterprise-systems",
      kind: "skill",
      title: "Enterprise Systems",
      summary: "High-throughput SAP data modeling, code pushdown, and database optimization.",
      items: ["SAP S/4HANA", "SAP HANA Database", "CDS Views", "AMDP", "Code Pushdown", "SAP NetWeaver"],
    },
    {
      id: "frontend-mobile",
      kind: "skill",
      title: "Frontend & Mobile",
      summary: "Responsive web interfaces and cross-platform native mobile applications.",
      items: ["React.js", "Next.js", "React Native", "Expo", "Tailwind CSS", "Zustand", "Redux"],
    },
    {
      id: "backend-databases",
      kind: "skill",
      title: "Backend, APIs & Data",
      summary: "Relational schema design, row-level security, and production API services.",
      items: ["Node.js", "Express.js", "RESTful APIs", "PostgreSQL", "Supabase", "Supabase RLS", "Edge Functions"],
    },
    {
      id: "devops-tooling",
      kind: "skill",
      title: "DevOps & Workflow",
      summary: "Version control, containerization, edge deployment, and delivery workflows.",
      items: ["Git", "GitHub", "Docker", "Vite", "Postman", "Linux", "Cloudflare", "Vercel", "CI/CD", "Agile SDLC"],
    },
  ] as SkillEntry[],

  experience: [
    {
      id: "wipro",
      kind: "experience",
      company: "Wipro",
      role: "Software Engineer — SAP ABAP & ABAP on HANA",
      period: "Sept 2025 — Present",
      durationLabel: wiproTenure,
      location: "Bangalore, India",
      summary: `Enterprise software engineering specializing in SAP ABAP, ABAP on HANA, and high-performance database architectures (${wiproTenure}).`,
      achievements: [
        "Developed mission-critical enterprise workflows and business logic using SAP ABAP and ABAP on HANA code pushdown mechanisms.",
        "Engineered optimized Core Data Services (CDS) views, associations, and AMDP procedures on SAP HANA.",
        "Conducted performance analysis, database tuning, and SQL trace optimization for high-throughput enterprise processing.",
      ],
      technologies: ["SAP ABAP", "ABAP on HANA", "SAP S/4HANA", "CDS Views", "AMDP", "SQL"],
    },
    {
      id: "clykur",
      kind: "experience",
      company: "Clykur",
      role: "Software Developer",
      period: "2024 — Present",
      location: "Bangalore, India",
      summary:
        "Digital product engineering studio building high-performance web, mobile, and SaaS architectures.",
      achievements: [
        "Architected and shipped production applications from initial schema specification to multi-tenant deployment.",
        "Engineered scalable database models, PostgreSQL Row-Level Security (RLS) policies, and edge-rendered Next.js platforms.",
        "Led full-cycle product engineering across React Native, Supabase, and TypeScript environments.",
        "Engineered continuous deployment pipelines with automated previews, Docker containerization, and automated verification.",
      ],
      technologies: ["TypeScript", "React Native", "Next.js", "Supabase", "PostgreSQL", "Docker"],
    },
    {
      id: "cusown-exp",
      kind: "experience",
      company: "CusOwn",
      role: "Mobile & Systems Engineer",
      period: "2024 — Present",
      location: "Bangalore, India",
      summary:
        "Production multi-tenant appointment scheduling and client management SaaS infrastructure.",
      achievements: [
        "Engineered an optimistic concurrency reservation pipeline preventing double bookings under high concurrent traffic.",
        "Architected resilient offline-first mobile client synchronization using React Native and Supabase Realtime channels.",
        "Designed automated transactional notification triggers across multi-channel email and SMS workflows.",
      ],
      technologies: ["React Native", "Expo", "TypeScript", "Supabase Realtime", "PostgreSQL"],
    },
  ] as ExperienceEntry[],

  education: {
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    period: "2022 — 2026",
    focus: "Coursework in distributed systems, relational databases, data structures, algorithms, and networked software architecture.",
  } as EducationEntry,

  /**
   * Certifications row is hidden automatically when this array is empty.
   * Add your real certifications below to display the row immediately:
   *
   * {
   *   id: "sap-abap-cert",
   *   kind: "certification",
   *   title: "SAP Certified Associate — Back-End Developer - ABAP Cloud",
   *   issuer: "SAP",
   *   date: "2026",
   *   credentialUrl: "https://www.credly.com/badges/your-badge-id",
   *   summary: "Core ABAP Cloud, CDS views, and RESTful application programming."
   * },
   */
  certifications: [] as CertificationEntry[],
};

export const heroProject: ProjectEntry =
  portfolioData.projects.find((p) => p.featuredHero) ?? portfolioData.projects[0];
