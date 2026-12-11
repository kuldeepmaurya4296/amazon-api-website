"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BarChart3,
  Boxes,
  Check,
  ChevronDown,
  Clock,
  DollarSign,
  LayoutList,
  Megaphone,
  Package,
  Plug,
  RefreshCw,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { BrandMark, MarketingFooter, MarketingHeader } from "./components/marketing-shell";
import { LandingLowerSections } from "./components/landing-lower-sections";

interface JourneyStep {
  num: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  scoreLabel: string;
  statusText: string;
  progress: number;
  rows: { label: string; delta: string; up: boolean }[];
  ctaLabel: string;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: "01",
    badge: "01 · LISTINGS",
    title: "Listings",
    description:
      "Not sure how to make your products show up when shoppers search? Fakhri helps you find the right words, check how your listings look, and improve them, so more people find and click on your products.",
    href: "/solutions",
    scoreLabel: "LISTING SCORE · SAMPLE",
    statusText: "Improving",
    progress: 72,
    rows: [
      { label: "Keyword one", delta: "rank", up: true },
      { label: "Keyword two", delta: "rank", up: true },
      { label: "Keyword three", delta: "rank", up: false },
    ],
    ctaLabel: "Publish to Amazon",
  },
  {
    num: "02",
    badge: "02 · PPC & ADS",
    title: "PPC & Ads",
    description:
      "Stop wasting ad spend on non-converting search terms. Fakhri surfaces bid recommendations, dayparting schedules, and ACOS trends in one clean control center.",
    href: "/solutions",
    scoreLabel: "CAMPAIGN ACOS · SAMPLE",
    statusText: "Optimizing",
    progress: 81,
    rows: [
      { label: "Exact Match · Main SKU", delta: "-4.2% ACOS", up: true },
      { label: "Sponsored Brands Video", delta: "+18% ROAS", up: true },
      { label: "Broad Discovery Set", delta: "+2.1% ACOS", up: false },
    ],
    ctaLabel: "Apply Bid Rules",
  },
  {
    num: "03",
    badge: "03 · INVENTORY",
    title: "Inventory",
    description:
      "Prevent costly stockouts before they hit your Best Seller Rank. Track FBA days of cover, inbound shipments, and restock alerts across every marketplace.",
    href: "/dashboard",
    scoreLabel: "STOCK HEALTH · SAMPLE",
    statusText: "In Stock",
    progress: 86,
    rows: [
      { label: "Ceramic Mug · 42d cover", delta: "Healthy", up: true },
      { label: "Linen Cushion · 64d cover", delta: "Healthy", up: true },
      { label: "Desk Organizer · 6d cover", delta: "Restock", up: false },
    ],
    ctaLabel: "Create Restock Plan",
  },
  {
    num: "04",
    badge: "04 · PROFIT & LOSS",
    title: "Profit & Loss",
    description:
      "Know your real net margin per ASIN after FBA fees, ad spend, storage, returns, and COGS—updated continuously without messy spreadsheet formulas.",
    href: "/dashboard",
    scoreLabel: "NET MARGIN · SAMPLE",
    statusText: "Profitable",
    progress: 78,
    rows: [
      { label: "Gross Marketplace Sales", delta: "$24,680", up: true },
      { label: "Net Profit After Ads", delta: "+12.8%", up: true },
      { label: "Refund Rate", delta: "1.9%", up: false },
    ],
    ctaLabel: "Open P&L Report",
  },
  {
    num: "05",
    badge: "05 · REIMBURSEMENTS",
    title: "Reimbursements",
    description:
      "Recover lost revenue from damaged warehouse units, missing inbound inventory, and fee overcharges with audit-ready reimbursement cases.",
    href: "/solutions",
    scoreLabel: "RECOVERY TRACKER · SAMPLE",
    statusText: "Cases Ready",
    progress: 90,
    rows: [
      { label: "Lost Inbound Units", delta: "$1,420", up: true },
      { label: "Warehouse Damaged", delta: "$860", up: true },
      { label: "Window Expiring Soon", delta: "3 claims", up: false },
    ],
    ctaLabel: "Review Claims",
  },
];

const FAQS = [
  {
    question: "Is Fakhri connected to Amazon and Walmart already?",
    answer:
      "The public website and interactive workspace preview are ready to explore. Live Amazon SP-API and Walmart Seller Center connections activate once your store authorization is completed.",
  },
  {
    question: "How does Clara AI help inside Fakhri?",
    answer:
      "Clara monitors your listings, ad efficiency, inventory runway, and reimbursement windows continuously, highlighting high-impact actions and explaining why metrics changed.",
  },
  {
    question: "Will Fakhri ever ask for my Amazon password?",
    answer:
      "Never. Store connections use official OAuth / Selling Partner API authorization flows so you stay in full control of account permissions.",
  },
  {
    question: "Can agencies manage multiple seller accounts from one login?",
    answer:
      "Yes. Fakhri is designed for both single-brand sellers and multi-account agencies managing dozens of Amazon and Walmart storefronts side by side.",
  },
];

export default function Home() {
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeOrbit, setActiveOrbit] = useState<string>("Clara");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeStep = JOURNEY_STEPS[activeJourneyIdx] ?? JOURNEY_STEPS[0];

  return (
    <main className="min-h-screen bg-white text-[#0c1d52]">
      <MarketingHeader />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f055_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f055_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_40%,#000_55%,transparent_100%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-12 pb-24 sm:px-8 lg:grid-cols-12 lg:pt-16 lg:pb-28">
          {/* Hero Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase">
              <span className="size-2 rounded-full bg-[#ef533e]" />
              AMAZON &amp; WALMART SELLER SOFTWARE
            </div>

            <h1 className="mt-6 font-[family-name:var(--font-bricolage)] text-4xl leading-[1.08] font-light tracking-tight text-[#0c1d52] sm:text-5xl lg:text-[60px]">
              Run your Amazon and
              <br />
              Walmart Business{" "}
              <span className="font-semibold text-[#ef533e]">with AI.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Fakhri makes managing your business easier by bringing listings, ads, inventory,
              profits, reimbursements, and more into one platform. Clara, your AI go-to buddy inside
              Fakhri, takes it further—she watches your performance, spots opportunities, and shows
              you exactly what to fix. With Fakhri MCP, extend these capabilities to Claude,
              ChatGPT, and other compatible AI tools.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#0c1d52] px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-[#13296e]"
              >
                Start Free Trial
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-7 text-sm font-semibold text-[#0c1d52] transition hover:border-slate-400 hover:bg-slate-50"
              >
                Book a Demo
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm text-slate-600">
              <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span>Rated 4.9/5 on Capterra · Amazon SP-API &amp; Walmart certified partner</span>
            </div>
          </div>

          {/* Hero Right Orbital AI Hub */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="orbit-stage relative aspect-square w-full max-w-[460px]">
              {/* Center Hub Circle */}
              <div className="animate-hub-pulse absolute top-1/2 left-1/2 z-20 flex size-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-slate-100 bg-white sm:size-40">
                <div className="flex items-center gap-2">
                  <BrandMark />
                </div>
                <span className="mt-2 font-[family-name:var(--font-bricolage)] text-base font-bold tracking-tight text-[#0c1d52] sm:text-lg">
                  Fakhri<span className="text-[#ef533e]">Metrics</span>
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-slate-400">
                  {activeOrbit} active
                </span>
              </div>

              {/* Inner Orbit Ring (28s CW) — Profit & Loss (0°), Listings (180°) */}
              <div
                aria-hidden="false"
                className="orbit-cw-28 pointer-events-none absolute inset-[21%] z-10 rounded-full border border-dashed border-slate-300/80"
              >
                {[
                  {
                    deg: 0,
                    label: "Profit & Loss",
                    orbitName: "Profit & Loss",
                    iconBg: "bg-emerald-600",
                    icon: <BarChart3 size={11} />,
                  },
                  {
                    deg: 180,
                    label: "Listings",
                    orbitName: "Listings",
                    iconBg: "bg-[#0c1d52]",
                    icon: <LayoutList size={11} />,
                  },
                ].map((node) => (
                  <div
                    key={node.label}
                    className="pointer-events-none absolute inset-0"
                    style={{ transform: `rotate(${node.deg}deg)` }}
                  >
                    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div style={{ transform: `rotate(${-node.deg}deg)` }}>
                        <div className="orbit-ccw-28">
                          <button
                            type="button"
                            onClick={() => setActiveOrbit(node.orbitName)}
                            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#0c1d52] shadow-md transition hover:scale-105"
                          >
                            <span
                              className={`flex size-5 shrink-0 items-center justify-center rounded-full text-white ${node.iconBg}`}
                            >
                              {node.icon}
                            </span>
                            <span>{node.label}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Middle Orbit Ring (36s CCW) — Reimbursements (55°), PPC & Ads (175°), Inventory (295°) */}
              <div
                aria-hidden="false"
                className="orbit-ccw-36 pointer-events-none absolute inset-[10%] z-10 rounded-full border border-dashed border-slate-300/75"
              >
                {[
                  {
                    deg: 55,
                    label: "Reimbursements",
                    orbitName: "Reimbursements",
                    iconBg: "bg-amber-500",
                    icon: <DollarSign size={11} />,
                  },
                  {
                    deg: 175,
                    label: "PPC & Ads",
                    orbitName: "PPC & Ads",
                    iconBg: "bg-[#ef533e]",
                    icon: <Megaphone size={11} />,
                  },
                  {
                    deg: 295,
                    label: "Inventory",
                    orbitName: "Inventory",
                    iconBg: "bg-sky-500",
                    icon: <Boxes size={11} />,
                  },
                ].map((node) => (
                  <div
                    key={node.label}
                    className="pointer-events-none absolute inset-0"
                    style={{ transform: `rotate(${node.deg}deg)` }}
                  >
                    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div style={{ transform: `rotate(${-node.deg}deg)` }}>
                        <div className="orbit-cw-36">
                          <button
                            type="button"
                            onClick={() => setActiveOrbit(node.orbitName)}
                            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#0c1d52] shadow-md transition hover:scale-105"
                          >
                            <span
                              className={`flex size-5 shrink-0 items-center justify-center rounded-full text-white ${node.iconBg}`}
                            >
                              {node.icon}
                            </span>
                            <span>{node.label}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Outer Orbit Ring (44s CW) — Clara (35°), Account Management (130°), Fakhri MCP (235°) */}
              <div
                aria-hidden="false"
                className="orbit-cw-44 pointer-events-none absolute inset-[1%] z-10 rounded-full border border-dashed border-slate-300/75"
              >
                {/* Clara */}
                <div className="pointer-events-none absolute inset-0" style={{ transform: "rotate(35deg)" }}>
                  <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div style={{ transform: "rotate(-35deg)" }}>
                      <div className="orbit-ccw-44">
                        <button
                          type="button"
                          onClick={() => setActiveOrbit("Clara AI")}
                          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#5b25d4] px-4 py-2 text-xs font-semibold whitespace-nowrap !text-white shadow-lg transition hover:scale-105"
                        >
                          <Sparkles size={13} />
                          <span>Clara</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Account Management */}
                <div className="pointer-events-none absolute inset-0" style={{ transform: "rotate(130deg)" }}>
                  <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div style={{ transform: "rotate(-130deg)" }}>
                      <div className="orbit-ccw-44">
                        <button
                          type="button"
                          onClick={() => setActiveOrbit("Account Management")}
                          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#0c1d52] shadow-md transition hover:scale-105"
                        >
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                            <Users size={11} />
                          </span>
                          <span>Account Management</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fakhri MCP */}
                <div className="pointer-events-none absolute inset-0" style={{ transform: "rotate(235deg)" }}>
                  <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div style={{ transform: "rotate(-235deg)" }}>
                      <div className="orbit-ccw-44">
                        <button
                          type="button"
                          onClick={() => setActiveOrbit("Fakhri MCP")}
                          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#ef533e] px-4 py-2 text-xs font-semibold whitespace-nowrap !text-white shadow-lg transition hover:scale-105"
                        >
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                            <Plug size={11} />
                          </span>
                          <span>Fakhri MCP</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING METRICS BAR + TRUSTED BY + AUTHORISED BY */}
      <section className="relative bg-white pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="-mt-12 grid grid-cols-2 divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_45px_rgba(12,29,82,0.08)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { label: "Revenue managed", value: "$30B+" },
              { label: "Orders processed", value: "800M+" },
              { label: "Seller accounts connected", value: "2000+" },
              { label: "Average recovery", value: "$33K+" },
            ].map((stat) => (
              <div key={stat.label} className="px-7 py-6">
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="mt-1.5 font-[family-name:var(--font-bricolage)] text-3xl font-bold tracking-tight text-[#0c1d52] sm:text-4xl">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <h2 className="text-xl font-semibold text-[#0c1d52] sm:text-2xl">
              Trusted by 2,500+ Amazon and Walmart sellers and agencies
            </h2>
            <p className="mt-6 text-xs font-bold tracking-widest text-slate-400 uppercase">
              AUTHORISED BY:
            </p>

            <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="animate-marquee items-center gap-4 py-1">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 items-center gap-4">
                    {[
                      { title: "Amazon", sub: "Software Partner", accent: "text-slate-700" },
                      { title: "Walmart", sub: "Connect", accent: "text-[#0071ce]" },
                      { title: "Walmart", sub: "Marketplace", accent: "text-[#0071ce]" },
                      { title: "amazon", sub: "selling partner appstore", accent: "text-slate-900" },
                      { title: "amazon ads", sub: "Verified partner", accent: "text-emerald-700" },
                      { title: "aws", sub: "partner network", accent: "text-amber-600" },
                    ].map((partner) => (
                      <div
                        key={`${dup}-${partner.title}-${partner.sub}`}
                        className="flex h-20 w-52 shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-5 text-center shadow-xs transition hover:border-slate-300"
                      >
                        <span className={`text-sm font-bold ${partner.accent}`}>{partner.title}</span>
                        <span className="mt-0.5 text-xs text-slate-500">{partner.sub}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AUTHORIZED SERVICE PROVIDER + PROOFS + FEATURED ON */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
            Authorized Service Provider
          </h2>

          <div className="mt-10 flex flex-wrap items-start justify-center gap-12 sm:gap-20">
            {/* Amazon Badge */}
            <div className="flex flex-col items-center">
              <div className="relative flex size-44 items-center justify-center p-2.5">
                <span
                  aria-hidden="true"
                  className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#0f172a]"
                />
                <div className="relative flex size-full flex-col items-center justify-center rounded-full bg-[#131921] text-white shadow-md">
                  <span className="font-[family-name:var(--font-bricolage)] text-2xl font-bold tracking-tight">
                    amazon
                  </span>
                  <svg viewBox="0 0 80 18" className="mt-0.5 h-3 w-16" aria-hidden="true">
                    <path
                      d="M8 5 C26 16, 54 16, 70 4"
                      fill="none"
                      stroke="#ff9900"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M64 2 L72 4 L67 11"
                      fill="none"
                      stroke="#ff9900"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold text-[#0c1d52]">Amazon Seller Central</p>
              <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[#0c1d52]">
                <span>Amazon Vendor Central</span>
                <span className="rounded bg-[#ef533e] px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                  NEW
                </span>
              </div>
            </div>

            {/* Walmart Badge */}
            {/* <div className="flex flex-col items-center">
              <div className="relative flex size-36 items-center justify-center p-2">
                <span
                  aria-hidden="true"
                  className="animate-spin-reverse-slow pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#1d5bd6]"
                />
                <div className="relative flex size-full items-center justify-center gap-1.5 rounded-full bg-[#1d5bd6] text-white shadow-md">
                  <span className="font-[family-name:var(--font-bricolage)] text-lg font-bold tracking-tight">
                    Walmart
                  </span>
                  <Sparkles size={18} className="text-[#ffc220]" />
                </div>
              </div>
              <p className="mt-4 text-xs font-semibold text-[#0c1d52]">Walmart Seller Central</p>
            </div> */}
          </div>
        </div>

        {/* Proofs, Not promises + Featured On */}
        <div className="mt-14 border-t border-slate-100 pt-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-xl font-semibold text-[#0c1d52]">Proofs, Not promises</p>
            <h3 className="mt-6 text-center text-lg font-semibold text-[#0c1d52]">Featured On</h3>
            <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="animate-marquee items-center gap-10 py-1.5">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 items-center gap-10 sm:gap-14">
                    {[
                      { name: "SGN", cls: "bg-slate-950 text-emerald-400 px-3.5 py-1.5 rounded font-black tracking-wider" },
                      { name: "amazon smbhav SUMMIT", cls: "text-slate-700 font-semibold" },
                      { name: "Walmart LET'S GROW!", cls: "bg-[#0071ce] text-[#ffc220] px-3.5 py-1.5 rounded font-bold" },
                      { name: "amazon Startup", cls: "bg-amber-900 text-amber-300 px-3 py-1.5 rounded font-bold" },
                      { name: "CRUXFINDER", cls: "text-[#ef533e] font-bold tracking-tight" },
                      { name: "E-CRUSHING ECOMMERCE EVENT", cls: "text-slate-800 font-semibold" },
                      { name: "ECOM INDIA SUMMIT", cls: "text-slate-600 font-semibold" },
                      { name: "EUROPEAN CONFERENCE", cls: "text-orange-600 font-bold" },
                    ].map((item) => (
                      <span key={`${dup}-${item.name}`} className={`whitespace-nowrap text-sm ${item.cls}`}>
                        {item.name}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROBLEM / PAIN SECTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left Sticky Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-8">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl leading-tight font-semibold tracking-tight text-[#0c1d52] sm:text-4xl lg:text-[42px]">
                Running marketplace accounts is a full-time job. Nobody can watch everything.
              </h2>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-6 shadow-xs">
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  Manage more. Miss nothing.{" "}
                  <strong className="font-semibold text-[#0c1d52] underline decoration-[#ef533e] decoration-2 underline-offset-4">
                    That is why we built Fakhri.
                  </strong>
                </p>
              </div>
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="space-y-6 lg:col-span-7">
            {/* Card 1: Scattered data */}
            <article className="grid items-center gap-7 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(12,29,82,0.06)] sm:grid-cols-12 sm:p-8">
              <div className="relative flex flex-col items-center justify-center rounded-xl bg-slate-50 p-5 sm:col-span-6">
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex-1 rounded-lg border border-slate-200 bg-white p-3 shadow-xs">
                    <p className="text-xs font-semibold text-slate-400">Ads</p>
                    <div className="mt-2 flex items-end gap-1.5">
                      <span className="h-4 w-3 rounded-xs bg-indigo-200" />
                      <span className="h-7 w-3 rounded-xs bg-[#0c1d52]" />
                      <span className="h-5 w-3 rounded-xs bg-indigo-300" />
                    </div>
                  </div>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#ef533e] text-xs font-bold text-white shadow">
                    ≠
                  </span>
                  <div className="flex-1 rounded-lg border border-slate-200 bg-white p-2.5 shadow-xs">
                    <p className="text-[10px] font-semibold text-slate-400">Inventory</p>
                    <div className="mt-2 space-y-1.5">
                      <span className="block h-1.5 w-full rounded bg-emerald-500" />
                      <span className="block h-1.5 w-3/4 rounded bg-amber-400" />
                      <span className="block h-1.5 w-1/2 rounded bg-rose-400" />
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 w-4/5 rounded-lg border border-slate-200 bg-white p-2.5 shadow-xs">
                  <p className="text-[10px] font-semibold text-slate-400">Spreadsheet</p>
                  <div className="mt-1.5 grid grid-cols-4 gap-1">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <span key={i} className="h-2 rounded-xs bg-slate-100" />
                    ))}
                  </div>
                </div>
                <span className="mt-3 rounded-full bg-rose-50 px-3 py-1 text-[10px] font-semibold text-[#ef533e]">
                  Client report: hours to build
                </span>
              </div>
              <div className="space-y-2.5 sm:col-span-6">
                <h3 className="text-xl font-bold text-[#0c1d52]">Scattered data</h3>
                <p className="text-base leading-relaxed text-slate-600">
                  Ads in one tool. Inventory in another. Reporting in a spreadsheet. Every number
                  disagrees, and every client report takes hours.
                </p>
              </div>
            </article>

            {/* Card 2: Manual work */}
            <article className="grid items-center gap-7 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(12,29,82,0.06)] sm:grid-cols-12 sm:p-8">
              <div className="rounded-xl bg-slate-50 p-4 sm:col-span-6">
                <div className="mb-2 flex items-center justify-end gap-2.5 pr-1">
                  {["bg-[#0c1d52]", "bg-[#ef533e]", "bg-sky-400", "bg-amber-400", "bg-purple-500", "bg-emerald-500"].map(
                    (c, idx) => (
                      <span key={idx} className={`size-2.5 rounded-full ${c}`} />
                    ),
                  )}
                </div>
                <div className="space-y-1.5 text-[10px] font-medium text-slate-500">
                  {[
                    { name: "Bids", done: 2 },
                    { name: "Restock", done: 1 },
                    { name: "Listings", done: 3 },
                    { name: "Claims", done: 1 },
                  ].map((row) => (
                    <div key={row.name} className="flex items-center justify-between gap-2">
                      <span className="w-12 truncate">{row.name}</span>
                      <div className="flex gap-1">
                        {Array.from({ length: 6 }).map((_, col) => (
                          <span
                            key={col}
                            className={`flex size-4 items-center justify-center rounded-xs border ${
                              col < row.done
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-200 bg-white"
                            }`}
                          >
                            {col < row.done ? <Check size={9} /> : null}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-slate-400">
                  <RefreshCw size={12} />
                  <Users size={12} />
                </div>
              </div>
              <div className="space-y-2.5 sm:col-span-6">
                <h3 className="text-xl font-bold text-[#0c1d52]">Manual work</h3>
                <p className="text-base leading-relaxed text-slate-600">
                  Bid changes, restock checks, listing updates, reimbursement claims. Same tasks,
                  account after account. Growth means hiring more people.
                </p>
              </div>
            </article>

            {/* Card 3: Missed signals */}
            <article className="grid items-center gap-7 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(12,29,82,0.06)] sm:grid-cols-12 sm:p-8">
              <div className="space-y-2 rounded-xl bg-slate-50 p-4 sm:col-span-6">
                {[
                  { icon: Package, text: "A stockout starts", pad: "mr-6" },
                  { icon: Megaphone, text: "A campaign overspends", pad: "ml-3 mr-3" },
                  { icon: Clock, text: "A reimbursement window closes", pad: "ml-6" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.text}
                      className={`flex items-center justify-between rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-[11px] font-medium text-slate-600 shadow-xs ${item.pad}`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon size={12} className="text-amber-500" />
                        <span>{item.text}</span>
                      </span>
                      <span className="size-1.5 rounded-full bg-amber-400" />
                    </div>
                  );
                })}
                <div className="ml-6 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] font-semibold text-[#ef533e]">
                  <AlertCircle size={13} />
                  <span>Cost already booked</span>
                </div>
              </div>
              <div className="space-y-2.5 sm:col-span-6">
                <h3 className="text-xl font-bold text-[#0c1d52]">Missed signals</h3>
                <p className="text-base leading-relaxed text-slate-600">
                  A stockout starts. A campaign overspends. A reimbursement window closes. By the
                  time you notice, the cost is already booked.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE "YOUR ENTIRE SELLER JOURNEY. ONE LOGIN." */}
      <section className="border-t border-slate-100 bg-slate-50/50 py-20 sm:py-24" id="how-it-works">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold tracking-tight text-[#0c1d52] sm:text-4xl lg:col-span-7 lg:text-[42px]">
              Your Entire Seller Journey. One Login.
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg lg:col-span-5">
              From your first product listing to your last dollar of profit, Fakhri covers every
              step of selling on Amazon and Walmart.
            </p>
          </div>

          {/* Step Selector Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Seller journey steps">
            {JOURNEY_STEPS.map((step, idx) => {
              const active = idx === activeJourneyIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "border-[#0c1d52] bg-[#0c1d52] text-white shadow-xs"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0c1d52]"
                  }`}
                >
                  <span className={active ? "text-[#ef533e]" : "text-slate-400"}>{step.num}</span>
                  <span>{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* Main Showcase Card */}
          <div
            key={activeStep.num}
            className="animate-slide-panel mt-6 grid items-center gap-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_50px_rgba(12,29,82,0.07)] sm:p-10 lg:grid-cols-12"
          >
            {/* Left Interactive Mockup */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_8px_28px_rgba(12,29,82,0.06)] lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {activeStep.scoreLabel}
                </span>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                  {activeStep.statusText}
                </span>
              </div>

              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#5b6c9d] transition-all duration-300"
                  style={{ width: `${activeStep.progress}%` }}
                />
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {activeStep.rows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 text-sm">
                    <span className="font-medium text-slate-600">{row.label}</span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        row.up ? "text-sky-600" : "text-[#ef533e]"
                      }`}
                    >
                      {row.up ? <ArrowUp size={13} /> : <ArrowDown size={13} />}
                      <span>{row.delta}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center rounded-lg bg-[#5b6c9d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#495885]"
                >
                  {activeStep.ctaLabel}
                </Link>
              </div>
            </div>

            {/* Right Narrative */}
            <div className="space-y-5 lg:col-span-6 lg:pl-6">
              <div className="font-[family-name:var(--font-bricolage)] text-6xl font-light tracking-tight">
                <span className="text-[#4a5c8a]">{activeStep.num.slice(0, 1)}</span>
                <span className="font-medium text-[#ef533e]">{activeStep.num.slice(1)}</span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase">
                <span className="size-2 rounded-full bg-[#ef533e]" />
                {activeStep.badge}
              </div>

              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{activeStep.description}</p>

              <div className="pt-1">
                <Link
                  href={activeStep.href}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-[#0c1d52] shadow-2xs transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Know more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LandingLowerSections />

      {/* 6. FAQ + CTA */}
      <section className="bg-white py-20" id="faq">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-bold tracking-widest text-[#ef533e] uppercase">FAQ</p>
            <h2 className="mt-2 font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3.5">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.question} className="rounded-2xl border border-slate-200/80 bg-white">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#0c1d52] sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open ? (
                    <div className="border-t border-slate-100 px-6 py-4 text-base leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <MarketingFooter />

      {/* Floating Scroll-to-Top Progress Ring Button */}
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-5 left-5 z-40 flex size-11 items-center justify-center rounded-full bg-white text-[#ef533e] shadow-lg ring-1 ring-slate-200 transition hover:scale-105"
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" fill="none" stroke="#e2e8f0" strokeWidth="2.5" />
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="#ef533e"
            strokeWidth="2.5"
            strokeDasharray={119.38}
            strokeDashoffset={119.38 - (119.38 * scrollPct) / 100}
            strokeLinecap="round"
          />
        </svg>
        <ArrowUp size={16} className="relative" />
      </button>
    </main>
  );
}
