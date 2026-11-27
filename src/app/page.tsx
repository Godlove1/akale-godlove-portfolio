import type { ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Brain,
  Calendar,
  ChevronDown,
  ChevronRight,
  Code,
  CreditCard,
  ExternalLink,
  Github,
  Globe,
  Instagram,
  Layout,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  PenTool,
  Phone,
  Send,
  Server,
  Smartphone,
  Sparkles,
  Twitter,
  Users,
} from "lucide-react"
import AmazonwebservicesOriginalWordmark from "devicons-react/lib/icons/AmazonwebservicesOriginalWordmark"
import AndroidstudioOriginal from "devicons-react/lib/icons/AndroidstudioOriginal"
import AppwriteOriginal from "devicons-react/lib/icons/AppwriteOriginal"
import Css3Original from "devicons-react/lib/icons/Css3Original"
import DockerOriginal from "devicons-react/lib/icons/DockerOriginal"
import ExpressOriginal from "devicons-react/lib/icons/ExpressOriginal"
import FigmaOriginal from "devicons-react/lib/icons/FigmaOriginal"
import FirebaseOriginal from "devicons-react/lib/icons/FirebaseOriginal"
import FirebaseOriginalWordmark from "devicons-react/lib/icons/FirebaseOriginalWordmark"
import GitOriginal from "devicons-react/lib/icons/GitOriginal"
import GithubactionsOriginal from "devicons-react/lib/icons/GithubactionsOriginal"
import GoogleOriginal from "devicons-react/lib/icons/GoogleOriginal"
import Html5Original from "devicons-react/lib/icons/Html5Original"
import MysqlOriginal from "devicons-react/lib/icons/MysqlOriginal"
import NetlifyOriginal from "devicons-react/lib/icons/NetlifyOriginal"
import NextjsOriginal from "devicons-react/lib/icons/NextjsOriginal"
import NodejsOriginal from "devicons-react/lib/icons/NodejsOriginal"
import PhpOriginal from "devicons-react/lib/icons/PhpOriginal"
import PostgresqlOriginal from "devicons-react/lib/icons/PostgresqlOriginal"
import PythonOriginal from "devicons-react/lib/icons/PythonOriginal"
import ReactnavigationOriginal from "devicons-react/lib/icons/ReactnavigationOriginal"
import RedisOriginal from "devicons-react/lib/icons/RedisOriginal"
import ReactOriginal from "devicons-react/lib/icons/ReactOriginal"
import SassOriginal from "devicons-react/lib/icons/SassOriginal"
import TailwindcssOriginal from "devicons-react/lib/icons/TailwindcssOriginal"
import TypescriptOriginal from "devicons-react/lib/icons/TypescriptOriginal"
import VercelOriginal from "devicons-react/lib/icons/VercelOriginal"
import ViteOriginal from "devicons-react/lib/icons/ViteOriginal"
import { SiteNavigation } from "@/components/site-navigation"
import { cn } from "@/lib/utils"
import {
  PERSON,
  PROJECTS,
  SERVICES,
  SOCIAL,
  STATS,
  type Service,
} from "@/lib/config"

interface SkillCategory {
  category: string
  technologies: { name: string; icon: ReactNode }[]
}

const SERVICE_ICONS: Record<string, ReactNode> = {
  "web-apps": <Layout className="h-6 w-6" aria-hidden="true" />,
  backend: <Server className="h-6 w-6" aria-hidden="true" />,
  mobile: <Smartphone className="h-6 w-6" aria-hidden="true" />,
  uiux: <PenTool className="h-6 w-6" aria-hidden="true" />,
  seo: <Globe className="h-6 w-6" aria-hidden="true" />,
  consulting: <Code className="h-6 w-6" aria-hidden="true" />,
}

const skills: SkillCategory[] = [
  {
    category: "AI",
    technologies: [
      { name: "OpenAI", icon: <Sparkles className="h-4 w-4" aria-hidden="true" /> },
      { name: "Gemini", icon: <GoogleOriginal size="1rem" /> },
      { name: "Claude", icon: <Brain className="h-4 w-4" aria-hidden="true" /> },
      { name: "Python", icon: <PythonOriginal size="1rem" /> },
    ],
  },
  {
    category: "Frontend Architecture",
    technologies: [
      { name: "React", icon: <ReactOriginal size="1rem" /> },
      { name: "Next.js", icon: <NextjsOriginal size="1rem" /> },
      { name: "TypeScript", icon: <TypescriptOriginal size="1rem" /> },
      { name: "Tailwind CSS", icon: <TailwindcssOriginal size="1rem" /> },
      { name: "HTML5", icon: <Html5Original size="1rem" /> },
      { name: "CSS3", icon: <Css3Original size="1rem" /> },
      { name: "Sass", icon: <SassOriginal size="1rem" /> },
      { name: "Figma", icon: <FigmaOriginal size="1rem" /> },
      { name: "Vite", icon: <ViteOriginal size="1rem" /> },
    ],
  },
  {
    category: "Backend & Databases",
    technologies: [
      { name: "Node.js", icon: <NodejsOriginal size="1rem" /> },
      { name: "Express", icon: <ExpressOriginal size="1rem" /> },
      { name: "Firebase", icon: <FirebaseOriginalWordmark size="1rem" /> },
      { name: "Appwrite", icon: <AppwriteOriginal size="1rem" /> },
      { name: "PostgreSQL", icon: <PostgresqlOriginal size="1rem" /> },
      { name: "MySQL", icon: <MysqlOriginal size="1rem" /> },
      { name: "Redis", icon: <RedisOriginal size="1rem" /> },
      { name: "Stripe", icon: <CreditCard className="h-4 w-4" aria-hidden="true" /> },
      { name: "PHP", icon: <PhpOriginal size="1rem" /> },
    ],
  },
  {
    category: "Cloud & DevOps",
    technologies: [
      { name: "AWS", icon: <AmazonwebservicesOriginalWordmark size="1rem" /> },
      { name: "Docker", icon: <DockerOriginal size="1rem" /> },
      { name: "Git", icon: <GitOriginal size="1rem" /> },
      { name: "GitHub Actions", icon: <GithubactionsOriginal size="1rem" /> },
      { name: "Vercel", icon: <VercelOriginal size="1rem" /> },
      { name: "Netlify", icon: <NetlifyOriginal size="1rem" /> },
    ],
  },
  {
    category: "Mobile Platforms",
    technologies: [
      { name: "React Native", icon: <ReactnavigationOriginal size="1rem" /> },
      { name: "NativeWind", icon: <TailwindcssOriginal size="1rem" /> },
      { name: "Firebase", icon: <FirebaseOriginal size="1rem" /> },
      { name: "Expo", icon: <AndroidstudioOriginal size="1rem" /> },
    ],
  },
]

const contactMethods = [
  {
    icon: <Mail className="h-6 w-6" aria-hidden="true" />,
    title: "Email",
    description: "Direct email for business inquiries",
    value: PERSON.email,
    action: "Send an Email",
    link: `mailto:${PERSON.email}`,
  },
  {
    icon: <MessageSquare className="h-6 w-6" aria-hidden="true" />,
    title: "WhatsApp",
    description: "Fast messaging and quick inquiries",
    value: "+237 676 579 370",
    action: "Chat on WhatsApp",
    link: PERSON.whatsapp,
  },
  {
    icon: <Phone className="h-6 w-6" aria-hidden="true" />,
    title: "Phone Call",
    description: "Direct line for scheduled discussions",
    value: PERSON.phone,
    action: "Call Direct",
    link: `tel:${PERSON.phone.replace(/\s/g, "")}`,
  },
  {
    icon: <Calendar className="h-6 w-6" aria-hidden="true" />,
    title: "Discovery Session",
    description: "Book an intro discussion",
    value: "Flexible across time zones",
    action: "Schedule Discussion",
    link: PERSON.whatsapp,
  },
]

const socialLinks = [
  { icon: Github, href: SOCIAL.github, label: "GitHub" },
  { icon: Twitter, href: SOCIAL.twitter, label: "Twitter" },
  { icon: Instagram, href: SOCIAL.instagram, label: "Instagram" },
  { icon: Linkedin, href: SOCIAL.linkedin, label: "LinkedIn" },
]

const CASE_STUDY_PROJECTS = PROJECTS.filter((project) => project.caseStudy)
const CLIENT_PROJECTS = PROJECTS.filter((project) => !project.caseStudy)

const CURRENT_YEAR = 2026

export default function Home() {
  return (
    <div className="mesh-bg min-h-screen overflow-x-hidden text-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteNavigation />

      <main id="main-content" className="relative z-10 min-h-screen md:ml-72">
        <section
          id="home"
          className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pt-24 pb-20 sm:px-8 md:px-16 md:py-20"
          aria-labelledby="hero-heading"
        >
          <div className="reveal relative z-10 max-w-4xl">
            <p className="mb-2 text-lg font-medium text-zinc-400">Hello, the name is</p>
            <h1
              id="hero-heading"
              className="mb-4 text-5xl font-bold tracking-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl"
              style={{ lineHeight: 1.05 }}
            >
              <span className="text-white">Akale </span>
              <span className="highlight">Godlove</span>
            </h1>

            <p className="font-accent mb-5 text-2xl font-semibold text-[#60A5FA] md:text-3xl">
              Software Engineer · Product Builder · Full-Stack Developer
            </p>

            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-zinc-300 text-pretty">
              I build useful software, experiment with ideas, and learn by shipping. My work turns
              real problems into clear, reliable digital products.
            </p>

            <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="nb-card-sm p-4 text-center">
                  <div className="font-accent text-3xl font-bold text-white">{stat.value}</div>
                  <div className="mt-1 text-xs text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contact"
                className="nb-btn inline-flex w-full items-center justify-center gap-3 bg-[#2563EB] px-8 py-4 font-semibold text-white hover:bg-[#3B82F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:w-auto"
              >
                Start a Project
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="#portfolio"
                className="nb-btn-outline nb-btn inline-flex w-full items-center justify-center gap-3 bg-[#111827] px-8 py-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:w-auto"
              >
                View Case Studies
                <ChevronRight className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-12 flex w-full justify-center">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-zinc-400">Explore</span>
              <ChevronDown className="explore-chevron h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section
          id="about"
          className="flex min-h-screen flex-col justify-center px-5 py-24 sm:px-8 md:px-16"
          aria-labelledby="about-heading"
        >
          <h2
            id="about-heading"
            className="reveal mb-4 text-4xl font-bold text-balance md:text-5xl"
          >
            Building useful software
            <br />
            <span className="highlight">for people and growing teams.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-md">
              <div className="nb-card nb-card-lg relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/akale-godlove.webp"
                  alt="Akale Godlove, software engineer and product builder"
                  fill
                  sizes="(min-width: 1024px) 28rem, (min-width: 640px) 24rem, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="nb-card absolute -right-3 -bottom-3 flex items-center gap-2 p-3 sm:-right-4 sm:-bottom-4">
                <Users className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Production Scale</p>
                  <p className="text-xs text-zinc-400">10,000+ Active Users</p>
                </div>
              </div>
            </div>

            <div className="reveal">
              <div className="mb-10 space-y-5 leading-relaxed text-zinc-300">
                <p>
                  I am a Full Stack Software Engineer focused on building interactive, scalable web
                  applications, API platforms, and user centered digital products.
                </p>
                <p>
                  Over the past five years, I have architected systems for clients spanning the United
                  States, Canada, the United Kingdom, Cameroon, and international enterprises. My
                  engineering approach balances fast delivery with maintainable architecture, sub
                  second load speeds, and strict code quality.
                </p>
                <p>
                  Whether working as a lead frontend architect, a full stack builder, or a technical
                  consultant, I focus on solving business challenges through clean engineering.
                </p>
              </div>

              <div className="mb-10">
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Education and Certifications
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                    <div>
                      <span className="block font-medium text-white">BSc in Computer Science</span>
                      <span className="text-sm text-zinc-400">University of Buea, 2023</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                    <div>
                      <span className="block font-medium text-white">
                        AWS Cloud Practitioner Certification
                      </span>
                      <span className="text-sm text-zinc-400">Amazon Web Services, 2024</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                    <div>
                      <span className="block font-medium text-white">
                        Google UX Design Professional Certificate
                      </span>
                      <span className="text-sm text-zinc-400">Google, 2024</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                    <div>
                      <span className="block font-medium text-white">
                        Google AI Professional Certificate
                      </span>
                      <span className="text-sm text-zinc-400">Google via Coursera, 2026</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="reveal mt-20 border-t border-white/10 pt-10">
            <h3 className="mb-8 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Core Technologies
            </h3>
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
              {skills.map((cat) => (
                <div key={cat.category}>
                  <p className="mb-3 text-xs uppercase tracking-wider text-zinc-400">{cat.category}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.technologies.map((tech) => (
                      <div
                        key={tech.name}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-zinc-300 glass transition-colors hover:border-[#2563EB]/40 hover:text-[#60A5FA]"
                      >
                        <span className="flex h-4 w-4 items-center justify-center text-xs" aria-hidden="true">
                          {tech.icon}
                        </span>
                        <span className="text-xs font-medium">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="nb-band px-5 py-24 sm:px-8 md:px-16" aria-labelledby="services-heading">
          <div className="reveal mb-14">
            <h2 id="services-heading" className="mb-4 text-4xl font-bold text-balance md:text-5xl">
              Technical capabilities
              <br />
              <span className="highlight">built for scale and stability.</span>
            </h2>
            <p className="max-w-xl text-lg text-zinc-400">
              Delivering modular, scalable software architecture with measurable performance
              benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service: Service) => (
              <article
                key={service.id}
                className="reveal nb-card nb-lift group flex flex-col p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#2563EB]/10 text-[#60A5FA] transition-colors duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                  {SERVICE_ICONS[service.id]}
                </div>
                <p className="mb-3">
                  <span className="nb-tag">{service.subtitle}</span>
                </p>
                <h3 className="mb-2 text-xl font-bold text-white">{service.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-zinc-400">{service.description}</p>
                <div className="mb-5 glass-teal px-3 py-2">
                  <p className="text-xs font-medium text-[#60A5FA]">{service.metric}</p>
                </div>
                <ul className="mb-6 flex-1 space-y-2.5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  className="group/link mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  Inquire regarding this service
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="portfolio" className="px-5 py-24 sm:px-8 md:px-16" aria-labelledby="portfolio-heading">
          <div className="reveal mb-14">
            <h2 id="portfolio-heading" className="mb-4 text-4xl font-bold text-balance md:text-5xl">
              Selected systems
              <br />
              <span className="highlight">and production case studies.</span>
            </h2>
            <p className="max-w-xl text-lg text-zinc-400">
              Applications actively handling users, processing transactions, and delivering business
              value.
            </p>
          </div>

          <div className="space-y-16">
            {CASE_STUDY_PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                className="reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-2"
              >
                <div className={cn("order-1", index % 2 === 1 && "lg:order-2")}>
                  <div className="nb-card nb-card-lg overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} case study screenshot`}
                      width={800}
                      height={500}
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="h-auto w-full object-cover"
                    />
                    <div className="border-t border-white/10 bg-[#0B1220] p-4 sm:p-5">
                      <div className="flex w-full items-center justify-between gap-4">
                        <div className="min-w-0">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                            {project.category}
                          </span>
                          <p className="truncate font-bold text-white">{project.title}</p>
                        </div>
                        {project.link !== "#" && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-[#2563EB] text-white transition-colors hover:bg-white hover:text-[#0B1220] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                            aria-label={`Open ${project.title} live system`}
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className={cn("order-2", index % 2 === 1 && "lg:order-1")}>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
                    {project.category}
                  </span>
                  <h3 className="mt-2 mb-2 text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mb-4 text-sm font-medium text-zinc-400 italic">{project.tagline}</p>
                  <p className="mb-5 leading-relaxed text-zinc-300">{project.description}</p>
                  <div className="mb-6 flex items-center gap-3 glass-teal p-3">
                    <span className="h-2 w-2 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#60A5FA]">{project.impact}</p>
                  </div>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/5 px-3 py-1 text-xs text-zinc-300 glass"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href={`/work/${project.slug}`}
                      className="nb-btn inline-flex items-center gap-2 bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                    >
                      Read the case study
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {project.link !== "#" && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nb-btn nb-btn-outline inline-flex items-center gap-2 bg-[#111827] px-6 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                        aria-label={`Visit ${project.title} live`}
                      >
                        See it live
                        <ExternalLink className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-24 border-t border-white/10 pt-12">
            <h3 className="mb-2 text-2xl font-bold text-white">More client work</h3>
            <p className="mb-10 max-w-xl text-zinc-400">
              Platforms and websites built for businesses, institutions and leaders.
            </p>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {CLIENT_PROJECTS.map((project) => {
                const isLive = project.link !== "#"
                const body = (
                  <>
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      width={800}
                      height={500}
                      sizes="(min-width: 1280px) 22rem, (min-width: 640px) 45vw, 100vw"
                      className="aspect-[16/10] h-auto w-full border-b border-[#3b4a63] object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                        {project.category}
                      </span>
                      <span className="mt-1 font-bold text-white">{project.title}</span>
                      <span className="mt-2 mb-4 text-sm leading-relaxed text-zinc-400">{project.tagline}</span>
                      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA]">
                        {isLive ? (
                          <>
                            Visit site
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </>
                        ) : (
                          <span className="text-zinc-400">Private client project</span>
                        )}
                      </span>
                    </div>
                  </>
                )
                return (
                  <li key={project.slug} className="flex">
                    {isLive ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nb-card nb-lift flex w-full flex-col overflow-hidden"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="nb-card flex w-full flex-col overflow-hidden">{body}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section id="contact" className="px-5 py-24 sm:px-8 md:px-16" aria-labelledby="contact-heading">
          <div className="reveal mb-14">
            <span className="section-label">Start a Conversation</span>
            <h2 id="contact-heading" className="mb-4 text-4xl font-bold text-balance md:text-5xl">
              Have a technical project?
              <br />
              <span className="highlight">Let us build something exceptional.</span>
            </h2>
            <p className="max-w-xl text-lg text-zinc-400">
              Available for technical consulting, custom development contracts, and long term
              engineering roles.
            </p>
          </div>

          <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="reveal nb-card nb-lift group p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#2563EB]/10 text-[#60A5FA] transition-colors duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                  {method.icon}
                </div>
                <h3 className="mb-1 font-bold text-white">{method.title}</h3>
                <p className="mb-3 text-xs text-zinc-400">{method.description}</p>
                <p className="mb-5 text-sm font-medium break-words text-zinc-300">{method.value}</p>
                <a
                  href={method.link}
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                  aria-label={`Contact Akale via ${method.title}`}
                >
                  {method.action}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="reveal nb-card nb-card-lg p-6 sm:p-8">
              <h3 className="mb-6 text-2xl font-bold text-white">Send a Direct Message</h3>
              <form
                className="space-y-4"
                action="https://formsubmit.co/58a7b0adbcc36258ae72c41ffbc8e22f"
                method="POST"
                aria-label="Contact form"
              >
                <input type="hidden" name="_next" value="https://akalegodlove.com/#contact" />
                <input type="hidden" name="_subject" value="New inquiry from akalegodlove.com" />
                <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name_of_sender"
                      required
                      autoComplete="name"
                      className="w-full border border-white/5 bg-transparent px-4 py-3 text-sm text-white transition-colors placeholder-zinc-500 glass focus-visible:border-[#2563EB]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                      placeholder="Jane Doe…"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      autoComplete="email"
                      spellCheck={false}
                      className="w-full border border-white/5 bg-transparent px-4 py-3 text-sm text-white transition-colors placeholder-zinc-500 glass focus-visible:border-[#2563EB]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                      placeholder="jane@company.com…"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    autoComplete="off"
                    className="w-full border border-white/5 bg-transparent px-4 py-3 text-sm text-white transition-colors placeholder-zinc-500 glass focus-visible:border-[#2563EB]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                    placeholder="New platform architecture project…"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    Project Scope and Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    name="message"
                    required
                    className="w-full resize-none border border-white/5 bg-transparent px-4 py-3 text-sm text-white transition-colors placeholder-zinc-500 glass focus-visible:border-[#2563EB]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                    placeholder="Provide an overview of your technical requirements, estimated timeline, and team context…"
                  />
                </div>
                <button
                  type="submit"
                  className="nb-btn inline-flex w-full items-center justify-center gap-3 bg-[#2563EB] px-8 py-4 font-semibold text-white hover:bg-[#3B82F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  Send Inquiry
                  <Send className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="reveal nb-card nb-card-lg flex flex-col gap-8 p-6 sm:p-8">
              <div>
                <h3 className="mb-6 text-2xl font-bold text-white">Location and Availability</h3>
                <div className="mb-5 flex items-start gap-4 glass p-6">
                  <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <p className="text-lg font-semibold text-white">Buea, Cameroon</p>
                    <p className="mt-1 text-sm text-zinc-400">Timezone: GMT+1</p>
                    <p className="text-sm text-zinc-400">
                      Collaborating with teams across North America, Europe, Africa, and Asia.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="glass p-4">
                    <p className="mb-1 text-xs text-zinc-400">Working Schedule</p>
                    <p className="font-semibold text-white">Monday to Saturday</p>
                  </div>
                  <div className="glass p-4">
                    <p className="mb-1 text-xs text-zinc-400">Response Window</p>
                    <p className="font-semibold text-white">Within 24 Hours</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Professional Profiles
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center text-zinc-400 transition-colors hover:border-[#2563EB]/40 hover:text-[#60A5FA] glass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                        aria-label={`Akale Godlove on ${link.label}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              </div>

              <div className="glass-teal p-5">
                <p className="text-sm leading-relaxed text-zinc-300">
                  <span className="font-semibold text-[#60A5FA]">Fastest contact:</span> For urgent
                  technical consulting or time-sensitive projects, reach out via WhatsApp at +237 676
                  579 370.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/5 px-5 py-16 sm:px-8 md:px-16">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <Link
                href="/"
                aria-label="Akale Godlove back to top"
                className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <p className="mb-1 text-3xl font-bold tracking-tight sm:text-4xl">
                  <span className="text-white">Akale Godlove</span>
                  <span className="text-[#60A5FA]">.</span>
                </p>
              </Link>
              <p className="text-sm text-zinc-400">Software Engineer · Product Builder</p>
              <p className="mt-1 text-xs text-zinc-400">
                Available for global remote engineering and advisory
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <div className="flex gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-11 items-center justify-center text-zinc-400 transition-colors hover:text-[#60A5FA] glass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                      aria-label={`Akale Godlove on ${link.label}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
              <p className="text-xs text-zinc-400">
                &copy; {CURRENT_YEAR} Akale Godlove. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
