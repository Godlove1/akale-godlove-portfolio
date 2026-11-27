import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { PROJECTS, SITE_NAME, SITE_URL, type Project } from "@/lib/config"

const CASE_STUDIES = PROJECTS.filter(
  (project): project is Project & { caseStudy: NonNullable<Project["caseStudy"]> } =>
    Boolean(project.caseStudy),
)

export const dynamicParams = false

export function generateStaticParams() {
  return CASE_STUDIES.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = CASE_STUDIES.find((p) => p.slug === slug)
  if (!project) return {}
  const title = `${project.title} case study`
  const url = `${SITE_URL}/work/${project.slug}`
  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: project.description,
      url,
      images: [{ url: `${SITE_URL}${project.image}`, width: 1280, height: 800 }],
    },
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const index = CASE_STUDIES.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()

  const project = CASE_STUDIES[index]
  const study = project.caseStudy
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length]
  const isLive = project.link !== "#"

  return (
    <div className="mesh-bg min-h-screen overflow-x-hidden text-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="border-b border-[#263244] px-5 py-5 sm:px-8 md:px-16">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4" aria-label="Case study">
          <Link href="/" className="text-lg font-bold tracking-tight">
            Akale Godlove<span className="text-[#60A5FA]">.</span>
          </Link>
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-[#60A5FA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All work
          </Link>
        </nav>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5 sm:px-8 md:px-16">
        {/* Hero */}
        <section className="reveal grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:py-24" aria-labelledby="case-title">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="nb-tag">{study.status}</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
                {project.category}
              </span>
            </div>
            <h1 id="case-title" className="mb-4 text-5xl font-bold tracking-tight md:text-6xl">
              {project.title}
            </h1>
            <p className="font-accent mb-6 text-2xl font-semibold text-balance text-[#60A5FA] md:text-3xl">
              {study.headline}
            </p>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-zinc-300 text-pretty">
              {project.description}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              {isLive && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn inline-flex items-center justify-center gap-2 bg-[#2563EB] px-7 py-4 font-semibold text-white hover:bg-[#3B82F6]"
                >
                  See it live
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <Link
                href="/#contact"
                className="nb-btn nb-btn-outline inline-flex items-center justify-center gap-2 bg-[#111827] px-7 py-4 font-semibold"
              >
                Build something like this
                <ArrowRight className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="nb-card nb-card-lg overflow-hidden">
            <Image
              src={project.image}
              alt={`${project.title} product preview`}
              width={1280}
              height={800}
              priority
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </section>

        {/* Who it's for */}
        <section className="reveal border-t border-[#263244] py-14" aria-labelledby="audience-heading">
          <p id="audience-heading" className="section-label">
            Who it&apos;s for
          </p>
          <p className="max-w-3xl text-2xl leading-snug font-semibold text-balance text-white md:text-3xl">
            {study.audience}
          </p>
        </section>

        {/* Problem / Insight */}
        <section className="grid grid-cols-1 gap-6 pb-16 md:grid-cols-2" aria-label="The opportunity">
          <article className="reveal nb-card p-7 sm:p-9">
            <p className="section-label">The problem</p>
            <p className="text-lg leading-relaxed text-zinc-300">{study.problem}</p>
          </article>
          <article className="reveal nb-card p-7 sm:p-9">
            <p className="section-label">The insight</p>
            <p className="text-lg leading-relaxed text-zinc-300">{study.insight}</p>
          </article>
        </section>
      </main>

      {/* Solution band */}
      <section className="nb-band px-5 py-20 sm:px-8 md:px-16" aria-labelledby="solution-heading">
        <div className="mx-auto max-w-6xl">
          <p className="section-label">The solution</p>
          <h2 id="solution-heading" className="mb-6 max-w-3xl text-3xl font-bold text-balance md:text-4xl">
            {project.tagline}.
          </h2>
          <p className="mb-14 max-w-3xl text-lg leading-relaxed text-zinc-300 text-pretty">{study.solution}</p>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {study.highlights.map((item, i) => (
              <li key={item.title} className="reveal nb-card nb-lift p-6">
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center border border-[#2563EB] bg-[#172554] font-accent text-sm font-bold text-[#bfdbfe]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-16">
        {/* Outcomes */}
        <section className="py-20" aria-labelledby="outcomes-heading">
          <p id="outcomes-heading" className="section-label">
            At a glance
          </p>
          <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {study.outcomes.map((o) => (
              <div key={o.label} className="reveal nb-card-sm p-6">
                <dt className="sr-only">{o.label}</dt>
                <dd>
                  <span className="font-accent block text-3xl font-bold text-white md:text-4xl">{o.value}</span>
                  <span className="mt-2 block text-sm text-zinc-400">{o.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Role + closing */}
        <section className="reveal grid grid-cols-1 gap-6 pb-20 lg:grid-cols-3" aria-label="My role">
          <div className="nb-card-sm p-7">
            <p className="section-label">My role</p>
            <p className="leading-relaxed text-zinc-300">{study.role}</p>
          </div>
          <blockquote className="nb-card nb-card-lg flex items-center p-7 sm:p-9 lg:col-span-2">
            <p className="font-accent text-2xl leading-snug font-semibold text-balance text-white md:text-3xl">
              {study.closing}
            </p>
          </blockquote>
        </section>

        {/* CTA + next */}
        <section className="grid grid-cols-1 gap-6 border-t border-[#263244] py-16 md:grid-cols-2" aria-label="Next steps">
          <div>
            <h2 className="mb-3 text-2xl font-bold text-white">Have a product idea like this?</h2>
            <p className="mb-6 text-zinc-400">
              I help founders and teams turn real problems into products people use.
            </p>
            <Link
              href="/#contact"
              className="nb-btn inline-flex items-center gap-2 bg-[#2563EB] px-7 py-4 font-semibold text-white hover:bg-[#3B82F6]"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <Link
            href={`/work/${next.slug}`}
            className="nb-card nb-lift group flex flex-col justify-between gap-6 p-7"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Next case study</span>
            <span>
              <span className="block text-2xl font-bold text-white">{next.title}</span>
              <span className="mt-1 block text-sm text-zinc-400">{next.tagline}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA]">
              Read the story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </section>
      </div>

      <footer className="border-t border-white/5 px-5 py-10 text-center text-xs text-zinc-400 sm:px-8 md:px-16">
        &copy; 2026 Akale Godlove. All rights reserved.
      </footer>
    </div>
  )
}
