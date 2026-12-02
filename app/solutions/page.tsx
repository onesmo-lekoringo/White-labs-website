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

interface SolutionField {
  id: string
  category: string
  systems: string
  title: string
  desc: string
  deliverables: string[]
  topic: string
}

const SOLUTIONS: SolutionField[] = [
  {
    id: "business",
    category: "BUSINESS · ERP & CRM",
    systems: "ERP / CRM",
    title: "Enterprise & Business Operations",
    desc: "Unify operations, HR, procurement, and customer relationships with custom ERP and CRM software built for your workflows.",
    deliverables: [
      "ERP (Enterprise Resource Planning)",
      "CRM (Customer Relationship Management)",
      "Multi-branch inventory & procurement",
      "Approval workflows & role-based access",
    ],
    topic: "Custom Web or Mobile App",
  },
  {
    id: "finance",
    category: "FINANCE · ACCOUNTING",
    systems: "Accounting / Compliance",
    title: "Financial Management",
    desc: "Automate bookkeeping, invoicing, tax compliance, and real-time reporting across every department and entity.",
    deliverables: [
      "General ledger, AP/AR & automated invoicing",
      "Payroll, tax calculation & regulatory compliance",
      "Bank reconciliation & multi-currency support",
      "Real-time P&L and cashflow dashboards",
    ],
    topic: "Workflow & Process Automation",
  },
  {
    id: "healthcare",
    category: "HEALTHCARE · EHR / HIMS",
    systems: "EHR / HIMS",
    title: "Hospital & Clinic Management",
    desc: "Eliminate paper charts and waiting-room bottlenecks with connected Electronic Health Records and Hospital Information Systems.",
    deliverables: [
      "EHR / HIMS (Hospital Information System)",
      "Patient intake, scheduling & clinical queues",
      "Lab results, pharmacy & ward management",
      "Insurance claims & billing automation",
    ],
    topic: "Custom Web or Mobile App",
  },
  {
    id: "retail",
    category: "RETAIL · POS",
    systems: "POS / Omnichannel",
    title: "Point of Sale & Commerce",
    desc: "Fast, offline-capable checkout that keeps in-store counters, warehouses, and online storefronts in sync.",
    deliverables: [
      "POS (Point of Sale) for retail & dining",
      "Barcode scanning & low-stock alerts",
      "Supplier reordering & branch transfers",
      "Customer loyalty & digital receipts",
    ],
    topic: "Custom Web or Mobile App",
  },
  {
    id: "logistics",
    category: "LOGISTICS · SCM",
    systems: "SCM / Fleet Tracking",
    title: "Supply Chain & Fleet Operations",
    desc: "Coordinate suppliers, warehouses, drivers, and deliveries in real time with end-to-end Supply Chain Management.",
    deliverables: [
      "SCM (Supply Chain Management) & dispatch",
      "Warehouse stock, procurement & route optimization",
      "Driver mobile app with proof of delivery",
      "Automated vendor & customer ETA alerts",
    ],
    topic: "Workflow & Process Automation",
  },
  {
    id: "agriculture",
    category: "AGRICULTURE · AGRITECH",
    systems: "Farm Ops / Supply Chain",
    title: "Agriculture & Food Systems",
    desc: "Bring clarity from field to market — track harvests, input costs, cooperative payouts, and cold-chain transit.",
    deliverables: [
      "Crop, livestock & yield tracking",
      "Farmer cooperative & instant payout ledgers",
      "Cold-chain & warehouse batch traceability",
      "Offline-first mobile apps for field teams",
    ],
    topic: "Workflow & Process Automation",
  },
  {
    id: "tourism",
    category: "TOURISM · HOSPITALITY",
    systems: "PMS / Booking Engines",
    title: "Tourism, Hotels & Travel",
    desc: "Turn bookings, room inventory, and guest experiences into a seamless journey from discovery to checkout.",
    deliverables: [
      "Property & lodge management (PMS)",
      "Direct tour & itinerary booking engines",
      "Dynamic seasonal pricing & channel sync",
      "Contactless check-in & guest concierge",
    ],
    topic: "Product Design & MVP",
  },
  {
    id: "education",
    category: "EDUCATION · LMS",
    systems: "Campus Ops / Learning",
    title: "Education & Institutions",
    desc: "Give administrators, teachers, students, and parents one calm place for learning, fees, and records.",
    deliverables: [
      "Student information & admissions portals",
      "Automated fee collection & receipts",
      "Digital classrooms, attendance & grading",
      "Parent-teacher messaging & alerts",
    ],
    topic: "Custom Web or Mobile App",
  },
  {
    id: "realestate",
    category: "REAL ESTATE · PROPTECH",
    systems: "Leasing / Property Ops",
    title: "Property & Asset Management",
    desc: "Automate rent collection, lease renewals, and maintenance requests across residential and commercial portfolios.",
    deliverables: [
      "Tenant portals & automated rent billing",
      "Maintenance ticket routing & vendor logs",
      "Digital lease signing & renewal alerts",
      "Occupancy & yield analytics",
    ],
    topic: "Workflow & Process Automation",
  },
  {
    id: "websites",
    category: "WEB · DIGITAL PRESENCE",
    systems: "Websites / E-Commerce / CMS",
    title: "Websites & Brand Experiences",
    desc: "Fast, memorable websites and online storefronts crafted to convert visitors and grow your business.",
    deliverables: [
      "Custom company & marketing websites",
      "High-converting product landing pages",
      "E-commerce storefronts & checkout flows",
      "Headless CMS, SEO & analytics setup",
    ],
    topic: "Custom Web or Mobile App",
  },
  {
    id: "custom",
    category: "BESPOKE · ANY FIELD",
    systems: "APIs / Modernization",
    title: "Custom Systems",
    desc: "Have a niche workflow, legacy system, or new product idea? We design and engineer custom software from scratch.",
    deliverables: [
      "Legacy software modernization",
      "Custom APIs, webhooks & data bridges",
      "AI-assisted document & data pipelines",
      "Dedicated product & engineering squads",
    ],
    topic: "Dedicated Engineering Team",
  },
]

const FILTERS = [
  { label: "All Fields", value: "all" },
  { label: "Business & Finance", values: ["business", "finance", "retail", "websites"] },
  { label: "Health & Edu", values: ["healthcare", "education"] },
  { label: "Agri & Supply Chain", values: ["agriculture", "logistics"] },
  { label: "Tourism & Property", values: ["tourism", "realestate"] },
] as const

export default function SolutionsPage() {
  const [projectModalOpen, setProjectModalOpen] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState("")
  const [activeFilter, setActiveFilter] = useState<string>("All Fields")

  const openModalWithTopic = (topic = "") => {
    setSelectedTopic(topic)
    setProjectModalOpen(true)
  }

  const currentFilterObj = FILTERS.find((f) => f.label === activeFilter)
  const visibleSolutions =
    !currentFilterObj || "value" in currentFilterObj
      ? SOLUTIONS
      : SOLUTIONS.filter((s) => (currentFilterObj.values as readonly string[]).includes(s.id))

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav onStartProject={() => openModalWithTopic("")} />

      <StartProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        defaultTopic={selectedTopic}
      />

      {/* ── HERO HEADER ───────────────────────────────────────────────────── */}
      <section className="pt-36 pb-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <PixelIcon type="agents" size={40} />
          <div className="mt-4"><Tag>SOLUTIONS</Tag></div>
          <h1
            className="mt-5 text-5xl sm:text-6xl md:text-7xl font-light text-[#111] leading-[1.02] tracking-tight max-w-4xl"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Technology built for<br />every industry.
          </h1>
          <p className="mt-6 text-base text-black/45 leading-relaxed max-w-xl">
            From hospitals, farms, and retail counters to tourism, logistics, and enterprise operations — if a process slows people down, White Labs builds the software that simplifies it.
          </p>
        </div>
      </section>

      {/* ── INDUSTRY SOLUTIONS GRID ───────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <Tag>FIELDS WE SERVE</Tag>
              <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
                {"Every problem solved\nwith the right software."}
              </RevealText>
            </div>

            {/* Domain filter pills */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const active = activeFilter === f.label
                return (
                  <button
                    key={f.label}
                    type="button"
                    onClick={() => setActiveFilter(f.label)}
                    className={`px-3.5 py-2 rounded-xl text-[11px] tracking-wide transition-all duration-200 cursor-pointer ${active
                        ? "bg-[#111] text-white"
                        : "border border-black/10 bg-white/60 text-black/55 hover:text-black hover:border-black/20"
                      }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {visibleSolutions.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-black/[0.07] bg-white p-8 flex flex-col justify-between hover:border-black/[0.15] hover:bg-[#fafaf8] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-pixel text-[10px] tracking-widest text-black/40">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-black/30">
                      {item.systems}
                    </span>
                  </div>
                  <h3 className="text-2xl font-light mb-3">{item.title}</h3>
                  <p className="text-sm text-black/45 leading-relaxed mb-6">{item.desc}</p>
                  <ul className="space-y-2.5 mb-8">
                    {item.deliverables.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm text-black/60">
                        <div className="w-1 h-1 rounded-full bg-black/25 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openModalWithTopic(item.topic)}
                  className="w-full py-3 rounded-xl border border-black/10 text-black/60 hover:border-black/25 hover:text-black hover:bg-black/[0.04] text-xs tracking-widest uppercase transition-all cursor-pointer"
                >
                  Build This Solution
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
              Don&apos;t see your field?<br />Let&apos;s build for it.
            </h2>
            <p className="text-sm text-black/45 leading-relaxed mb-10">
              Whether it&apos;s an HMS, ERP, POS, or a completely custom platform — tell us what slows your team down and we&apos;ll engineer the solution.
            </p>
            <button
              type="button"
              onClick={() => openModalWithTopic("")}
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
                { label: "Approach", href: "/#platform" },
                { label: "Solutions", href: "/solutions" },
                { label: "Process", href: "/#workflow" },
                { label: "Ecosystem", href: "/#integrations" },
                { label: "Live", href: "/#live" },
                { label: "Projects", href: "/#projects" },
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
                { label: "Terms", href: "#" },
                { label: "Docs", href: "#" },
                { label: "GitHub", href: "#" },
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
