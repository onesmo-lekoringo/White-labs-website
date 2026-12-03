"use client"

import React, { useState } from "react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { PixelIcon } from "@/components/pixel-icon"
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

const VENTURES = [
  {
    stage: "STUDIO VENTURE · LIVE",
    sector: "Creative Tools",
    name: "Kinetik",
    tagline: "Interactive web canvases without the boilerplate.",
    desc: "Turns static product stories into living, cursor-reactive web experiences—giving small teams studio-grade motion out of the box.",
    creativeEdge: "Zero-code physics & generative path engine",
    highlight: false,
  },
  {
    stage: "CO-FOUNDED · BETA",
    sector: "Founder Productivity",
    name: "PulseNote",
    tagline: "Voice-first clarity for fast-moving teams.",
    desc: "Captures messy 30-second voice thoughts on the move and transforms them into structured roadmaps, tasks, and weekly updates.",
    creativeEdge: "Ambient voice capture → structured execution",
    highlight: true,
  },
  {
    stage: "IMPACT · LIVE",
    sector: "AgriTech",
    name: "HarvestLoop",
    tagline: "Direct farm-to-kitchen supply, reimagined.",
    desc: "Connects smallholder growers directly with local kitchens using predictive harvest windows, fair pricing, and instant mobile payouts.",
    creativeEdge: "Offline-first field app + instant ledger",
    highlight: false,
  },
  {
    stage: "HEALTHTECH · BETA",
    sector: "Patient Experience",
    name: "MoyoCare",
    tagline: "Calm, clipboard-free clinic visits.",
    desc: "Replaces waiting-room anxiety with a 60-second mobile check-in, live queue transparency, and effortless follow-up care.",
    creativeEdge: "Human-centered intake designed for zero stress",
    highlight: false,
  },
  {
    stage: "LAB PROTOTYPE · 2026",
    sector: "Tourism & Culture",
    name: "Wayfarer",
    tagline: "One-tap itineraries with local storytellers.",
    desc: "Pairs boutique stays, hidden routes, and local guides into curated weekend adventures tailored to how you actually like to travel.",
    creativeEdge: "Editorial discovery meets instant booking",
    highlight: false,
  },
  {
    stage: "CO-BUILD · OPEN",
    sector: "Your Venture",
    name: "Next Big Bet",
    tagline: "Have an unconventional idea?",
    desc: "Bring the vision and domain insight. We bring creative direction, product design, full-stack engineering, and launch velocity.",
    creativeEdge: "From napkin sketch to live users in weeks",
    highlight: false,
  },
]

const PILLARS = [
  {
    num: "01",
    title: "Question Everything",
    desc: "We don't start from templates. We strip problems down to first principles and ask what the simplest, most original version of a product looks like.",
  },
  {
    num: "02",
    title: "Prototype in Days",
    desc: "Instead of endless slide decks, we put working, clickable software in real users' hands within days—testing what actually sparks delight.",
  },
  {
    num: "03",
    title: "Craft Meets Scale",
    desc: "Expressive brand identity, tactile motion, and resilient engineering built together from day one so your startup stands out immediately.",
  },
]

const MODELS = [
  {
    tag: "2–4 WEEKS",
    title: "Idea to MVP",
    desc: "Rapid creative concepting, brand identity, interactive prototype, and a production v1 ready for your first users.",
    points: ["Product & UX direction", "Production web or mobile v1", "Analytics & launch setup"],
    topic: "Product Design & MVP",
  },
  {
    tag: "VENTURE STUDIO",
    title: "Co-Build Partner",
    desc: "We act as your dedicated product and engineering arm—iterating alongside you from zero to product-market fit.",
    points: ["Dedicated creative + tech squad", "Weekly shipping cadence", "Architecture built to scale"],
    topic: "Dedicated Engineering Team",
    highlight: true,
  },
  {
    tag: "1 WEEK SPIKE",
    title: "Creative Lab Sprint",
    desc: "A focused 5-day design and engineering sprint to explore a bold product bet or reinvent an existing experience.",
    points: ["Interactive proof of concept", "Visual & motion direction", "Technical feasibility map"],
    topic: "Product Design & MVP",
  },
]

export default function StartupsPage() {
  const [projectModalOpen, setProjectModalOpen] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState("Product Design & MVP")

  const openModalWithTopic = (topic = "Product Design & MVP") => {
    setSelectedTopic(topic)
    setProjectModalOpen(true)
  }

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav onStartProject={() => openModalWithTopic("Product Design & MVP")} />

      <StartProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        defaultTopic={selectedTopic}
      />

      {/* ── HERO WITH DYNAMIC PATHS ───────────────────────────────────────── */}
      <BackgroundPaths
        className="min-h-0 block pt-36 pb-24 px-6 md:px-12 lg:px-20 bg-[#F5F4F0] text-[#111]"
        count={34}
        spread={0.95}
        angle={-8}
        speed={0.9}
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <PixelIcon type="platform" size={40} />
          <div className="mt-4"><Tag>WHITE LABS VENTURE STUDIO</Tag></div>
          <h1
            className="mt-5 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#111] leading-[0.98] tracking-tight max-w-4xl"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Where bold ideas<br />become real startups.
          </h1>
          <p className="mt-6 text-base text-black/50 leading-relaxed max-w-xl">
            We partner with founders—and incubate our own ventures—to turn unconventional ideas into software people can&apos;t imagine living without. Creativity first, shipped fast.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openModalWithTopic("Product Design & MVP")}
              className="px-8 py-3.5 rounded-xl bg-[#111] text-white hover:bg-[#333] text-xs tracking-widest uppercase transition-colors cursor-pointer"
            >
              Pitch an Idea
            </button>
            <a
              href="#ventures"
              className="px-8 py-3.5 rounded-xl border border-black/10 bg-white/60 backdrop-blur-sm text-black/65 hover:border-black/25 hover:text-black text-xs tracking-widest uppercase transition-all"
            >
              Explore Ventures
            </a>
          </div>
        </div>
      </BackgroundPaths>

      {/* ── CREATIVE PHILOSOPHY ───────────────────────────────────────────── */}
      <section className="py-28 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <Tag>CREATIVE ETHOS</Tag>
            <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              {"Originality is our\nunfair advantage."}
            </RevealText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PILLARS.map((p) => (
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
        </div>
      </section>

      {/* ── STARTUPS & VENTURES SHOWCASE ──────────────────────────────────── */}
      <section id="ventures" className="py-28 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div>
              <Tag>STARTUPS WE BUILD</Tag>
              <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
                {"Fresh ventures &\ncreative experiments."}
              </RevealText>
            </div>
            <p className="text-sm text-black/45 leading-relaxed max-w-xs">
              A look at the products, co-founded startups, and studio prototypes born inside White Labs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {VENTURES.map((v) => (
              <div
                key={v.name}
                className={`rounded-2xl border p-8 flex flex-col justify-between transition-all duration-300 ${
                  v.highlight
                    ? "border-black/20 bg-[#F0EEE8] hover:border-black/30"
                    : "border-black/[0.07] bg-white hover:border-black/[0.15] hover:bg-[#fafaf8]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="font-pixel text-[10px] tracking-widest text-black/40">
                      {v.stage}
                    </span>
                    <span className="text-[10px] font-mono text-black/30">{v.sector}</span>
                  </div>
                  <h3 className="text-3xl font-light tracking-tight mb-1">{v.name}</h3>
                  <p className="text-xs text-black/45 tracking-wide mb-5">{v.tagline}</p>
                  <p className="text-sm text-black/55 leading-relaxed mb-6">{v.desc}</p>
                </div>

                <div className="pt-5 border-t border-black/[0.06] flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-black/40 truncate">
                    {v.creativeEdge}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModalWithTopic("Product Design & MVP")}
                    className="shrink-0 text-[11px] tracking-widest uppercase text-black/65 hover:text-black underline underline-offset-4 cursor-pointer"
                  >
                    Collaborate
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE WORK WITH FOUNDERS ─────────────────────────────────────── */}
      <section className="py-28 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center">
            <Tag>COLLABORATION</Tag>
            <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              {"Built to move at\nstartup speed."}
            </RevealText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MODELS.map((m) => (
              <div
                key={m.title}
                className={`rounded-2xl border p-8 flex flex-col justify-between transition-all duration-300 ${
                  m.highlight
                    ? "border-black/20 bg-[#F0EEE8]"
                    : "border-black/[0.07] bg-white hover:border-black/[0.15]"
                }`}
              >
                <div>
                  <div className="font-pixel text-[11px] tracking-widest text-black/40 mb-4">
                    {m.tag}
                  </div>
                  <h3 className="text-3xl font-light mb-3">{m.title}</h3>
                  <p className="text-sm text-black/45 leading-relaxed mb-6">{m.desc}</p>
                  <ul className="space-y-2.5 mb-8">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm text-black/60">
                        <div className="w-1 h-1 rounded-full bg-black/25 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openModalWithTopic(m.topic)}
                  className={`w-full py-3 rounded-xl text-xs tracking-widest uppercase transition-all cursor-pointer ${
                    m.highlight
                      ? "bg-[#111] text-white hover:bg-[#333]"
                      : "border border-black/10 text-black/60 hover:border-black/25 hover:text-black hover:bg-black/[0.04]"
                  }`}
                >
                  Start Together
                </button>
              </div>
            ))}
          </div>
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
              Got an idea that feels<br />a little ambitious?
            </h2>
            <p className="text-sm text-black/45 leading-relaxed mb-10">
              Those are our favorite. Share what you&apos;re dreaming up and let&apos;s explore how to bring it to life.
            </p>
            <button
              type="button"
              onClick={() => openModalWithTopic("Product Design & MVP")}
              className="px-10 py-3.5 rounded-xl bg-[#111] text-white hover:bg-[#333] text-sm tracking-widest transition-all duration-200 cursor-pointer"
            >
              PITCH YOUR STARTUP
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

