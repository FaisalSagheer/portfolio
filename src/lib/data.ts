export const profile = {
  name: "Faisal Sagheer Qureshi",
  title: "Front End Developer",
  location: "Karachi, Pakistan",
  email: "faisalsagheerqureshi@gmail.com",
  linkedin: "https://linkedin.com/in/faisal-sagheer",
  github: "https://github.com/FaisalSagheer",
  summary:
    "I build production interfaces in Next.js, React and TypeScript, from client websites to a full SaaS platform. At Virtuosoft I built a drag-and-drop page builder that lets non-developers edit every page of a live company site.",
};

export const stats = [
  { k: "2+", v: "years shipping production UIs" },
  { k: "5", v: "full products built end to end" },
  { k: "3", v: "regional domains, one codebase" },
];

export const experience = [
  {
    role: "Front End Developer",
    org: "Virtuosoft",
    when: "Jan 2026 – Present",
    points: [
      "Developed and deployed the company website in Next.js, TypeScript, shadcn and Tailwind CSS, with light and dark themes and animations in GSAP, Framer Motion and Three.js.",
      "Built a drag-and-drop page builder (Puck) so non-developers can edit every page, with drafts, publishing and version history.",
      "Developed the backend in Prisma, MySQL and Auth.js, with permission checks, R2 uploads and HTML sanitising.",
      "Directed an intern on bug-finding tasks.",
    ],
  },
  {
    role: "Front End Developer",
    org: "interac8",
    when: "May 2025 – Nov 2025",
    points: [
      "Developed responsive author websites for ghostwriting clients in Next.js, shadcn and Tailwind CSS, on mobile and desktop.",
      "Worked directly with clients to build and update their sites.",
      "Added animations and transitions with Framer Motion.",
    ],
  },
  {
    role: "Front End Developer Intern",
    org: "Dawn News",
    when: "Sep 2024 – Oct 2024",
    points: [
      "Built a student job-posting site on Firebase with a real-time database, role-based access and login.",
      "Developed the interface of a live app in Tailwind CSS and maintained it in production, including performance work.",
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  href?: string;
  stack: string[];
  points: string[];
};

export const projects: Project[] = [
  {
    name: "Virtuosoft Company Website + Page Builder CMS",
    tag: "Company site",
    href: "https://virtuosoft.co",
    stack: ["Next.js 16", "TypeScript", "Tailwind v4", "Prisma", "MySQL", "Auth.js", "Puck", "Cloudflare R2", "GSAP", "Three.js"],
    points: [
      "Per-device spacing, colour and type controls on every drag-and-drop block.",
      "Admin-entered Tailwind classes compile on the server at publish time, so custom styles go live without a rebuild.",
      "Site settings and a custom font library: admins change logos, brand colours and fonts without code.",
      "Three regional domains (.co, .uk, Saudi Arabia) served from one codebase, media on Cloudflare R2.",
    ],
  },
  {
    name: "Tenure — Multi-Tenant Property Management SaaS",
    tag: "SaaS",
    href: "https://propertymanagement-omega.vercel.app",
    stack: ["Next.js", "TypeScript", "MongoDB", "Auth.js", "Stripe Connect", "Cloudflare R2", "Tailwind"],
    points: [
      "Properties, units, leases, rent collection, maintenance and financial reporting, with dashboards for admins, managers and tenants.",
      "Stripe subscriptions for paid property packages, plus Stripe Connect so tenants pay rent to managers, with automated invoicing.",
      "Documents on R2, SendGrid email notifications and real-time manager–tenant messaging.",
    ],
  },
  {
    name: "Business Management — HR & Project Management",
    tag: "Internal app",
    href: "https://businessmanagement-theta.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind v4", "Prisma", "MySQL", "Auth.js", "R2", "GSAP", "Three.js"],
    points: [
      "Built solo to improve the company's existing app: employees, org chart, attendance, leave, recruitment, reviews, training, payroll and assets.",
      "Added project management: projects, tasks and subtasks, timesheets and team members.",
      "Phone biometric attendance with location checks that detect faked locations.",
    ],
  },
  {
    name: "SEO Engine",
    tag: "Freelance",
    stack: ["Next.js", "MySQL", "shadcn/ui", "Search Console API", "Analytics API", "Merchant Center API", "Gemini"],
    points: [
      "One workspace combining Google Search Console, Analytics and Merchant Center, with per-client projects and role-based permissions.",
      "A Gemini assistant on every project page reads the page and project numbers and suggests changes.",
    ],
  },
  {
    name: "Little Garden Gate Nursery",
    tag: "Freelance",
    href: "https://littlegardengatenursery.com",
    stack: ["Next.js 14", "TypeScript", "Tailwind", "shadcn/ui", "EmailJS"],
    points: [
      "Designed and built the site end to end: page structure, copy, and a session and fee section with a Book a Tour button.",
      "Contact forms with EmailJS and downloadable policy PDFs.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Front end", items: ["TypeScript", "JavaScript (ES6+)", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "Framer Motion", "GSAP", "Three.js", "Puck", "Redux Toolkit", "Zod", "HTML5 / CSS3"] },
  { group: "Backend & data", items: ["Prisma", "MySQL", "MongoDB", "PostgreSQL", "Firebase", "Auth.js", "REST APIs", "Stripe", "Cloudflare R2"] },
  { group: "Testing & CI/CD", items: ["Playwright", "GitHub Actions", "Git", "Docker"] },
  { group: "Security", items: ["Auth.js + JWT sessions", "Role-based access control", "Per-action permission checks", "HTML sanitising"] },
  { group: "Tools & deployment", items: ["Vercel", "Cloudflare", "Hostinger", "GoDaddy", "Claude Code"] },
];

export const education = [
  { what: "Diploma in Software Engineering", where: "Jinnah Polytechnic Institute", when: "July 2023" },
  { what: "Pre-Engineering", where: "Federal Government Cantt College", when: "May 2020" },
];

export const years = [
  { year: "2026", what: "Front End Developer", where: "Virtuosoft", note: "Company site, drag-and-drop page builder, Prisma + MySQL backend", tags: ["Next.js", "Puck", "Auth.js"], now: true },
  { year: "2025", what: "Front End Developer", where: "interac8", note: "Responsive author websites for ghostwriting clients", tags: ["Next.js", "shadcn", "Framer Motion"] },
  { year: "2024", what: "Front End Developer Intern", where: "Dawn News", note: "Student job-posting site on Firebase; production UI maintenance", tags: ["Firebase", "Tailwind"] },
  { year: "2023", what: "Diploma, Software Engineering", where: "Jinnah Polytechnic Institute", note: "Where it started", tags: ["Foundations"] },
];

export const workTabs = ["All", "Company", "SaaS", "Internal", "Freelance"] as const;

export const faqs = [
  { q: "What do you work with?", a: "Next.js, React and TypeScript on the front end, with Tailwind, shadcn/ui, GSAP and Framer Motion for interface and motion. On the back end I use Prisma with MySQL or PostgreSQL, MongoDB, Firebase and Auth.js." },
  { q: "Can non-developers edit what you build?", a: "Yes. For Virtuosoft I built a drag-and-drop page builder on Puck with drafts, publishing and version history, so the team edits every page without touching code." },
  { q: "Have you built payments or multi-tenant products?", a: "Yes. Tenure uses Stripe subscriptions and Stripe Connect for rent payments, with one admin per organization and role-based access." },
  { q: "How do we get started?", a: "Send a short note with what you want to build and your timeline. I'll reply with questions and a first plan." },
];

export const services = [
  { n: "01", t: "Product front ends", d: "Dashboards, SaaS interfaces and admin tools in Next.js and TypeScript." },
  { n: "02", t: "Page builders & CMS", d: "Editable sites where the team publishes without developers." },
  { n: "03", t: "Marketing sites", d: "Fast, responsive sites with considered motion." },
  { n: "04", t: "Back-end & auth", d: "Prisma, Auth.js, roles, uploads and payments." },
];
