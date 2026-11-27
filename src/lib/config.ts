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
  /** Pitch-style case study. Product story only: no implementation details. */
  caseStudy?: CaseStudy
}

export interface CaseStudy {
  status: string
  headline: string
  audience: string
  problem: string
  insight: string
  solution: string
  highlights: { title: string; body: string }[]
  outcomes: { value: string; label: string }[]
  role: string
  closing: string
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
    title: "Quorra",
    slug: "quorra",
    category: "Fintech · Investing",
    tagline: "Own a piece of the world's best companies, starting from 1,000 francs",
    description:
      "Quorra lets anyone in Cameroon invest in leading U.S. companies and stocks on Africa's top exchanges from their phone, funded with MTN MoMo or Orange Money and tracked entirely in francs.",
    impact: "Live in Cameroon: fractional shares from 1,000 XAF, funded with Mobile Money",
    technologies: ["Next.js", "TypeScript", "Mobile Money", "Fintech"],
    image: "/projects/quorra.webp",
    link: "https://investquorra.com",
    featured: true,
    caseStudy: {
      status: "Live",
      headline: "Own a piece of the world's best companies, starting from 1,000 francs.",
      audience:
        "Everyday earners, students and young professionals in Cameroon who want their savings to grow beyond a bank account.",
      problem:
        "For most Cameroonians, owning shares in Apple or in a leading African company has meant foreign bank accounts, dollar cards and minimum balances far out of reach. Savings sit idle or lose value, and global markets feel like a club with a closed door.",
      insight:
        "People already move money every day with Mobile Money. If investing felt as familiar as topping up airtime, and started at the price of a meal, that door would open.",
      solution:
        "Quorra puts global and African stock markets inside the phone people already use. Investors top up with MTN MoMo or Orange Money, buy a slice of the companies they believe in, and follow everything in francs, with every fee shown upfront before they pay.",
      highlights: [
        {
          title: "Start small",
          body: "Fractional shares from 1,000 XAF. The entry ticket is the price of lunch, not a month's salary.",
        },
        {
          title: "Pay the way you already pay",
          body: "Top up and cash out with Mobile Money. No foreign card or bank account required.",
        },
        {
          title: "Two worlds, one portfolio",
          body: "Global giants and companies from Africa's leading exchanges side by side, all shown in francs.",
        },
        {
          title: "Built for trust",
          body: "Identity checks, extra sign-in protection and clear fees before every payment.",
        },
        {
          title: "Practise first",
          body: "A demo mode with practice money so first-time investors can build confidence before using real funds.",
        },
      ],
      outcomes: [
        { value: "1,000 XAF", label: "Minimum investment" },
        { value: "10", label: "Stock markets in one app" },
        { value: "2", label: "Mobile Money networks" },
        { value: "Live", label: "Investing from Cameroon" },
      ],
      role: "Product strategy, design and full-stack engineering, from the first idea to a live launch.",
      closing:
        "Quorra turns a phone and a Mobile Money wallet into a front door to the world's markets.",
    },
  },
  {
    title: "Labora",
    slug: "labora",
    category: "EdTech · Science Education",
    tagline: "A digital science laboratory for every secondary school student",
    description:
      "Labora brings GCE physics and chemistry practicals to any phone, with real measurements, examiner-style marking and a full picture of progress for teachers and principals.",
    impact: "Ninety GCE practicals across physics and chemistry, on any phone",
    technologies: ["Next.js", "TypeScript", "Progressive Web App", "EdTech"],
    image: "/projects/labora.webp",
    link: "#",
    featured: true,
    caseStudy: {
      status: "Ready for schools",
      headline: "Every student deserves a laboratory.",
      audience:
        "Secondary schools in Cameroon preparing students for GCE O Level and A Level physics and chemistry, and the teachers and principals who run them.",
      problem:
        "Thousands of GCE students sit their practical exams having barely touched real apparatus. Many schools lack equipment, consumables or lab time, so students memorise procedures instead of doing them, and walk into the exam hall unprepared.",
      insight:
        "Nearly every student can reach a phone. If the lab lived there, with real readings and real marking, practice would no longer depend on what a school can afford.",
      solution:
        "Labora is a digital laboratory built around the GCE syllabus. Students run realistic practicals, take their own readings and get feedback the way an examiner would give it. Teachers set assessments and see exactly where each student struggles, and principals get a clear view of the whole school.",
      highlights: [
        {
          title: "Ninety practicals",
          body: "From measuring instruments to optics, circuits, densities and gas tests, mapped to the GCE syllabus.",
        },
        {
          title: "Measure, don't memorise",
          body: "Every attempt has its own values, so students have to measure and reason. Copying a friend's answer doesn't work.",
        },
        {
          title: "Marked like the exam",
          body: "Feedback follows the kind of marking scheme examiners use, so practice builds real exam confidence.",
        },
        {
          title: "Built for the whole school",
          body: "Dedicated spaces for students, teachers, principals and administrators in one platform.",
        },
        {
          title: "Works where students are",
          body: "Runs on any phone and keeps working when the connection drops.",
        },
      ],
      outcomes: [
        { value: "90", label: "GCE practicals" },
        { value: "2", label: "Sciences: physics and chemistry" },
        { value: "O & A", label: "Level coverage" },
        { value: "Any", label: "Phone, any school" },
      ],
      role: "Product vision, curriculum mapping, design and full-stack engineering.",
      closing: "Labora gives every student a lab bench, whatever their school can afford.",
    },
  },
  {
    title: "BioLink",
    slug: "biolink",
    category: "AgriTech · AI",
    tagline: "A plant doctor in every farmer's pocket",
    description:
      "Farmers snap a photo of a sick plant and BioLink tells them what is wrong, how to fix it cheaply and where to buy what they need, in English, French or Pidgin.",
    impact: "Photo-to-plan crop care in three languages, built for budget phones and weak network",
    technologies: ["React Native", "Next.js", "AI", "AgriTech"],
    image: "/projects/biolink.webp",
    link: "#",
    featured: true,
    caseStudy: {
      status: "In development",
      headline: "Snap a photo. Get a plan. Save the harvest.",
      audience:
        "Smallholder farmers across Cameroon, and the local shops that sell them seeds, tools and treatments.",
      problem:
        "When a cocoa pod blackens or cassava leaves curl, most smallholder farmers have no agronomist to call. They guess, buy the wrong chemical, or lose the season. The advice that does exist is often in the wrong language, too expensive, or needs a strong connection.",
      insight:
        "Farmers already carry a camera. Pair it with clear advice in their own language, and a sick plant becomes a five-minute fix instead of a lost harvest.",
      solution:
        "A farmer takes a photo of a sick plant. BioLink says what is wrong, how sure it is and what to do today, starting with cheap natural remedies, then where to buy the right product nearby. It speaks English, French and Pidgin, reads every answer aloud, and works on budget Android phones with weak network.",
      highlights: [
        {
          title: "Snap, diagnose, act",
          body: "One photo turns into a clear diagnosis and a simple step-by-step plan.",
        },
        {
          title: "Speaks like the farmer",
          body: "English, French and Pidgin, with every answer read aloud.",
        },
        {
          title: "Cheapest fix first",
          body: "Natural remedies before chemicals, plus nearby sellers for anything the farm needs.",
        },
        {
          title: "A full farm companion",
          body: "Weather-based farm advice, disease alerts nearby, field measuring by walking the boundary, and a notebook for work, harvests and sales.",
        },
        {
          title: "Made for real conditions",
          body: "Runs on low-cost Android phones and poor connections.",
        },
      ],
      outcomes: [
        { value: "1 photo", label: "To a treatment plan" },
        { value: "3", label: "Languages, read aloud" },
        { value: "7-day", label: "Weather-based farm advice" },
        { value: "Budget", label: "Android phones supported" },
      ],
      role: "Product design, mobile and web engineering, and the AI-assisted diagnosis experience.",
      closing: "BioLink puts expert crop care in every farmer's pocket, in the language they speak.",
    },
  },
  {
    title: "Pata",
    slug: "ask-pata",
    category: "AI · Local Discovery",
    tagline: "Find anyone you need in your city, just by sending a WhatsApp message",
    description:
      "A helper on WhatsApp that connects people with real local businesses, skilled trades, repairs and products across African cities, with no app to download.",
    impact: "Local discovery on the app people already use every day",
    technologies: ["Next.js", "TypeScript", "AI", "WhatsApp"],
    image: "/projects/pata.webp",
    link: "https://askpata.vercel.app/",
    featured: true,
    caseStudy: {
      status: "Live",
      headline: "Find anyone you need in your city, just by sending a WhatsApp message.",
      audience:
        "People in African cities looking for trusted local services, and the small businesses and tradespeople who want to be found.",
      problem:
        "Finding a reliable plumber, phone repairer or tailor still runs on word of mouth. Directories are outdated, new apps go unused, and good small businesses stay invisible beyond their own street.",
      insight:
        "Everyone is already on WhatsApp. Search should meet people there, in their own words, with nothing new to install.",
      solution:
        "Pata is a helper on WhatsApp. People describe what they need the way they would ask a friend, and Pata replies with real businesses, trades and products nearby. Businesses reach customers who are ready to buy, and a web directory extends their reach further.",
      highlights: [
        {
          title: "No app to download",
          body: "Works inside WhatsApp, the app people already open dozens of times a day.",
        },
        {
          title: "Ask like you talk",
          body: "Plain-language requests, not search filters and categories.",
        },
        {
          title: "Real local businesses",
          body: "Answers point to actual shops, artisans and service providers nearby.",
        },
        {
          title: "Visibility for small businesses",
          body: "Small businesses get discovered by customers who are ready to buy, without a marketing budget.",
        },
      ],
      outcomes: [
        { value: "0", label: "Apps to install" },
        { value: "24/7", label: "Answers on WhatsApp" },
        { value: "Web + Chat", label: "Two ways to discover" },
      ],
      role: "Product concept, conversation design and full-stack engineering.",
      closing: "Pata makes finding the right local help as easy as texting a friend.",
    },
  },
  {
    title: "EnvShare",
    slug: "env-share",
    category: "Developer Tools · Security",
    tagline: "One safe home for the secrets your team shares",
    description:
      "A free, open-source workspace that keeps passwords, API keys and configuration out of chat and git, with role-based access and a full audit trail.",
    impact: "Team secrets encrypted, access-controlled and fully audited",
    technologies: ["Next.js", "TypeScript", "Security", "Open Source"],
    image: "/projects/envshare.webp",
    link: "https://env-sharer.vercel.app/",
    featured: true,
    caseStudy: {
      status: "Open source",
      headline: "One safe home for the secrets your team shares.",
      audience:
        "Startups and engineering teams that share credentials across developers, projects and environments.",
      problem:
        "Teams pass passwords, API keys and config files around in chat, email and spreadsheets. One leaked message or one key committed by mistake can expose an entire product, and nobody can say who saw what.",
      insight: "Developers only use the secure path when it is also the easy one.",
      solution:
        "EnvShare gives every team one encrypted home for shared secrets, organised by project and environment. Each teammate sees exactly what their role allows, every view and change is recorded, and existing config files move in within seconds.",
      highlights: [
        {
          title: "Out of chat, out of git",
          body: "Secrets live in one encrypted place instead of scattered across messages and repositories.",
        },
        {
          title: "The right access for each person",
          body: "Named roles decide who can view, edit or manage each project.",
        },
        {
          title: "A full audit trail",
          body: "Know who viewed or changed a secret, and when.",
        },
        {
          title: "Fits how teams already work",
          body: "Import and export whole config files, and reach secrets from the dashboard or the command line.",
        },
        {
          title: "Free and open source",
          body: "Anyone can use it, inspect it and trust it.",
        },
      ],
      outcomes: [
        { value: "100%", label: "Encrypted at rest" },
        { value: "Full", label: "Audit trail" },
        { value: "Free", label: "And open source" },
      ],
      role: "Product design, security model and full-stack engineering.",
      closing: "EnvShare makes the secure way to share secrets the easiest way too.",
    },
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
