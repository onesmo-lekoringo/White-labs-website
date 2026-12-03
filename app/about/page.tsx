"use client"

import React, { useState } from "react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { RevealText } from "@/components/reveal-text"
import { StartProjectModal } from "@/components/start-project-modal"
import BackgroundPaths from "@/components/background-paths"

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04]">
      {children}
    </span>
  )
}

const PRINCIPLES = [
  {
    num: "01",
    title: "Clarity First",
    desc: "Software shouldn't require a manual. We design clean, intuitive tools that people understand and enjoy using from day one.",
  },
  {
    num: "02",
    title: "Built to Last",
    desc: "We write maintainable code, test thoroughly, and architect systems that stay fast, secure, and dependable as you grow.",
  },
  {
    num: "03",
    title: "Real-World Impact",
    desc: "From ERPs, POS, and hospital systems to startups and websites, we measure success by the hours and friction we remove.",
  },
]

export default function AboutPage() {
  const [projectModalOpen, setProjectModalOpen] = useState(false)

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav onStartProject={() => setProjectModalOpen(true)} />

      <StartProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <BackgroundPaths
        className="min-h-0 block pt-36 pb-24 px-6 md:px-12 lg:px-20 bg-[#F5F4F0] text-[#111]"
        count={28}
        spread={0.9}
        angle={-8}
        speed={0.75}
      >
        <div className="relative z-10 max-w-4xl mx-auto">
          <Tag>ABOUT WHITE LABS</Tag>
          <h1
            className="mt-5 text-5xl sm:text-6xl md:text-7xl font-light text-[#111] leading-[1.02] tracking-tight"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Software crafted to<br />make life easier.
          </h1>
          <p className="mt-6 text-base text-black/50 leading-relaxed max-w-2xl">
            White Labs is a software engineering and product design company. We build thoughtful, reliable software—from enterprise systems and industry platforms to websites and new startups—so teams and individuals can spend less time wrestling with tools and more time doing meaningful work.
          </p>
        </div>
      </BackgroundPaths>

      {/* ── PRINCIPLES ────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <Tag>OUR PRINCIPLES</Tag>
            <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              {"Simple ideas,\nengineered well."}
            </RevealText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PRINCIPLES.map((p) => (
              <div
                key={p.num}
                className="rounded-2xl border border-black/[0.07] bg-white p-8 flex flex-col justify-between hover:border-black/[0.15] hover:bg-[#fafaf8] transition-all duration-300"
              >
                <span className="font-pixel text-[11px] text-black/25 tracking-widest block mb-10">
                  {p.num}
                </span>
                <div>
                  <h3 className="text-2xl font-light mb-3">{p.title}</h3>
                  <p className="text-sm text-black/45 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Simple stats strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { value: "120+", label: "Products & Systems Shipped" },
              { value: "99.9%", label: "Production Uptime" },
              { value: "4.2M+", label: "People Using Our Software" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-black/[0.06] bg-white/60 px-8 py-6"
              >
                <div className="text-3xl sm:text-4xl font-light tracking-tight text-[#111]">
                  {stat.value}
                </div>
                <div className="text-xs text-black/40 tracking-widest uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE SECTION (STATIONARY BACKGROUND) ─────────────────────────── */}
      <section
        className="relative py-36 md:py-44 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] overflow-hidden"
        style={{
          backgroundImage: "url('/images/software-ecosystem.jpg')",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Soft warm veil so the quote stays crisp over the fixed image */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "rgba(245, 244, 240, 0.72)",
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(2px)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <blockquote>
            <p
              className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#111] leading-[1.15]"
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >
              &ldquo;The best way to predict the future is to invent it.&rdquo;
            </p>
            <footer className="mt-6 font-mono text-xs tracking-widest uppercase text-black/50">
              — Alan Kay
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ── CTA + FOOTER ──────────────────────────────────────────────────── */}
      <BackgroundPaths
        className="min-h-0 block border-t border-black/[0.06] bg-[#F5F4F0] text-[#111]"
        count={36}
        spread={0.95}
        angle={-6}
        speed={0.85}
      >
        <section className="relative z-10 py-28 px-6 md:px-12 lg:px-20">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05] mb-6">
              Want to build<br />something together?
            </h2>
            <p className="text-sm text-black/45 leading-relaxed mb-10">
              Tell us about your team, your idea, or the problem you want to solve.
            </p>
            <button
              type="button"
              onClick={() => setProjectModalOpen(true)}
              className="px-10 py-3.5 rounded-xl bg-[#111] text-white hover:bg-[#333] text-sm tracking-widest transition-all duration-200 cursor-pointer"
            >
              START A PROJECT
            </button>
          </div>
        </section>

        <footer className="relative z-10 py-10 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <Link href="/" className="font-pixel text-xs tracking-[0.25em] text-black/50 hover:text-black/80 transition-colors">
              WHITE LABS
            </Link>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {[
                { label: "Startups",  href: "/startups" },
                { label: "Solutions", href: "/solutions" },
                { label: "About Us",  href: "/about" },
                { label: "Ecosystem", href: "/#integrations" },
                { label: "Live",      href: "/#live" },
                { label: "Projects",  href: "/#projects" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-xs text-black/35 hover:text-black/70 transition-colors tracking-widest"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-6">
              {[
                { label: "Privacy", href: "#" },
                { label: "Terms",   href: "#" },
                { label: "Docs",    href: "#" },
                { label: "GitHub",  href: "#" },
              ].map((l) => (
                <a key={l.label} href={l.href} className="text-xs text-black/25 hover:text-black/55 transition-colors tracking-widest">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-black/[0.04]">
            <span className="text-xs text-black/20">© 2026 White Labs. All rights reserved.</span>
          </div>
        </footer>
      </BackgroundPaths>
    </div>
  )
}

