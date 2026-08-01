/**
 * ============================================================================
 *  PORTFOLIO CONTENT — SINGLE SOURCE OF TRUTH
 * ----------------------------------------------------------------------------
 *  Every word, link, number and label on the site is read from this file.
 *  Components never hardcode copy. To update the site, edit only this file.
 * ============================================================================
 */

/* ---------------------------------------------------------------------------
 * 01 — IDENTITY
 * ------------------------------------------------------------------------ */
export const profile = {
  firstName: "Rishabh",
  lastName: "Bhadani",
  fullName: "Rishabh Bhadani",
  initials: "RB",
  role: "Full-Stack Engineer",
  // Short line used under the hero name
  tagline: "I build AI-powered products end to end — React & Next.js on the front, Node and PostgreSQL underneath.",
  // Longer positioning statement (About section opener)
  summary:
    "Full-stack engineer with 2.5 years of production experience in React, Next.js and TypeScript, backed by a Java/Spring Boot foundation. I've independently designed, built and shipped two production AI applications on the Gemini API — React frontends, Express/PostgreSQL APIs, JWT auth and cloud deployment, all of it mine.",
  location: "Ahmedabad, Gujarat, India",
  locationShort: "Ahmedabad, IN",
  timezone: "IST · UTC+5:30",
  availability: "Open to new opportunities",
  available: true,
  currentCompany: "Digiwhiz",
  currentTitle: "Frontend Developer",
  avatar: "/images/portrait.jpg",
  avatarWidth: 900,
  avatarHeight: 900,
  // Rotating words in the hero headline
  rotatingRoles: [
    "Full-Stack Engineer",
    "React & Next.js Specialist",
    "AI Product Builder",
    "Performance Obsessive",
  ],
};

/* ---------------------------------------------------------------------------
 * 02 — CONTACT & SOCIAL
 * ------------------------------------------------------------------------ */
export const contactData = {
  email: "rishabhbhadani22@gmail.com",
  phone: "+91 96084 75148",
  phoneHref: "+919608475148",
  location: "Ahmedabad, Gujarat, India",
  heading: "Let's build\nsomething real.",
  blurb:
    "Got a product that needs shipping, a frontend that needs rescuing, or an AI idea that needs a working prototype? I read every message.",
  responseTime: "Usually replies within 24 hours",
  formEndpoint: "", // e.g. "https://formspree.io/f/xxxxxxx" — empty = mailto fallback
};

export const socials = [
  {
    id: "github",
    name: "GitHub",
    handle: "@rishabh14300",
    url: "https://github.com/rishabh14300",
    icon: "github",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "in/rishabh-bhadani",
    url: "https://www.linkedin.com/in/rishabh-bhadani",
    icon: "linkedin",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "@rishabh14300",
    url: "https://leetcode.com/u/rishabh14300",
    icon: "code",
  },
  {
    id: "email",
    name: "Email",
    handle: "rishabhbhadani22@gmail.com",
    url: "mailto:rishabhbhadani22@gmail.com",
    icon: "mail",
  },
];

export const resumeData = {
  url: "/resume/Rishabh_Bhadani_Fullstack_AI.pdf",
  fileName: "Rishabh_Bhadani_Fullstack_Engineer.pdf",
  updated: "2026",
};

/* ---------------------------------------------------------------------------
 * 03 — NAVIGATION
 * ------------------------------------------------------------------------ */
export const navLinks = [
  { id: "index", label: "Home", href: "#index" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "work", label: "Work", href: "#work" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/* ---------------------------------------------------------------------------
 * 04 — HEADLINE NUMBERS
 * ------------------------------------------------------------------------ */
export const statsData = [
  { value: "2.5", suffix: "yrs", label: "Production experience" },
  { value: "20", suffix: "+", label: "Apps built & shipped" },
  { value: "30", suffix: "%", label: "Avg. performance gain" },
  { value: "2", suffix: "", label: "AI products, solo-built" },
];

/* Spec-card key/values shown beside the hero */
export const specSheet = [
  { key: "Role", value: "Frontend Developer @ Digiwhiz" },
  { key: "Based in", value: "Ahmedabad, India" },
  { key: "Core stack", value: "React · Next.js · TypeScript" },
  { key: "Also fluent in", value: "Node · Express · PostgreSQL" },
  { key: "Currently", value: "Building on the Gemini API" },
  { key: "Status", value: "Open to opportunities" },
];

/* Infinite ticker strip under the hero */
export const marqueeItems = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Gemini API",
  "Tailwind CSS",
  "Redux Toolkit",
  "GraphQL",
  "Spring Boot",
  "MongoDB",
  "SSR / SSG / ISR",
  "Jest",
];

/* ---------------------------------------------------------------------------
 * 05 — ABOUT
 * ------------------------------------------------------------------------ */
export const aboutData = {
  index: "01",
  title: "About",
  note: "Who's behind the code",
  paragraphs: [
    "I started out writing Java and Spring Boot services, then deliberately walked away from a comfortable backend track to learn frontend properly. A year of self-directed study later I joined Digiwhiz, where I've spent 2.5 years building and hardening 20+ production web applications.",
    "What I care about is the boring stuff that users actually feel: bundle size, time to first paint, whether a page survives a slow 3G connection. Code splitting and lazy loading pulled 30%+ off load times across our portfolio; SSR and SSG strategies took another 25% off page speed.",
    "Outside client work I build AI products alone — design, frontend, API, database, deployment. Two of them are live. That end-to-end ownership is the part of this job I like most.",
  ],
  principles: [
    {
      no: "01",
      title: "Ship it, then sharpen it",
      body: "A deployed prototype teaches more than a perfect plan. Both my AI products went live before they were 'ready'.",
    },
    {
      no: "02",
      title: "Performance is a feature",
      body: "Code splitting, lazy loading, SSR/SSG. Measured, not assumed — 30%+ faster across 20+ apps.",
    },
    {
      no: "03",
      title: "Components should be boring",
      body: "Reusable, typed, predictable. The interesting part of an app shouldn't be its button component.",
    },
    {
      no: "04",
      title: "Own the whole line",
      body: "Frontend, API, schema, deploy. Knowing the full path makes every layer's tradeoffs obvious.",
    },
  ],
};

/* ---------------------------------------------------------------------------
 * 05b — SERVICES — what I actually get hired to do
 * ------------------------------------------------------------------------ */
export const servicesData = [
  {
    id: "ai-products",
    no: "01",
    icon: "cpu",
    title: "AI-Powered Products",
    body: "End-to-end features on the Gemini API — prompt design, structured output, and the API layer behind it. Two live products built this way, start to finish, alone.",
    points: ["Gemini API integration", "Auth, storage & deployment", "Prompt + response design"],
  },
  {
    id: "frontend",
    no: "02",
    icon: "layout",
    title: "Production Frontends",
    body: "React and Next.js applications built to survive real traffic — typed components, sensible state, and a system that keeps a whole team consistent.",
    points: ["React · Next.js · TypeScript", "Reusable component systems", "Redux Toolkit state"],
  },
  {
    id: "performance",
    no: "03",
    icon: "zap",
    title: "Performance & SEO",
    body: "The work that shows up in the numbers. Code splitting, lazy loading and rendering strategy — 30%+ faster across 20+ production applications.",
    points: ["Code splitting & lazy loading", "SSR / SSG / ISR strategy", "Core Web Vitals & SEO"],
  },
  {
    id: "apis",
    no: "04",
    icon: "database",
    title: "APIs & Data",
    body: "The layer underneath. Express and Spring Boot services, PostgreSQL schemas, JWT authentication, and the pipeline that ships them to production.",
    points: ["Express · Node · Spring Boot", "PostgreSQL · MongoDB", "REST, GraphQL & JWT"],
  },
];

/* ---------------------------------------------------------------------------
 * 06 — PROJECTS
 * ------------------------------------------------------------------------ */
export const projectData = [
  {
    id: "ai-job-assistant",
    no: "01",
    title: "AI Job Application Assistant",
    kind: "Full-stack AI platform",
    year: "2025",
    role: "Solo — design, frontend, API, DB, deploy",
    status: "Live",
    featured: true,
    summary:
      "A job-hunting platform that reads your resume with Gemini AI, generates tailored application insights, and tracks every role you've applied to in one place.",
    highlights: [
      "Full-stack platform with secure JWT authentication, resume management and job tracking.",
      "Gemini AI integration that analyses resumes, generates personalised application insights and optimises content.",
      "Scalable REST APIs on Express.js + PostgreSQL (Neon DB), frontend on Vercel, backend on Render.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Neon DB",
      "Gemini AI",
      "JWT",
    ],
    links: {
      live: "https://ai-job-apply-phi.vercel.app",
      github: "",
    },
    accent: "#1a2ed6",
  },
  {
    id: "launchforge-ai",
    no: "02",
    title: "LaunchForge AI",
    kind: "AI SaaS product",
    year: "2025",
    role: "Solo — product, frontend, AI pipeline",
    status: "Live",
    featured: true,
    summary:
      "Describe a product idea in a sentence; LaunchForge turns it into a production-ready development blueprint — architecture, stack, and build plan you can export.",
    highlights: [
      "AI-powered SaaS that generates production-ready development blueprints from raw product ideas.",
      "AI-driven architecture generation with authentication, blueprint history and export capabilities.",
      "Responsive, reusable component system in Next.js + TypeScript, tuned for performance.",
    ],
    stack: ["Next.js", "TypeScript", "Gemini API", "Tailwind CSS"],
    links: {
      live: "",
      github: "https://github.com/rishabh14300/Launch-Forge",
    },
    accent: "#0b5f57",
  },
  {
    id: "digiwhiz-production",
    no: "03",
    title: "20+ Production Web Applications",
    kind: "Client work @ Digiwhiz",
    year: "2024 — Present",
    role: "Frontend Developer",
    status: "Ongoing",
    featured: false,
    summary:
      "Two and a half years of shipping and maintaining client-facing production applications — the work that isn't on GitHub but paid for the lessons.",
    highlights: [
      "30%+ performance improvement through code splitting, lazy loading and frontend optimisation.",
      "REST and GraphQL integration with SSR/SSG strategies — 25% faster page loads, SEO-optimised.",
      "A reusable component library in React, Next.js, TypeScript and SCSS used across every project.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "SCSS", "GraphQL", "Redux Toolkit"],
    links: { live: "", github: "" },
    accent: "#b4451f",
  },
];

/* ---------------------------------------------------------------------------
 * 07 — EXPERIENCE
 * ------------------------------------------------------------------------ */
export const experienceData = [
  {
    id: "digiwhiz",
    company: "Digiwhiz",
    title: "Frontend Developer",
    location: "Ahmedabad, India",
    from: "Feb 2024",
    to: "Present",
    current: true,
    summary:
      "Own frontend delivery across the agency's client portfolio — from component architecture to production performance.",
    points: [
      "Built and enhanced 20+ production web applications, improving performance by 30%+ through code splitting, lazy loading and frontend optimisation.",
      "Integrated REST/GraphQL APIs and implemented SSR/SSG strategies, improving page load speed by 25% while delivering SEO-optimised, responsive experiences.",
      "Designed reusable, scalable UI components in React.js, Next.js, TypeScript and SCSS — cutting development effort and keeping consistency across projects.",
    ],
    tags: ["React.js", "Next.js", "TypeScript", "SCSS", "GraphQL"],
  },
  {
    id: "transition",
    company: "Self-Directed Upskilling",
    title: "Career Transition to Frontend Engineering",
    location: "Remote",
    from: "Feb 2023",
    to: "Jan 2024",
    current: false,
    summary:
      "Left backend work to retrain deliberately — a full year of structured self-study and practice builds.",
    points: [
      "Transitioned from backend to frontend engineering through focused study of React.js, Next.js and TypeScript, plus modern component architecture and state management patterns.",
      "Built practice applications applying REST API integration, Redux Toolkit state management and responsive design — the foundation for production work at Digiwhiz.",
    ],
    tags: ["React.js", "Next.js", "TypeScript", "Redux Toolkit"],
  },
  {
    id: "247software",
    company: "24/7 Software",
    title: "Associate Software Engineer",
    location: "Pune, India",
    from: "Oct 2022",
    to: "Jan 2023",
    current: false,
    summary:
      "First engineering role — backend services and test automation inside an Agile product team.",
    points: [
      "Supported backend application development using Java and Spring Boot in API-driven systems.",
      "Developed and maintained automated JUnit test cases, improving application reliability and code quality.",
      "Worked within Agile methodologies, SDLC processes and team-based development practices.",
    ],
    tags: ["Java", "Spring Boot", "JUnit", "Agile"],
  },
];

/* ---------------------------------------------------------------------------
 * 08 — SKILLS (grouped exactly as they're used, not as a logo wall)
 * ------------------------------------------------------------------------ */
export const skillGroups = [
  {
    id: "languages",
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "SQL"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "SCSS",
      "Tailwind CSS",
      "Redux Toolkit",
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    id: "apis",
    label: "APIs & Integration",
    items: ["REST APIs", "GraphQL", "Gemini API", "JWT Authentication"],
  },
  {
    id: "tooling",
    label: "Deployment & Tools",
    items: [
      "Vercel",
      "Render",
      "Neon DB",
      "Git",
      "GitHub",
      "JIRA",
      "Jest",
      "React Testing Library",
    ],
  },
  {
    id: "optimisation",
    label: "Optimisation",
    items: ["SSR", "SSG", "ISR", "Lazy Loading", "Code Splitting", "SEO"],
  },
];

/* ---------------------------------------------------------------------------
 * 09 — EDUCATION & RECOGNITION
 * ------------------------------------------------------------------------ */
export const educationData = {
  degree: "B.Tech, Computer Science",
  institute: "Tula's Institute",
  location: "Dehradun, India",
  from: "2019",
  to: "2023",
  score: "CGPA 8.4",
  awards: ["2nd Rank — Codethon Coding Competition"],
};

/* ---------------------------------------------------------------------------
 * 10 — FOOTER
 * ------------------------------------------------------------------------ */
export const footerData = {
  wordmark: "Bhadani",
  sign: "Designed & built from scratch — React, Vite, and far too much CSS.",
  year: new Date().getFullYear(),
  colophon: [
    { key: "Typeset in", value: "Bricolage Grotesque, Instrument Serif, JetBrains Mono" },
    { key: "Built with", value: "React 19 · Vite" },
    { key: "Last updated", value: "2026" },
  ],
};

/* ---------------------------------------------------------------------------
 * 11 — SECTION META (index numbers + eyebrow labels)
 * ------------------------------------------------------------------------ */
export const sectionMeta = {
  about: { index: "01", title: "About", note: "Background & principles" },
  services: { index: "02", title: "What I Build", note: "Where I add the most value" },
  work: { index: "03", title: "Selected Work", note: "Two AI products, shipped solo" },
  experience: { index: "04", title: "Experience", note: "Where the hours went" },
  stack: { index: "05", title: "The Stack", note: "Tools I reach for" },
  contact: { index: "06", title: "Contact", note: "Say hello" },
};
