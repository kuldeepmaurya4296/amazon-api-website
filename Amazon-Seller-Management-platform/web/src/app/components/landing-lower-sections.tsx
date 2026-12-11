"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Cpu,
  DollarSign,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

type BriefingItem = {
  id: string;
  dotColor: string;
  text: string;
};

const BRIEFING_ITEMS: BriefingItem[] = [
  {
    id: "sku-margin",
    dotColor: "bg-[#ef533e]",
    text: "Top SKU margin dropped 4 points after FBA fee increase. Campaign pause recommended.",
  },
  {
    id: "ppc-acos",
    dotColor: "bg-amber-400",
    text: "3 PPC campaigns overspending against target ACoS. Bid adjustments ready.",
  },
  {
    id: "restock",
    dotColor: "bg-orange-500",
    text: "2 SKUs stock out in 9 days. Restock orders drafted.",
  },
  {
    id: "reimburse",
    dotColor: "bg-sky-400",
    text: "Reimbursement claims approaching deadlines. Case-ready data prepared.",
  },
];

const CLARA_STEPS = [
  {
    num: "1",
    title: "Understands your goals, builds your plan.",
    body: "Tell Clara your margin target, your growth number, your ACoS ceiling. She maps what needs to happen across ads, inventory, and listings to get there.",
    active: false,
  },
  {
    num: "2",
    title: "Monitors 24/7, flags what matters.",
    body: "Clara watches every account, every metric, every deadline. When something shifts, she tells you what changed, why it matters, and what to do about it.",
    active: false,
  },
  {
    num: "3",
    title: "Spots hidden opportunities.",
    body: "An underperforming keyword with high conversion potential. A reimbursement window about to close. Ad spend that could move to a higher-margin SKU.",
    active: false,
  },
  {
    num: "4",
    title: "Protects your margin.",
    body: "Every recommendation is judged by your contribution margin. Clara tells you to spend less when spending less is the right move.",
    active: false,
  },
  {
    num: "5",
    title: "Acts on your approval.",
    body: 'Bid changes, campaign pauses, listing updates, restock orders, reimbursement claims. Clara prepares the action and waits for your go. No approval, no action.',
    active: true,
  },
];

const COMPARE_ROWS: { label: string; platform: string; mcp: string; clara: string }[] = [
  {
    label: "Live marketplace data & analytics",
    platform: "Full suite",
    mcp: "Direct data access",
    clara: "Always connected",
  },
  {
    label: "Works across all accounts",
    platform: "Dashboard view",
    mcp: "Every workspace",
    clara: "One conversation",
  },
  {
    label: "Natural language Q&A",
    platform: "—",
    mcp: "Inside your AI tool",
    clara: "Built in",
  },
  {
    label: "Daily proactive briefings",
    platform: "Alerts & reports",
    mcp: "On prompt",
    clara: "Every morning",
  },
  {
    label: "Cross-account recommendations",
    platform: "Rule-based",
    mcp: "Prompt-driven",
    clara: "Goal-aware",
  },
  {
    label: "Margin-aware decisions",
    platform: "P&L tracked",
    mcp: "Via prompts",
    clara: "Built into every call",
  },
  {
    label: "Prepares & stages actions",
    platform: "Manual workflows",
    mcp: "Read & draft",
    clara: "One-click Approve",
  },
  {
    label: "Executes on your approval",
    platform: "Click by click",
    mcp: "Supported",
    clara: "Instant execution",
  },
  {
    label: "Setup & learning curve",
    platform: "Minutes",
    mcp: "Copy-paste URL",
    clara: "Zero setup",
  },
];

const BENTO_FEATURES = [
  {
    num: "01",
    title: "Built around profit, not vanity metrics",
    body: "Every screen, alert, and recommendation ties back to real contribution margin after FBA fees, COGS, promos, and ad spend.",
    theme: "light" as const,
  },
  {
    num: "02",
    title: "Clara AI inside every workflow",
    body: "Not a bolted-on chatbot. Clara reads your live P&L, ads, inventory, and claims together and stages actions for your approval.",
    theme: "purple" as const,
  },
  {
    num: "03",
    title: "True multi-marketplace sync",
    body: "Amazon Seller Central, Vendor Central, and Walmart Seller Center unified in one clean model with zero spreadsheet stitching.",
    theme: "light" as const,
  },
  {
    num: "04",
    title: "Reimbursements on auto-pilot",
    body: "Automated audit for lost, damaged, and overcharged FBA inventory. No subscription needed — pay only when we recover.",
    theme: "light" as const,
  },
  {
    num: "05",
    title: "MCP ready for your AI stack",
    body: "Connect Claude, ChatGPT, Cursor, or Perplexity directly to your Fakhri data with scoped permissions.",
    theme: "light" as const,
  },
  {
    num: "06",
    title: "Dayparting & rule-based PPC",
    body: "Hourly bid schedules, wasted-spend suppression, and target ACoS guardrails that protect your margin 24/7.",
    theme: "light" as const,
  },
  {
    num: "07",
    title: "Stockout & restock forecasting",
    body: "Lead-time aware reorder alerts so bestsellers never go dark and overstock fees never eat your cash.",
    theme: "light" as const,
  },
  {
    num: "08",
    title: "Listing quality & rank tracking",
    body: "Keyword movement, suppression alerts, and AI-assisted listing optimization from one workspace.",
    theme: "light" as const,
  },
  {
    num: "09",
    title: "Fast at millions of rows",
    body: "Sub-second filtering across thousands of SKUs, orders, and settlements without browser lag.",
    theme: "light" as const,
  },
  {
    num: "10",
    title: "Agency-ready from day one",
    body: "Switch between 10 or 500 client accounts in one click, with role-based access and white-glove reporting.",
    theme: "coral" as const,
  },
];

const AMAZON_MARKETPLACES = [
  "United States",
  "Canada",
  "Mexico",
  "Brazil",
  "United Kingdom",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Poland",
  "Sweden",
  "Belgium",
  "Turkey",
  "UAE",
  "Saudi Arabia",
  "Egypt",
  "India",
  "Japan",
  "Singapore",
  "Australia",
];

const WALMART_MARKETPLACES = ["United States", "Canada", "Mexico"];

const TESTIMONIALS = [
  {
    quote:
      "Fakhri replaced four separate tools for our agency. Morning briefings from Clara alone save our account managers 12+ hours every week.",
    author: "Rohan Mehta",
    role: "Founder, ScaleCart Agency (48 Brands)",
    platform: "Capterra",
  },
  {
    quote:
      "We recovered $18,400 in FBA lost inventory within the first 45 days without lifting a finger. The profit dashboard is crystal clear.",
    author: "Elena Vance",
    role: "VP E-Commerce, NorthPeak Home",
    platform: "Software Advice",
  },
  {
    quote:
      "Having Amazon and Walmart in one place—and being able to query our SKU margins inside Claude via MCP—completely changed our weekly ops.",
    author: "Marcus Chen",
    role: "Director of Marketplaces, GlowLabs",
    platform: "GetApp",
  },
  {
    quote:
      "Zero learning curve. Clara flagged two campaigns bleeding margin on day one and paused them after a single click from me.",
    author: "Priya Nair",
    role: "7-Figure Private Label Seller",
    platform: "Capterra",
  },
];

function ClaraOrb({ size = "lg" }: { size?: "lg" | "sm" }) {
  const box = size === "lg" ? "size-28 rounded-[28px]" : "size-16 rounded-2xl";
  const face = size === "lg" ? "h-12 w-20 rounded-2xl" : "h-7 w-12 rounded-xl";
  const eye = size === "lg" ? "size-2.5" : "size-1.5";
  const smile = size === "lg" ? "h-2 w-4" : "h-1.5 w-2.5";

  return (
    <div
      className={`relative flex ${box} ${size === "lg" ? "animate-float" : ""} items-center justify-center bg-gradient-to-br from-[#8b5cf6] via-[#6d28d9] to-[#4c1d95] shadow-[0_20px_50px_rgba(109,40,217,0.45)] ring-1 ring-white/25`}
    >
      <div className="absolute -left-1 h-6 w-1.5 rounded-full bg-white/70" />
      <div className={`flex ${face} flex-col items-center justify-center gap-1.5 bg-white shadow-inner`}>
        <div className="flex items-center gap-4">
          <span className={`${eye} rounded-full bg-[#1e1b4b]`} />
          <span className={`${eye} rounded-full bg-[#1e1b4b]`} />
        </div>
        <div className={`${smile} rounded-b-full border-b-2 border-[#1e1b4b]`} />
      </div>
    </div>
  );
}
export function LandingLowerSections() {
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [claimFiled, setClaimFiled] = useState(false);

  const toggleApprove = (id: string) => {
    setApprovedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <>
      {/* 5B. REIMBURSEMENT MANAGEMENT */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left Recovery Card */}
          <div className="relative lg:col-span-6">
            <div className="absolute -top-4 right-6 z-10 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-[#0c1d52] shadow-md">
              <CheckCircle2 size={16} className="text-emerald-600" />
              <span>Reimbursed</span>
              <span className="text-emerald-600">+$1,240</span>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_18px_45px_rgba(12,29,82,0.08)] sm:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Recovered · Sample
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-bricolage)] text-4xl font-bold text-[#0c1d52]">
                    $12,480
                  </p>
                </div>
                <div className="flex items-end gap-1.5 pt-2">
                  {[22, 26, 28, 36, 44, 52].map((h, i) => (
                    <span
                      key={i}
                      className="w-3 rounded-t-sm bg-emerald-500 transition-all"
                      style={{ height: `${h}px`, opacity: 0.35 + i * 0.13 }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3.5">
                <div className="rounded-xl bg-amber-50/80 p-4">
                  <p className="text-xs font-bold tracking-wider text-amber-700 uppercase">Found</p>
                  <p className="mt-1 text-2xl font-bold text-[#0c1d52]">14</p>
                </div>
                <div className="rounded-xl bg-indigo-50/80 p-4">
                  <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">Filed</p>
                  <p className="mt-1 text-2xl font-bold text-[#0c1d52]">{claimFiled ? 10 : 9}</p>
                </div>
                <div className="rounded-xl bg-emerald-50/80 p-4">
                  <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">Reimbursed</p>
                  <p className="mt-1 text-2xl font-bold text-[#0c1d52]">6</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    dot: "bg-[#ef533e]",
                    title: "Lost inventory",
                    meta: "Expires soon",
                    metaTone: "text-[#ef533e]",
                    badge: "Filed",
                    badgeTone: "bg-indigo-50 text-[#0c1d52]",
                  },
                  {
                    dot: "bg-amber-400",
                    title: "Damaged inventory",
                    meta: "Expiring",
                    metaTone: "text-amber-600",
                    badge: "In review",
                    badgeTone: "bg-amber-50 text-amber-700",
                  },
                  {
                    dot: "bg-sky-400",
                    title: "Overcharged fees",
                    meta: "Time left",
                    metaTone: "text-slate-500",
                    badge: "Reimbursed",
                    badgeTone: "bg-emerald-50 text-emerald-700",
                  },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3 text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`size-2.5 rounded-full ${row.dot}`} />
                      <span className="font-semibold text-[#0c1d52]">{row.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`font-medium ${row.metaTone}`}>{row.meta}</span>
                      <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${row.badgeTone}`}>
                        {row.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-slate-400">Case-ready data · Illustrative</span>
                <button
                  type="button"
                  onClick={() => setClaimFiled(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0c1d52] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#172f75]"
                >
                  {claimFiled ? (
                    <>
                      <Check size={13} />
                      Claim Filed
                    </>
                  ) : (
                    "File claim"
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="space-y-5 lg:col-span-6 lg:pl-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase">
              <span className="size-2 rounded-full bg-[#ef533e]" />
              Reimbursement Management
            </span>
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl leading-tight font-semibold text-[#0c1d52] sm:text-4xl lg:text-[42px]">
              Get Back the Money Your Marketplace Owes You
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Amazon and Walmart lose products, damage inventory, and overcharge fees — but they won&apos;t pay
              unless you file a claim. Fakhri finds what you&apos;re owed, files the claims for you, and tracks
              every case until it&apos;s resolved.
            </p>
            <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-5 py-4 text-sm font-semibold text-[#0c1d52] sm:text-base">
              <CheckCircle2 size={20} className="shrink-0 text-emerald-600" />
              <span>No subscription needed. No upfront cost. You pay only when we recover.</span>
            </div>
            <div className="pt-1">
              <Link
                href="/solutions"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-[#0c1d52] shadow-2xs transition hover:border-slate-300 hover:bg-slate-50"
              >
                Know more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLARA AI SPOTLIGHT + MORNING BRIEFING + 5-STEP TIMELINE */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1b0b47] via-[#2b106c] to-[#1a0a42] py-20 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          {/* Top Row: Clara Intro + Bot Orbit */}
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-purple-200 uppercase ring-1 ring-white/15">
                <span className="size-2 rounded-full bg-purple-300" />
                Clara
              </span>
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl leading-tight font-semibold sm:text-4xl lg:text-[42px]">
                Clara: Your AI Go-To Buddy Inside Fakhri
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-purple-100/85 sm:text-lg">
                Fakhri makes managing your business easier, and Clara takes it a step further. Just like a real
                buddy, she gets to know your business, looks out for you, and suggests what to do next. No
                technical knowledge needed, just talk to her in plain English.
              </p>
              <div className="pt-1">
                <Link
                  href="/clara"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-7 text-sm font-semibold text-[#1b0b47] shadow-lg transition hover:bg-purple-50"
                >
                  Talk with Clara
                </Link>
              </div>
            </div>

            {/* Right Clara Orb & Metric Callouts */}
            <div className="relative flex min-h-[300px] items-center justify-center lg:col-span-6">
              <div className="animate-spin-slow pointer-events-none absolute size-64 rounded-full border border-dashed border-white/25" />
              <div className="animate-spin-reverse-slow pointer-events-none absolute size-80 rounded-full border border-dashed border-white/15" />

              <ClaraOrb size="lg" />

              {/* Top Callout */}
              <div className="animate-float-delayed absolute -top-2 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 text-[#0c1d52] shadow-xl">
                <span className="flex size-8 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                  <TrendingUp size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold">
                    Net margin <span className="text-emerald-600">26.2%</span>
                  </p>
                  <p className="text-[10px] text-slate-500">Above your 25% floor</p>
                </div>
              </div>

              {/* Right Callout */}
              <div className="animate-float absolute right-0 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 text-[#0c1d52] shadow-xl sm:right-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-rose-100 text-[#ef533e]">
                  <AlertTriangle size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold">
                    Stock cover <span className="text-[#ef533e]">9 days</span>
                  </p>
                  <p className="text-[10px] text-slate-500">Shipment lands day 21</p>
                </div>
              </div>

              {/* Bottom Callout */}
              <div className="animate-float-delayed absolute -bottom-2 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 text-[#0c1d52] shadow-xl">
                <span className="flex size-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  <DollarSign size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold">
                    Wasted spend <span className="text-emerald-600">-$1,140</span>
                  </p>
                  <p className="text-[10px] text-slate-500">Cut from generic terms</p>
                </div>
              </div>

              <span className="absolute right-4 bottom-8 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-purple-200 uppercase">
                Example Account
              </span>
            </div>
          </div>

          {/* Interactive Morning Briefing Card */}
          <div className="mx-auto mt-16 max-w-5xl rounded-2xl bg-white p-6 text-[#0c1d52] shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <ClaraOrb size="sm" />
                <p className="text-base font-bold text-[#0c1d52] sm:text-lg">Your morning briefing from Clara:</p>
              </div>
              <span className="text-sm font-semibold text-purple-600">
                {approvedIds.length}/{BRIEFING_ITEMS.length} approved
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {BRIEFING_ITEMS.map((item) => {
                const isApproved = approvedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/75 bg-slate-50/50 px-5 py-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3 text-sm font-medium text-slate-700 sm:text-base">
                      <span className={`size-2.5 shrink-0 rounded-full ${item.dotColor}`} />
                      <span>{item.text}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleApprove(item.id)}
                      className={`shrink-0 rounded-lg px-5 py-2 text-sm font-semibold transition ${
                        isApproved
                          ? "bg-emerald-600 text-white"
                          : "bg-[#6d28d9] text-white hover:bg-[#5b21b6]"
                      }`}
                    >
                      {isApproved ? "Approved ✓" : "Approve"}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-purple-50 px-5 py-3 text-sm font-medium text-[#4c1d95]">
              • You say: &ldquo;Pause those campaigns and draft the restock order.&rdquo;{" "}
              <strong className="font-bold">Done.</strong>
            </div>
          </div>

          {/* 5-Step Horizontal Timeline */}
          <div className="mt-16 border-t border-white/15 pt-12">
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
              {CLARA_STEPS.map((step) => (
                <div key={step.num} className="space-y-3.5">
                  <div
                    className={`inline-flex size-10 items-center justify-center rounded-full text-sm font-bold ${
                      step.active
                        ? "bg-white text-[#1b0b47] shadow-md"
                        : "border border-white/30 bg-white/10 text-white"
                    }`}
                  >
                    {step.num}
                  </div>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-purple-100/80">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAKHRI MCP */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase">
              <span className="size-2 rounded-full bg-[#ef533e]" />
              Fakhri MCP
            </span>
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl leading-tight font-semibold text-[#0c1d52] sm:text-4xl lg:text-[42px]">
              All of Fakhri and Clara, Now Inside Your AI Tools
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Connect Claude, ChatGPT, Cursor, or Perplexity directly to your live Seller Central and Walmart data
              using Model Context Protocol (MCP). No CSV exports, no stale screenshots.
            </p>
            <ul className="space-y-3 pt-1 text-base text-slate-700">
              {[
                "Works natively inside Claude, ChatGPT, Cursor & Perplexity",
                "Real-time SKU margins, PPC spend & inventory cover",
                "Scoped read/write permissions you control",
                "Cross-account insights in plain English",
                "Copy-paste MCP URL setup in under 60 seconds",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/solutions#mcp"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#0c1d52] px-6 text-sm font-semibold text-white transition hover:bg-[#172f75]"
              >
                Explore Fakhri MCP
              </Link>
            </div>
          </div>

          {/* Right MCP Hub Diagram */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-7 shadow-xs lg:col-span-7 sm:p-8">
            <div className="grid items-center gap-5 sm:grid-cols-12">
              <div className="space-y-3 sm:col-span-5">
                {["Claude", "ChatGPT", "Cursor", "Perplexity", "Any MCP-capable AI"].map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0c1d52] shadow-2xs transition-transform duration-200 hover:translate-x-1.5"
                  >
                    <span>{tool}</span>
                    <span className="size-2.5 rounded-full bg-emerald-500" />
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center justify-center sm:col-span-2">
                <div className="h-0.5 w-full bg-gradient-to-r from-slate-300 to-[#6d28d9]" />
                <span className="my-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-[#5b21b6]">
                  MCP
                </span>
                <div className="h-0.5 w-full bg-gradient-to-r from-[#6d28d9] to-[#0c1d52]" />
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#0c1d52] to-[#2b106c] p-6 text-white shadow-xl sm:col-span-5">
                <div className="flex items-center gap-2.5">
                  <Cpu size={20} className="text-purple-300" />
                  <p className="text-base font-bold">Fakhri MCP Server</p>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-purple-100/85">
                  Live Seller Central, Vendor Central, Walmart &amp; Clara reasoning tools exposed securely.
                </p>
                <div className="mt-4 space-y-2 text-xs text-purple-200">
                  <div className="rounded-lg bg-white/10 px-3 py-2">get_sku_profitability()</div>
                  <div className="rounded-lg bg-white/10 px-3 py-2">audit_ppc_wasted_spend()</div>
                  <div className="rounded-lg bg-white/10 px-3 py-2">list_reimbursement_cases()</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMPARE TABLE */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase">
              Compare
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              Three AI-Powered Ways to Run Your Business
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="px-6 py-5 font-semibold text-slate-500">Capability</th>
                  <th className="px-6 py-5 font-bold text-[#0c1d52]">Fakhri Platform</th>
                  <th className="px-6 py-5 font-bold text-[#0c1d52]">MCP</th>
                  <th className="bg-[#f5f3ff] px-6 py-5 font-bold text-[#5b21b6]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles size={16} /> Clara
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/60">
                    <td className="px-6 py-4 font-medium text-slate-700">{row.label}</td>
                    <td className="px-6 py-4 text-slate-600">{row.platform}</td>
                    <td className="px-6 py-4 text-slate-600">{row.mcp}</td>
                    <td className="bg-[#faf8ff] px-6 py-4 font-semibold text-[#4c1d95]">{row.clara}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. MANAGED ACCOUNT SERVICES CTA + WHO IT'S FOR */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
          {/* Managed Account Services Banner */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-indigo-100 bg-gradient-to-r from-[#f8faff] via-white to-[#fff5f3] p-8 shadow-xs sm:p-10 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-bold tracking-wider text-[#ef533e] uppercase">
                Managed Account Services
              </p>
              <h3 className="font-[family-name:var(--font-bricolage)] text-2xl font-semibold text-[#0c1d52] sm:text-3xl">
                Finding It Hard to Manage Everything Across Multiple Accounts?
              </h3>
              <p className="text-base text-slate-600">
                Pair our platform with dedicated Fakhri account specialists for PPC, catalog health, and growth ops.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-[#0c1d52] px-7 text-sm font-semibold text-white transition hover:bg-[#172f75]"
            >
              Know More
            </Link>
          </div>

          {/* Who It's For */}
          <div>
            <div className="text-center">
              <p className="text-xs font-bold tracking-wider text-[#ef533e] uppercase">Who It&apos;s For</p>
              <h2 className="mt-2 font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
                One platform. Every marketplace. Complete business visibility.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  badge: "For Agencies",
                  desc: "Manage 10 to 500+ client accounts from one login with automated morning briefings and instant executive reports.",
                  bullets: ["1-click workspace switcher", "Client-ready P&L & ad exports", "Team roles & approval logs"],
                },
                {
                  badge: "For Sellers",
                  desc: "Stop guessing whether a SKU is actually profitable. Track real net margin, cut wasted ad spend, and prevent stockouts.",
                  bullets: ["True SKU-level net profit", "Automated FBA reimbursements", "Plain-English Clara guidance"],
                },
                {
                  badge: "For Brands",
                  desc: "Unify Seller Central, Vendor Central, and Walmart Seller Center with executive visibility across every region.",
                  bullets: ["21 Amazon + 3 Walmart markets", "Catalog & Buy Box protection", "Inventory & demand forecasting"],
                },
              ].map((card) => (
                <div
                  key={card.badge}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs transition hover:border-indigo-200 hover:shadow-md sm:p-8"
                >
                  <div>
                    <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1.5 text-sm font-bold text-[#0c1d52]">
                      {card.badge}
                    </span>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">{card.desc}</p>
                    <ul className="mt-5 space-y-2.5 text-sm font-medium text-slate-700">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2.5">
                          <Check size={16} className="text-emerald-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/signup"
                    className="mt-7 inline-flex items-center text-sm font-semibold text-[#ef533e] hover:underline"
                  >
                    Start Free Trial →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. WHY FAKHRI (10 BENTO CARDS) */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-bold tracking-wider text-[#ef533e] uppercase">Why Fakhri</p>
            <h2 className="mt-2 font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              What sets us apart
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {BENTO_FEATURES.map((feat) => {
              const cardClass =
                feat.theme === "purple"
                  ? "bg-gradient-to-br from-[#2b106c] to-[#4c1d95] text-white border-purple-700"
                  : feat.theme === "coral"
                    ? "bg-[#fff5f3] text-[#0c1d52] border-[#f9c6be]"
                    : "bg-white text-[#0c1d52] border-slate-200/80";

              const numClass =
                feat.theme === "purple"
                  ? "text-purple-300"
                  : feat.theme === "coral"
                    ? "text-[#ef533e]"
                    : "text-slate-300";

              const bodyClass = feat.theme === "purple" ? "text-purple-100/85" : "text-slate-600";

              return (
                <div
                  key={feat.num}
                  className={`rounded-2xl border p-6 shadow-2xs transition duration-200 hover:-translate-y-1 hover:shadow-md ${cardClass}`}
                >
                  <p className={`font-[family-name:var(--font-bricolage)] text-2xl font-bold ${numClass}`}>
                    {feat.num}
                  </p>
                  <h3 className="mt-3 text-base font-bold leading-snug">{feat.title}</h3>
                  <p className={`mt-2.5 text-sm leading-relaxed ${bodyClass}`}>{feat.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. SUPPORTED MARKETPLACES + PRICING CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
          {/* <div className="text-center">
            <h2 className="font-[family-name:var(--font-bricolage)] text-2xl font-semibold text-[#0c1d52] sm:text-3xl">
              Supported Marketplaces
            </h2>
          </div> */}

          {/* <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 lg:col-span-8">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0c1d52]">Amazon Marketplace</h3>
                <span className="rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-semibold text-[#0c1d52]">
                  21 marketplaces
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {AMAZON_MARKETPLACES.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0c1d52]">Walmart Marketplace</h3>
                <span className="rounded-full bg-sky-50 px-3 py-0.5 text-xs font-semibold text-sky-700">
                  3 marketplaces
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {WALMART_MARKETPLACES.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div> */}

          {/* Pricing Banner */}
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#f8faff] to-white p-10 text-center shadow-xs sm:p-12">
            <p className="text-xs font-bold tracking-wider text-[#ef533e] uppercase">Pricing</p>
            <h3 className="mt-2 font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              Affordable Plans for Every Stage of Growth
            </h3>
            <p className="mt-3 text-base text-slate-600">14-day free trial · No credit card · Cancel any time</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#ef533e] px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-[#dc422e]"
              >
                Start Free Trial
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-7 text-sm font-semibold text-[#0c1d52] transition hover:bg-slate-50"
              >
                See Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. DATA SECURITY + TESTIMONIALS */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
          <div>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#ef533e] uppercase">Data Security</p>
                <h2 className="mt-2 font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
                  Your data. Your accounts. Your control.
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0c1d52] shadow-2xs">
                <ShieldCheck size={16} className="text-emerald-600" />
                AWS Well-Architected Framework
              </span>
            </div>

            <div className="mt-9 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8">
                <Lock size={22} className="text-[#0c1d52]" />
                <h3 className="mt-4 text-lg font-bold text-[#0c1d52]">Secure connections</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Official Amazon SP-API &amp; Walmart OAuth connections with AES-256 encryption at rest and TLS 1.3
                  in transit.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8">
                <ShieldCheck size={22} className="text-[#0c1d52]" />
                <h3 className="mt-4 text-lg font-bold text-[#0c1d52]">Controlled access</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Granular role-based access per brand or client workspace, with full audit logs on every team
                  member.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-7 sm:p-8">
                <CheckCircle2 size={22} className="text-emerald-600" />
                <h3 className="mt-4 text-lg font-bold text-[#0c1d52]">You approve</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  Clara stages recommendations and waits for your explicit approval before modifying bids, budgets, or
                  listings.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
                Rated 4.9 out of 5 on Capterra, Software Advice, and GetApp
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.author}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-3.5">
                    <p className="text-sm font-bold text-[#0c1d52]">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                    <span className="mt-2 inline-block rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-600">
                      Verified on {t.platform}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA BANNER */}
      <section className="bg-white pt-16 pb-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-[#2b106c] via-[#4c1d95] to-[#1e1b4b] p-10 text-white shadow-xl sm:p-14 md:flex-row">
            <div className="max-w-xl space-y-4">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold sm:text-4xl">
                Your AI-powered platform is ready.
              </h2>
              <p className="text-base leading-relaxed text-purple-100/85">
                Start with a 14-day free trial, connect your Seller Central or Walmart account in minutes, and get
                your first morning briefing from Clara.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/signup"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-[#ef533e] px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-[#dc422e]"
                >
                  Start Your 14-Day Free Trial
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-white/25 bg-white/10 px-7 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
            <div className="shrink-0">
              <ClaraOrb size="lg" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
