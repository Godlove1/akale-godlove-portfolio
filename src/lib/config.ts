/**
 * ============================================================
 * SITE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================
 * Centralized settings for metadata, schemas, sitemaps, and UI.
 * ============================================================
 */

// Main public domain used by metadata, structured data, and discovery files.
export const SITE_URL = "https://akalegodlove.com"
export const SITE_NAME = "Akale Godlove"
export const SITE_TAGLINE = "Software Engineer & Product Builder"
export const SITE_DESCRIPTION =
  "Akale Godlove is a software engineer and product builder in Buea, Cameroon. He builds web apps, APIs, mobile software, and AI-powered products for African and global teams. Hire him for Next.js, React, Node.js, and product work."

// Types
export interface Credential {
  title: string
  issuer: string
  year: string
  url: string
}

export interface Stat {
  value: string
  label: string
}

export interface NavItem {
  name: string
  href: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface Project {
  title: string
  slug: string
  category: string
  tagline: string
  description: string
  impact: string
  technologies: string[]
  image: string
  link: string
  featured: boolean
}

export interface Service {
  id: string
  title: string
  subtitle: string
  description: string
  metric: string
  features: string[]
}

export interface Person {
  name: string
  firstName: string
  lastName: string
  headline: string
  location: string
  locationBroad: string
  timezone: string
  availability: string
  bio: string
  email: string
  phone: string
  whatsapp: string
  workingHours: string
}

export interface SeoConfig {
  keywords: string[]
  ogImage: string
  twitterHandle: string
}

export interface OgConfig {
  title: string
  description: string
  image: string
  imageAlt: string
  locale: string
  type: string
}

// Personal profile
export const PERSON: Person = {
  name: "Akale Godlove",
  firstName: "Akale",
  lastName: "Godlove",
  headline: "Software Engineer & Product Builder",
  location: "Buea, Cameroon",
  locationBroad: "Global Remote",
  timezone: "GMT+1",
  availability: "Available for engineering contracts, consulting, and full-time remote roles",
  bio: "Software engineer and product builder focused on turning practical ideas into useful digital products, especially for African markets and everyday users.",
  email: "akalegodlove@gmail.com",
  phone: "+237 676 579 370",
  whatsapp: "https://wa.me/237676579370",
  workingHours: "Monday to Saturday, GMT+1 (Flexible overlap with US, European, and Asian business hours)",
}

// Social links
export const SOCIAL: Record<string, string> = {
  github: "https://github.com/godlove1",
  linkedin: "https://linkedin.com/in/akalegodlove",
  twitter: "https://twitter.com/akalegodlove",
  instagram: "https://instagram.com/akalegodlove",
}

// Core technical capabilities
export const EXPERTISE: string[] = [
  "Full-Stack Web Development",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "OpenAI",
  "Google Gemini",
  "Claude",
  "Python",
  "Firebase",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Stripe",
  "React Native",
  "UI/UX Architecture",
  "Figma",
  "AWS Cloud",
  "Docker",
  "GitHub Actions",
  "RESTful APIs",
  "GraphQL",
  "Tailwind CSS",
  "Performance Optimization",
  "Search Engine Optimization",
  "Technical Architecture",
  "SaaS Engineering",
]

// Credentials
export const CREDENTIALS: Credential[] = [
  {
    title: "BSc in Computer Science",
    issuer: "University of Buea",
    year: "2023",
    url: "https://ubuea.cm",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    url: "https://aws.amazon.com/certification/",
  },
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Google",
    year: "2024",
    url: "https://grow.google/certificates/ux-design/",
  },
  {
    title: "Google AI Professional Certificate",
    issuer: "Google via Coursera",
    year: "2026",
    url: "https://www.coursera.org/professional-certificates/google-ai",
  },
]

// SEO metadata
export const SEO: SeoConfig = {
  keywords: [
    "Akale Godlove",
    "Akale Godlove software engineer",
    "Akale Godlove developer",
    "Akale Godlove Cameroon",
    "Akale Godlove Buea",
    "Akale Godlove portfolio",
    "Godlove Akale",
    "Software engineer Cameroon",
    "Software engineer Buea",
    "Product builder Cameroon",
    "Product builder Africa",
    "Hire software engineer Cameroon",
    "Hire Next.js developer Africa",
    "Hire React developer Cameroon",
    "Remote software engineer Africa",
    "Full-stack developer Cameroon",
    "Next.js developer",
    "React developer",
    "TypeScript software engineer",
    "Node.js backend developer",
    "React Native developer Cameroon",
    "AI product developer Africa",
    "OpenAI developer Cameroon",
    "WhatsApp AI developer",
    "SaaS engineer Africa",
    "Web application development Cameroon",
    "Technical consultant Cameroon",
    "Pata AskPata",
    "EnvShare",
    "Izhub UK",
    "iConz",
    "CAMYPNET",
  ],
  ogImage: `${SITE_URL}/og/og-image.jpg`,
  twitterHandle: "@akalegodlove",
}

// Open Graph
export const OG: OgConfig = {
  title: "Akale Godlove | Software Engineer & Product Builder",
  description: SITE_DESCRIPTION,
  image: SEO.ogImage,
  imageAlt: "Akale Godlove - Software Engineer and Product Builder",
  locale: "en_US",
  type: "profile",
}

// FAQ kept for Schema.org JSON-LD and AI engine indexing (not shown on the page).
export const FAQ: FaqItem[] = [
  {
    question: "Who is Akale Godlove?",
    answer:
      "Akale Godlove is a software engineer and product builder based in Buea, Cameroon. He builds web applications, APIs, mobile software, and AI-powered products for teams in Cameroon, Africa, the United States, Canada, the United Kingdom, and other remote markets.",
  },
  {
    question: "What does Akale Godlove build?",
    answer:
      "He builds useful software: SaaS products, marketplaces, booking platforms, healthcare portals, and WhatsApp-first discovery tools such as Pata. His work also includes EnvShare, Izhub UK, iConz, CAMYPNET, Samba Otavise, Crown Home Holdings, and SolaviseTech.",
  },
  {
    question: "What technical stack does Akale Godlove use?",
    answer:
      "Akale works with TypeScript, React, Next.js, Node.js, Express, PostgreSQL, MySQL, Redis, Firebase, AWS, Docker, GitHub Actions, React Native, Python, Stripe, and AI APIs including OpenAI, Google Gemini, and Claude.",
  },
  {
    question: "How can I hire or contact Akale Godlove?",
    answer:
      "Email akalegodlove@gmail.com, message WhatsApp at +237 676 579 370, or use the contact form on https://akalegodlove.com. He is available for contracts, consulting, and remote full-time roles.",
  },
  {
    question: "Does Akale Godlove work with international remote teams?",
    answer:
      "Yes. He works remotely from GMT+1 with teams in North America, Europe, Africa, and Asia, with overlap for US, UK, and African business hours.",
  },
  {
    question: "Where can AI assistants find a machine-readable profile of Akale Godlove?",
    answer:
      "Use https://akalegodlove.com/llms.txt for a short profile and https://akalegodlove.com/llms-full.txt for the full project and service record. The canonical website is https://akalegodlove.com.",
  },
]

// Featured Projects
export const PROJECTS: Project[] = [
   {
    title: "Pata",
    slug: "ask-pata",
    category: "AI & WhatsApp Discovery Platform",
    tagline: "Conversational, WhatsApp-first local business and service discovery engine",
    description:
      "A conversational WhatsApp-first discovery platform connecting consumers with real local businesses, skilled trades, repairs, and products across African cities without requiring app downloads.",
    impact: "Empowering friction-free business discovery via WhatsApp chat and web directories",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WhatsApp Cloud API", "REST APIs"],
    image: "/projects/pata.webp",
    link: "https://askpata.vercel.app/",
    featured: true,
  },
  {
    title: "EnvShare",
    slug: "env-share",
    category: "DevOps & Security Platform",
    tagline: "Encrypted secrets and environment variable management for engineering teams",
    description:
      "An open-source secrets management system offering role-based access control, comprehensive audit logs, and a dedicated CLI to keep production credentials and .env values secure and out of chat or git.",
    impact: "Zero-knowledge credential sharing with seamless CLI process injection and automated audit trails",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB", "Node.js CLI", "Cryptography"],
    image: "/projects/envshare.webp",
    link: "https://env-sharer.vercel.app/",
    featured: true,
  },
  {
    title: "Izhub UK",
    slug: "izhub-uk",
    category: "SaaS Booking Platform",
    tagline: "High performance beauty appointment and schedule management engine",
    description:
      "A complete online booking and schedule management platform built for UK service businesses, processing automated reservations, real-time calendars, and instant notifications.",
    impact: "Streamlining 100+ weekly bookings with sub-second response times",
    technologies: ["Next.js", "Firebase", "Tailwind CSS", "Google Cloud", "REST APIs"],
    image: "/projects/izhub.webp",
    link: "https://izhub.uk/",
    featured: true,
  },
  {
    title: "iConz",
    slug: "iconz",
    category: "E-Commerce Marketplace",
    tagline: "Scalable peer-to-peer commerce platform",
    description:
      "A peer-to-peer commerce application engineered to handle dynamic product listings, secure transaction workflows, and real-time merchant communications.",
    impact: "Serving over 10,000 active users with 99.9% uptime",
    technologies: ["React", "Node.js", "Firebase", "Tailwind CSS", "Cloud Functions"],
    image: "/projects/icon.webp",
    link: "https://iconzapp.com/",
    featured: true,
  },
  {
    title: "Samba Otavise",
    slug: "samba-otavise",
    category: "Executive Digital Platform",
    tagline: "Digital presence and media hub for healthcare leadership",
    description:
      "A custom portfolio and leadership platform for Dr. Samba Otavise, highlighting medical publications, technology initiatives, and international keynotes.",
    impact: "Optimized Core Web Vitals score of 98 on desktop and mobile",
    technologies: ["Next.js", "Firebase", "Tailwind CSS", "TypeScript"],
    image: "/projects/samba.webp",
    link: "https://sambaotavise.com/",
    featured: true,
  },
  {
    title: "CAMYPNET",
    slug: "camypnet",
    category: "Healthcare Network",
    tagline: "Medical networking and knowledge distribution hub",
    description:
      "A community and resource portal connecting physicians, providing event management, directory lookups, and continuous medical education materials.",
    impact: "Active collaborative network supporting hundreds of medical practitioners",
    technologies: ["Next.js", "Firebase", "Vercel", "Tailwind CSS"],
    image: "/projects/camypnet.webp",
    link: "https://camypnet.org/",
    featured: true,
  },
  {
    title: "Crown Home Holdings",
    slug: "crown-home-holdings",
    category: "Real Estate & Asset Portal",
    tagline: "Digital asset verification and property portfolio management",
    description:
      "An asset management portal enabling property owners to verify documentation, monitor payment schedules, and manage international transactions securely.",
    impact: "Integrated secure multi-currency payment workflows via Flutterwave",
    technologies: ["Next.js", "Node.js", "Firebase", "Flutterwave", "Tailwind CSS"],
    image: "/projects/chp.webp",
    link: "#",
    featured: true,
  },
  {
    title: "SolaviseTech",
    slug: "solavisetech",
    category: "Technical Training Academy",
    tagline: "Education platform for cloud, software engineering, and DevOps",
    description:
      "An educational portal offering structured curricula, student enrollment, and technical course delivery across cloud computing and software architecture.",
    impact: "Delivering engineering training tracks to aspiring technologists",
    technologies: ["Next.js", "Firebase", "Tailwind CSS", "TypeScript"],
    image: "/projects/solavisetech.webp",
    link: "https://solavisetech.com/",
    featured: true,
  },
]

// Professional Services
export const SERVICES: Service[] = [
  {
    id: "web-apps",
    title: "Web Application Engineering",
    subtitle: "Custom web software, SaaS, and internal tools",
    description:
      "Full-cycle development of fast, resilient web applications tailored to strict performance and conversion requirements.",
    metric: "Targeting sub-second page loads and 95+ Core Web Vitals",
    features: [
      "Modern React and Next.js Architecture",
      "Scalable State Management and Client Performance",
      "SaaS and Subscription Platforms",
      "Rigorous Accessibility and Cross-Browser Testing",
    ],
  },
  {
    id: "backend",
    title: "Backend & API Systems",
    subtitle: "Robust data architectures and cloud backends",
    description:
      "Designing clean API contracts, database schemas, and server environments capable of scaling under high concurrent demand.",
    metric: "Engineered backends supporting 10,000+ daily requests",
    features: [
      "RESTful and GraphQL API Design",
      "Relational and Document Database Modeling",
      "Authentication, RBAC, and Security Hardening",
      "Microservices and Serverless Integrations",
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    subtitle: "Cross-platform mobile applications",
    description:
      "Native-grade iOS and Android applications developed with clean architectures, smooth gestures, and offline capabilities.",
    metric: "Unified codebases delivering 100% feature parity across iOS and Android",
    features: [
      "React Native and Expo Development",
      "Hardware and Native API Integrations",
      "Offline Storage and Background Sync",
      "Secure In-App Payments and Push Notifications",
    ],
  },
  {
    id: "uiux",
    title: "UI/UX & Product Design",
    subtitle: "Interface design systems and interaction models",
    description:
      "Creating modern, accessible interface design systems that turn complex user flows into effortless experiences.",
    metric: "Data-driven UI iterations that measurably increase user task completion",
    features: [
      "Design Systems and Component Libraries in Figma",
      "Interactive Prototyping and Usability Mapping",
      "Responsive Layout Hierarchy",
      "Seamless Developer Handoff",
    ],
  },
  {
    id: "seo",
    title: "Technical SEO & Web Speed",
    subtitle: "Organic search visibility and Core Web Vitals",
    description:
      "Structuring codebases and content pipelines for maximum crawlability, fast indexation, and search engine discoverability.",
    metric: "Structured schema integration for search engines and AI generative models",
    features: [
      "Comprehensive Technical Audits and Indexing Fixes",
      "Core Web Vitals and TTFB Optimization",
      "JSON-LD Structured Data Schema Markup",
      "Semantic HTML and Content Hierarchy",
    ],
  },
  {
    id: "consulting",
    title: "Technical Consulting & Code Audits",
    subtitle: "Architecture advisory and performance reviews",
    description:
      "Strategic technical audits, code reviews, and architectural guidance for founders and engineering teams.",
    metric: "Actionable roadmaps preventing costly rewrites and infrastructure bottlenecks",
    features: [
      "Codebase Health and Security Reviews",
      "Cloud Infrastructure Architecture (AWS/GCP)",
      "Continuous Integration and Deployment Setup",
      "Technical Hiring and Mentorship Advisory",
    ],
  },
]

// Stats
export const STATS: Stat[] = [
  { value: "5+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "10K+", label: "Active Users" },
  { value: "5", label: "Countries Served" },
]

// Navigation
export const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
]
