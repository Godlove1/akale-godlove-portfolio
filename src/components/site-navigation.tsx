"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { Github, Instagram, Linkedin, Menu, Twitter, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { NAV_ITEMS, SOCIAL } from "@/lib/config"

const socialLinks = [
  { icon: Github, href: SOCIAL.github, label: "GitHub" },
  { icon: Twitter, href: SOCIAL.twitter, label: "Twitter" },
  { icon: Instagram, href: SOCIAL.instagram, label: "Instagram" },
  { icon: Linkedin, href: SOCIAL.linkedin, label: "LinkedIn" },
]

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.replace("#", ""))

export function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const navId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.35, 0.55] },
    )

    for (const element of elements) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <button
        type="button"
        ref={menuButtonRef}
        className="fixed top-5 right-5 z-50 inline-flex h-11 w-11 items-center justify-center border border-white/10 glass md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls={navId}
      >
        {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {menuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <nav
        id={navId}
        className={cn(
          "fixed top-0 left-0 z-40 flex h-full w-64 max-w-[85vw] flex-col border-r border-white/5 glass transition-transform duration-200 md:w-72 md:translate-x-0",
          menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
        aria-label="Main navigation"
      >
        <div className="p-8 pb-6">
          <Link
            href="/"
            className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            aria-label="Akale Godlove Home"
            onClick={() => setMenuOpen(false)}
          >
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 bg-[#2563EB]" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Available Globally
              </span>
            </div>
            <p className="text-3xl font-bold tracking-tight">
              <span className="text-white">Akale</span>
              <span className="text-[#60A5FA]">.</span>
            </p>
            <p className="mt-1 text-xs text-zinc-400">Software Engineer · Product Builder</p>
          </Link>
        </div>

        <div className="flex flex-1 flex-col justify-center px-6">
          <ul className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.substring(1)
              const isActive = activeSection === sectionId
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]",
                      isActive
                        ? "border border-[#2563EB]/40 bg-[#2563EB]/10 text-[#60A5FA]"
                        : "text-zinc-400 hover:bg-white/5 hover:text-white",
                    )}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0",
                        isActive ? "bg-[#2563EB]" : "bg-transparent",
                      )}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="space-y-4 p-8 pt-6">
          <div className="flex gap-2.5">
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
          <p className="text-xs text-zinc-400">Global Remote Coverage</p>
        </div>
      </nav>
    </>
  )
}
