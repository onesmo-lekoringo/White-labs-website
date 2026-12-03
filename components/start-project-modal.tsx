"use client"

import React, { useEffect, useLayoutEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import BackgroundPaths from "@/components/background-paths"

interface StartProjectModalProps {
  open: boolean
  onClose: () => void
  defaultTopic?: string
}

const TOPICS = [
  "Custom Web or Mobile App",
  "Workflow & Process Automation",
  "Product Design & MVP",
  "Dedicated Engineering Team",
  "General Inquiry",
]

const EXPO_OUT = "cubic-bezier(0.19, 1, 0.22, 1)"

function getHeaderRect(): DOMRect {
  const nav = document.getElementById("floating-nav")
  if (nav) return nav.getBoundingClientRect()
  const w = Math.min(768, window.innerWidth - 32)
  return new DOMRect((window.innerWidth - w) / 2, 16, w, 56)
}

export function StartProjectModal({ open, onClose, defaultTopic = "" }: StartProjectModalProps) {
  const [mounted, setMounted] = useState(false)
  const [overlayVisible, setOverlayVisible] = useState(false)
  const [frameVisible, setFrameVisible] = useState(false)
  const [contentVisible, setContentVisible] = useState(false)
  const [closing, setClosing] = useState(false)

  const [topic, setTopic] = useState(defaultTopic)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }

  useEffect(() => {
    if (defaultTopic) setTopic(defaultTopic)
  }, [defaultTopic])

  // Step 1: Mount when `open` becomes true, or run close sequence when `open` becomes false
  useEffect(() => {
    if (open) {
      clearTimers()
      setClosing(false)
      setOverlayVisible(false)
      setFrameVisible(false)
      setContentVisible(false)
      setMounted(true)
    } else if (mounted) {
      clearTimers()
      setClosing(true)

      const panel = panelRef.current
      if (!panel) {
        setMounted(false)
        setClosing(false)
        return
      }

      const currentRect = panel.getBoundingClientRect()
      const headerRect = getHeaderRect()

      // Lock panel to its current rect
      panel.style.transition = "none"
      panel.style.position = "fixed"
      panel.style.top = `${currentRect.top}px`
      panel.style.left = `${currentRect.left}px`
      panel.style.width = `${currentRect.width}px`
      panel.style.height = `${currentRect.height}px`
      panel.style.opacity = "1"
      panel.getBoundingClientRect()

      // t = 0: content staggers out upward
      setContentVisible(false)

      // t = 100ms: inner cream card fades out
      schedule(() => {
        setFrameVisible(false)
      }, 100)

      // t = 280ms: vertical collapse back to navbar height & top
      schedule(() => {
        panel.style.transition = `top 450ms ${EXPO_OUT}, height 450ms ${EXPO_OUT}`
        panel.style.top = `${headerRect.top}px`
        panel.style.height = `${headerRect.height}px`
      }, 280)

      // t = 680ms: horizontal collapse back to navbar left & width + backdrop fade out
      schedule(() => {
        panel.style.transition = `left 450ms ${EXPO_OUT}, width 450ms ${EXPO_OUT}, opacity 250ms ease-in 260ms`
        panel.style.left = `${headerRect.left}px`
        panel.style.width = `${headerRect.width}px`
        setOverlayVisible(false)
      }, 680)

      // t = 940ms: fade out panel frame
      schedule(() => {
        panel.style.opacity = "0"
      }, 940)

      // t = 1220ms: unmount
      schedule(() => {
        setMounted(false)
        setClosing(false)
      }, 1220)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Step 2: Once `mounted` is true and `open` is true, panelRef.current is guaranteed in the DOM.
  // Run the two-stage bounding-box morph from #floating-nav before paint via useLayoutEffect.
  useLayoutEffect(() => {
    if (!mounted || !open) return
    const panel = panelRef.current
    if (!panel) return

    clearTimers()

    // Reset inline positioning to measure natural right-aligned target rect
    panel.style.transition = "none"
    panel.style.position = ""
    panel.style.top = ""
    panel.style.left = ""
    panel.style.width = ""
    panel.style.height = ""
    panel.style.opacity = "0"

    const targetRect = panel.getBoundingClientRect()
    const headerRect = getHeaderRect()

    // Snap panel to the floating navbar bounds
    panel.style.position = "fixed"
    panel.style.top = `${headerRect.top}px`
    panel.style.left = `${headerRect.left}px`
    panel.style.width = `${headerRect.width}px`
    panel.style.height = `${headerRect.height}px`
    panel.style.opacity = "1"
    panel.getBoundingClientRect() // force reflow

    // t = 0: fade in backdrop
    const raf = requestAnimationFrame(() => setOverlayVisible(true))

    // t = 120ms: Stage 1 — horizontal morph to right-aligned drawer width & left
    schedule(() => {
      panel.style.transition = `left 550ms ${EXPO_OUT}, width 550ms ${EXPO_OUT}`
      panel.style.left = `${targetRect.left}px`
      panel.style.width = `${targetRect.width}px`
    }, 120)

    // t = 500ms: Stage 2 — vertical expansion to full drawer height & top
    schedule(() => {
      panel.style.transition = `top 580ms ${EXPO_OUT}, height 580ms ${EXPO_OUT}`
      panel.style.top = `${targetRect.top}px`
      panel.style.height = `${targetRect.height}px`
    }, 500)

    // t = 840ms: Stage 3 — inner cream card fade + staggered content reveal
    schedule(() => {
      setFrameVisible(true)
      setContentVisible(true)
    }, 840)

    // t = 1200ms: release inline coordinates so responsive CSS handles resize
    schedule(() => {
      panel.style.transition = "none"
      panel.style.position = ""
      panel.style.top = ""
      panel.style.left = ""
      panel.style.width = ""
      panel.style.height = ""
    }, 1200)

    return () => {
      cancelAnimationFrame(raf)
      clearTimers()
    }
  }, [mounted, open])

  // Scroll lock & Escape key
  useEffect(() => {
    if (!open) return

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = "hidden"
    document.body.style.overflow = "hidden"

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  if (!mounted) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setTopic("")
    setFirstName("")
    setLastName("")
    setEmail("")
    setMessage("")
    onClose()
  }

  const stagger = (openIndex: number): React.CSSProperties => {
    const delay = contentVisible ? openIndex * 50 : openIndex * 25
    const duration = contentVisible ? 520 : 280
    const ease = contentVisible ? "cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "cubic-bezier(0.55, 0.085, 0.68, 0.53)"
    const hiddenY = closing ? -12 : 16
    return {
      opacity: contentVisible ? 1 : 0,
      transform: contentVisible ? "translateY(0)" : `translateY(${hiddenY}px)`,
      transition: `opacity ${duration}ms ${ease} ${delay}ms, transform ${duration}ms ${ease} ${delay}ms`,
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
      className="fixed inset-0 z-[70] flex justify-end p-3 sm:p-5"
      style={{
        backgroundColor: overlayVisible ? "rgba(0, 0, 0, 0.48)" : "rgba(0, 0, 0, 0)",
        backdropFilter: overlayVisible ? "blur(4px)" : "blur(0px)",
        WebkitBackdropFilter: overlayVisible ? "blur(4px)" : "blur(0px)",
        transition: overlayVisible
          ? "background-color 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94), backdrop-filter 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)"
          : "background-color 450ms cubic-bezier(0.55, 0.085, 0.68, 0.53), backdrop-filter 450ms cubic-bezier(0.55, 0.085, 0.68, 0.53)",
      }}
      onClick={onClose}
    >
      {/* Floating outer frosted frame — morphs from #floating-nav */}
      <div
        ref={panelRef}
        className="relative w-full max-w-[460px] h-full rounded-2xl p-1.5 bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Inner warm cream card */}
        <div
          className="w-full h-full rounded-xl overflow-hidden"
          style={{
            opacity: frameVisible ? 1 : 0,
            transition: frameVisible
              ? "opacity 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94)"
              : "opacity 280ms cubic-bezier(0.55, 0.085, 0.68, 0.53)",
          }}
        >
          <BackgroundPaths
            className="w-full h-full min-h-0 bg-[#F5F4F0] text-[#111] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
            count={22}
            spread={1.4}
            angle={-65}
            speed={0.65}
            interactive={false}
            fullBleed
            canvasOpacity={0.45}
          >
          {/* Header row */}
          <div className="relative z-10 w-full flex items-center justify-between mb-8" style={stagger(0)}>
            <span className="font-pixel text-xs tracking-[0.25em] text-black/75">WHITE LABS</span>
            <button
              type="button"
              onClick={onClose}
              className="font-mono text-xs uppercase tracking-[0.06em] underline underline-offset-4 text-black/65 hover:text-black transition-colors duration-200 py-1 cursor-pointer"
            >
              CLOSE
            </button>
          </div>

          {/* Main content */}
          <div className="relative z-10 w-full my-auto">
            {!submitted ? (
              <>
                <h2
                  className="text-5xl sm:text-[54px] font-light leading-[0.95] tracking-tight text-[#111] mb-7"
                  style={{
                    fontFamily: '"IBM Plex Sans", sans-serif',
                    ...stagger(1),
                  }}
                >
                  Let&apos;s build
                  <br />
                  together.
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
                  {/* Topic Select */}
                  <div className="relative" style={stagger(2)}>
                    <select
                      id="project-topic"
                      name="topic"
                      required
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full appearance-none rounded-lg bg-[#111] text-white px-4 py-3.5 pr-10 text-[13px] font-medium leading-none focus:outline-none focus:ring-2 focus:ring-black/20 cursor-pointer transition-colors"
                    >
                      <option value="" disabled>
                        How can we help?
                      </option>
                      {TOPICS.map((t) => (
                        <option key={t} value={t} className="bg-[#111] text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/75"
                      strokeWidth={1.75}
                    />
                  </div>

                  {/* First Name */}
                  <div style={stagger(3)}>
                    <input
                      id="project-first-name"
                      name="firstName"
                      type="text"
                      required
                      placeholder="First Name*"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F5F4F0]/70 backdrop-blur-[2px] border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* Last Name */}
                  <div style={stagger(4)}>
                    <input
                      id="project-last-name"
                      name="lastName"
                      type="text"
                      required
                      placeholder="Last Name*"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F5F4F0]/70 backdrop-blur-[2px] border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* E-mail */}
                  <div style={stagger(5)}>
                    <input
                      id="project-email"
                      name="email"
                      type="email"
                      required
                      placeholder="E-mail*"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F5F4F0]/70 backdrop-blur-[2px] border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* Message */}
                  <div style={stagger(6)}>
                    <textarea
                      id="project-message"
                      name="message"
                      required
                      placeholder="Tell us about your project*"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full min-h-[120px] resize-none px-4 py-3 bg-[#F5F4F0]/70 backdrop-blur-[2px] border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* Submit */}
                  <div style={stagger(7)}>
                    <button
                      type="submit"
                      className="mt-1 w-full py-4 rounded-lg bg-[#111] text-white hover:bg-[#2a2a2a] text-xs font-medium tracking-widest uppercase transition-colors duration-200 cursor-pointer"
                    >
                      Send the request
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="py-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-600/20 text-emerald-700 text-[11px] tracking-widest uppercase mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Request Received
                </div>
                <h2
                  className="text-4xl sm:text-5xl font-light leading-[1.0] tracking-tight text-[#111] mb-4"
                  style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
                >
                  We&apos;ll be in
                  <br />
                  touch soon.
                </h2>
                <p className="text-sm text-black/55 leading-relaxed mb-8">
                  Thanks{firstName ? `, ${firstName}` : ""}. Our team at White Labs will review your inquiry
                  {topic ? ` regarding ${topic}` : ""} and reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full py-4 rounded-lg bg-[#111] text-white hover:bg-[#2a2a2a] text-xs font-medium tracking-widest uppercase transition-colors duration-200 cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          {/* Subtle footer note */}
          <div className="relative z-10 w-full pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] text-black/35" style={stagger(8)}>
            <span>hello@whitelabs.ai</span>
            <span>Response within 24h</span>
          </div>
          </BackgroundPaths>
        </div>
      </div>
    </div>
  )
}
