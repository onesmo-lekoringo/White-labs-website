"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const NAV_LINKS = [
  { label: "Approach",  href: "/#platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Process",   href: "/#workflow" },
  { label: "Ecosystem", href: "/#integrations" },
  { label: "Projects",  href: "/#projects" },
]

const SCROLLED_NAV_STYLE = {
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  background: "rgba(245,244,240,0.55)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06)",
} as const

const HERO_NAV_STYLE = {
  backdropFilter: "none",
  WebkitBackdropFilter: "none",
  background: "transparent",
  boxShadow: "none",
} as const

export function MobileNav({ onStartProject }: { onStartProject?: () => void }) {
  const [open, setOpen] = useState(false)
  const [inHero, setInHero] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => {
      setInHero(window.scrollY < window.innerHeight * 0.72)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const close = () => setOpen(false)
  const blended = inHero && !open
  const compact = !inHero && !open

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto w-full flex flex-col items-center">

        {/* Main bar — blends in hero, shrinks to Projects + START A PROJECT on scroll */}
        <nav
          id="floating-nav"
          className={`w-full flex items-center justify-between py-3 rounded-2xl border transition-[max-width,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.4,0,0,1)] ${
            blended ? "border-transparent" : "border-black/[0.06]"
          } ${
            compact
              ? "max-w-3xl md:max-w-[260px] px-5 md:px-3.5"
              : "max-w-3xl px-5"
          }`}
          style={blended ? HERO_NAV_STYLE : SCROLLED_NAV_STYLE}
        >
          {/* Brand wordmark — collapses on desktop when scrolled */}
          <Link
            href="/"
            className={`font-pixel text-xs tracking-[0.25em] text-black/70 hover:text-black whitespace-nowrap overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.4,0,0,1)] ${
              compact ? "md:max-w-0 md:opacity-0 md:mr-0" : "max-w-[140px] opacity-100"
            }`}
          >
            WHITE LABS
          </Link>

          {/* Desktop links — collapses everything except Projects when scrolled */}
          <div className="hidden md:flex items-center" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
            {NAV_LINKS.map((l, idx) => {
              const isProjects = l.label === "Projects"
              const isActive = l.href === pathname
              const hideOnScroll = compact && !isProjects
              const isLast = idx === NAV_LINKS.length - 1
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  tabIndex={hideOnScroll ? -1 : undefined}
                  aria-hidden={hideOnScroll || undefined}
                  className={`text-[11px] hover:text-black whitespace-nowrap overflow-hidden origin-left transition-all duration-400 ease-[cubic-bezier(0.4,0,0,1)] tracking-wide ${
                    isActive ? "text-black font-medium" : "text-black/60"
                  } ${
                    hideOnScroll
                      ? "max-w-0 opacity-0 scale-x-0 mr-0 pointer-events-none"
                      : `max-w-[120px] opacity-100 scale-x-100 ${isLast ? "mr-0" : "mr-7"}`
                  }`}
                >
                  {l.label}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onStartProject}
              className="text-[11px] px-4 py-2 rounded-xl border border-black/10 text-black/60 hover:text-black hover:border-black/20 hover:bg-black/[0.03] transition-all duration-200 tracking-wide whitespace-nowrap hidden md:block cursor-pointer"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              START A PROJECT
            </button>

            {/* Burger — mobile only */}
            <button
              onClick={() => setOpen(v => !v)}
              className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] rounded-lg hover:bg-black/[0.04] transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span
                className="block h-px bg-black/60 transition-all duration-300 origin-center"
                style={{
                  width: "18px",
                  transform: open ? "translateY(6px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block h-px bg-black/60 transition-all duration-300"
                style={{
                  width: "18px",
                  opacity: open ? 0 : 1,
                  transform: open ? "scaleX(0)" : "none",
                }}
              />
              <span
                className="block h-px bg-black/60 transition-all duration-300 origin-center"
                style={{
                  width: "18px",
                  transform: open ? "translateY(-6px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <div
          className="md:hidden w-full max-w-3xl mt-2 overflow-hidden transition-all duration-300 ease-in-out"
          style={{ maxHeight: open ? "320px" : "0px", opacity: open ? 1 : 0 }}
        >
          <div
            className="rounded-2xl border border-black/[0.06] px-2 py-2 flex flex-col"
            style={SCROLLED_NAV_STYLE}
          >
            {NAV_LINKS.map(l => (
              <Link
                key={l.label}
                href={l.href}
                onClick={close}
                className="px-4 py-3 text-sm text-black/60 hover:text-black hover:bg-black/[0.03] rounded-xl transition-colors tracking-wide"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-1 px-2 pb-1">
              <button
                type="button"
                onClick={() => { close(); onStartProject?.() }}
                className="w-full text-[11px] px-4 py-2.5 rounded-xl border border-black/10 text-black/60 hover:text-black hover:border-black/20 hover:bg-black/[0.03] transition-all duration-200 tracking-wide cursor-pointer"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                START A PROJECT
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
