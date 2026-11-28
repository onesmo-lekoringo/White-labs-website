"use client"

import React, { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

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

export function StartProjectModal({ open, onClose, defaultTopic = "" }: StartProjectModalProps) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const [topic, setTopic] = useState(defaultTopic)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (defaultTopic) setTopic(defaultTopic)
  }, [defaultTopic])

  // Handle mount/unmount animation lifecycle
  useEffect(() => {
    if (open) {
      setMounted(true)
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true))
      })
      return () => cancelAnimationFrame(raf)
    } else {
      setVisible(false)
      const timer = setTimeout(() => setMounted(false), 380)
      return () => clearTimeout(timer)
    }
  }, [open])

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

  const stagger = (delayMs: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(14px)",
    transition: `opacity 450ms cubic-bezier(0.16, 1, 0.3, 1) ${visible ? delayMs : 0}ms, transform 450ms cubic-bezier(0.16, 1, 0.3, 1) ${visible ? delayMs : 0}ms`,
  })

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
      className="fixed inset-0 z-[70] flex justify-end p-3 sm:p-5"
      style={{
        backgroundColor: visible ? "rgba(0, 0, 0, 0.45)" : "rgba(0, 0, 0, 0)",
        backdropFilter: visible ? "blur(4px)" : "blur(0px)",
        WebkitBackdropFilter: visible ? "blur(4px)" : "blur(0px)",
        transition: "background-color 380ms cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 380ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onClick={onClose}
    >
      {/* Floating outer frosted frame */}
      <div
        className="relative w-full max-w-[460px] h-full rounded-2xl p-1.5 bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateX(0)" : "translateX(32px)",
          transition: "opacity 420ms cubic-bezier(0.16, 1, 0.3, 1), transform 420ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Inner warm cream card */}
        <div className="w-full h-full bg-[#F5F4F0] text-[#111] rounded-xl p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          {/* Header row */}
          <div className="flex items-center justify-between mb-8">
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
          <div className="my-auto">
            {!submitted ? (
              <>
                <h2
                  className="text-5xl sm:text-[54px] font-light leading-[0.95] tracking-tight text-[#111] mb-7"
                  style={{
                    fontFamily: '"IBM Plex Sans", sans-serif',
                    ...stagger(60),
                  }}
                >
                  Let&apos;s build
                  <br />
                  together.
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
                  {/* Topic Select */}
                  <div className="relative" style={stagger(110)}>
                    <select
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
                  <div style={stagger(150)}>
                    <input
                      type="text"
                      required
                      placeholder="First Name*"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-4 py-3 bg-transparent border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* Last Name */}
                  <div style={stagger(190)}>
                    <input
                      type="text"
                      required
                      placeholder="Last Name*"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-4 py-3 bg-transparent border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* E-mail */}
                  <div style={stagger(230)}>
                    <input
                      type="email"
                      required
                      placeholder="E-mail*"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-transparent border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* Message */}
                  <div style={stagger(270)}>
                    <textarea
                      required
                      placeholder="Tell us about your project*"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full min-h-[120px] resize-none px-4 py-3 bg-transparent border border-black/20 rounded-lg text-[13px] text-[#111] placeholder:text-black/40 focus:outline-none focus:border-black/60 transition-colors duration-200"
                    />
                  </div>

                  {/* Submit */}
                  <div style={stagger(310)}>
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
          <div className="pt-6 mt-6 border-t border-black/[0.06] flex items-center justify-between text-[11px] text-black/35">
            <span>hello@whitelabs.ai</span>
            <span>Response within 24h</span>
          </div>
        </div>
      </div>
    </div>
  )
}

