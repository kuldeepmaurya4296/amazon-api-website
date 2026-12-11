"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Crown,
  Eye,
  FileCheck2,
  Globe,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { MarketingFooter, MarketingHeader } from "../components/marketing-shell";

type AuditCategory = "all" | "title" | "bullets" | "visuals";

type AuditRow = {
  guideline: string;
  category: Exclude<AuditCategory, "all">;
  mine: boolean;
  c1: boolean;
  c2: boolean;
  c3: boolean;
  c4: boolean;
};

const AUDIT_ROWS: AuditRow[] = [
  {
    guideline: "Starts with brand name",
    category: "title",
    mine: true,
    c1: true,
    c2: true,
    c3: false,
    c4: false,
  },
  {
    guideline: "Contains top-ranked buyer keywords",
    category: "title",
    mine: true,
    c1: true,
    c2: false,
    c3: true,
    c4: false,
  },
  {
    guideline: "Does not contain forbidden ASCII symbols",
    category: "title",
    mine: true,
    c1: true,
    c2: true,
    c3: true,
    c4: false,
  },
  {
    guideline: "Does not use ALL CAPS",
    category: "title",
    mine: true,
    c1: false,
    c2: true,
    c3: false,
    c4: false,
  },
  {
    guideline: "Stays under 200-character title limit",
    category: "title",
    mine: false,
    c1: true,
    c2: true,
    c3: true,
    c4: true,
  },
  {
    guideline: "5+ benefit-driven bullet points included",
    category: "bullets",
    mine: true,
    c1: true,
    c2: false,
    c3: true,
    c4: false,
  },
  {
    guideline: "Backend search terms fully indexed",
    category: "bullets",
    mine: false,
    c1: true,
    c2: false,
    c3: false,
    c4: false,
  },
  {
    guideline: "7+ high-res images with lifestyle infographics",
    category: "visuals",
    mine: true,
    c1: true,
    c2: true,
    c3: false,
    c4: false,
  },
  {
    guideline: "A+ Content & comparison chart published",
    category: "visuals",
    mine: true,
    c1: false,
    c2: false,
    c3: true,
    c4: false,
  },
];

const FAQS = [
  {
    q: "1. What does the Amazon Listing Analyzer check?",
    a: "It audits your product title, bullet points, description, backend keywords, image count, A+ Content, and Amazon policy compliance against top-ranking competitors in your category.",
  },
  {
    q: "2. How many competitors can I compare in one session?",
    a: "You can compare your ASIN side-by-side against up to 10 competing ASINs in a single row-by-row matrix.",
  },
  {
    q: "3. What is the Fakhri Listing Quality Score?",
    a: "It is a standardized 0–100 benchmark calculated from Amazon's content guidelines and conversion signals, broken down into Good, Fair, and Poor ratings per component.",
  },
  {
    q: "4. Can I fix the issues I find directly inside Fakhri?",
    a: "Yes. Once Listing Analyzer flags missing keywords or guideline gaps, you can push the ASIN straight into Listing Optimizer to rewrite and publish updates.",
  },
  {
    q: "5. Does it work if I don't have Brand Registry yet?",
    a: "Yes. Title, bullet, description, image, and competitor comparison checks work for every seller — with or without Brand Registry.",
  },
  {
    q: "6. How often should I run a listing audit?",
    a: "Run an audit before every product launch, after any Amazon title/guideline change, and monthly on your top 20% revenue-generating ASINs.",
  },
];

const ARTICLES = [
  {
    day: "09",
    month: "Mar",
    title: "What Nobody Tells You About Your Best Seller",
    readTime: "6 minutes",
    excerpt:
      "Why best-selling products hide hidden fee leaks and how listing quality directly impacts your ad conversion rate.",
  },
  {
    day: "26",
    month: "Jun",
    title: "Amazon Product Title Guidelines Changed — Protect Your Listings",
    readTime: "5 minutes",
    excerpt:
      "What happens when Amazon rewrites your title and how clean compliance checks keep your organic rank intact.",
  },
  {
    day: "07",
    month: "Apr",
    title: "Amazon Listing Optimization: 9 Key Indicators of Low-Converting Pages",
    readTime: "12 minutes",
    excerpt:
      "Learn how to spot missing buyer-intent phrases, weak imagery, and guideline violations before conversion drops.",
  },
];

function StatusCell({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="mx-auto flex size-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
      <Check size={14} strokeWidth={2.5} />
    </span>
  ) : (
    <span className="mx-auto flex size-6 items-center justify-center rounded-full bg-rose-100 text-[#ef533e]">
      <X size={14} strokeWidth={2.5} />
    </span>
  );
}
export default function ListingAnalyzerPage() {
  const [category, setCategory] = useState<AuditCategory>("all");
  const [gapsOnly, setGapsOnly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visibleRows = useMemo(() => {
    return AUDIT_ROWS.filter((row) => {
      if (category !== "all" && row.category !== category) return false;
      if (gapsOnly && row.mine) return false;
      return true;
    });
  }, [category, gapsOnly]);

  return (
    <main className="min-h-screen bg-white text-[#0c1d52]">
      <MarketingHeader />

      {/* 1. HERO + INTERACTIVE LISTING AUDIT MATRIX */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#f4f8ff] via-[#f6fbff] to-white pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase shadow-2xs">
              <LayoutDashboard size={13} className="text-[#ef533e]" />
              Listing Analyzer Tool
            </span>

            <h1 className="mt-6 font-[family-name:var(--font-bricolage)] text-4xl leading-[1.1] font-semibold tracking-tight text-[#0c1d52] sm:text-5xl lg:text-[56px]">
              Amazon Listing Analyzer: Audit Listings Built to Convert
            </h1>

            <p className="mt-5 text-base font-semibold text-[#0c1d52] sm:text-lg">
              Gain Competitive Insights: Start Smart with Every Product Listing
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Even the best product needs the right presentation to convert. With Fakhri Listing Analyzer, you uncover
              content gaps, highlight strengths, and compare your ASINs side-by-side against top competitors — giving
              your listings the upgrade they need to win clicks and conversions.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#ef533e] px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-[#dc422e]"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-7 text-sm font-semibold text-[#0c1d52] transition hover:bg-slate-50"
              >
                Book a Demo
              </Link>
            </div>
          </div>

          {/* Interactive Comparison Matrix Card */}
          <div className="mx-auto mt-12 max-w-6xl rounded-3xl border border-indigo-200/80 bg-white p-5 shadow-[0_24px_65px_rgba(12,29,82,0.1)] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-[#0c1d52] px-3.5 py-1.5 text-xs font-semibold text-white">
                  My ASIN: B09X7K2M4P
                </span>
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  4 Competitors Selected
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "all", label: "All Factors" },
                    { id: "title", label: "Product Title" },
                    { id: "bullets", label: "Bullets & SEO" },
                    { id: "visuals", label: "Images & A+" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCategory(t.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      category === t.id ? "bg-[#0c1d52] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setGapsOnly((v) => !v)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    gapsOnly
                      ? "border-[#ef533e] bg-rose-50 text-[#ef533e]"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {gapsOnly ? "Showing My Gaps Only ✓" : "Show My Gaps Only"}
                </button>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200/80">
              <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold text-[#0c1d52]">
                  <tr>
                    <th className="px-5 py-4">Amazon Guideline / Factor</th>
                    <th className="bg-indigo-50/70 px-4 py-4 text-center">
                      <div>My Product</div>
                      <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] text-emerald-700">
                        84 · Good
                      </span>
                    </th>
                    <th className="px-4 py-4 text-center">
                      <div>Competitor 1</div>
                      <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] text-emerald-700">
                        78 · Good
                      </span>
                    </th>
                    <th className="px-4 py-4 text-center">
                      <div>Competitor 2</div>
                      <span className="mt-1 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] text-amber-700">
                        64 · Fair
                      </span>
                    </th>
                    <th className="px-4 py-4 text-center">
                      <div>Competitor 3</div>
                      <span className="mt-1 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] text-amber-700">
                        71 · Fair
                      </span>
                    </th>
                    <th className="px-4 py-4 text-center">
                      <div>Competitor 4</div>
                      <span className="mt-1 inline-block rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] text-[#ef533e]">
                        52 · Poor
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleRows.map((row) => (
                    <tr key={row.guideline} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5 font-medium text-[#0c1d52]">{row.guideline}</td>
                      <td className="bg-indigo-50/35 px-4 py-3.5">
                        <StatusCell ok={row.mine} />
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusCell ok={row.c1} />
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusCell ok={row.c2} />
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusCell ok={row.c3} />
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusCell ok={row.c4} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY LISTING ANALYSIS ISN'T OPTIONAL */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase">
              <span className="size-2 rounded-full bg-[#ef533e]" />
              Analyzing the Listing
            </span>
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl leading-tight font-semibold text-[#0c1d52] sm:text-4xl lg:text-[42px]">
              Why Listing Analysis isn&apos;t Optional — It&apos;s Foundational
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Uncover what&apos;s missing in your listings — and fix it fast. If you&apos;re trying to lift Amazon
              conversions, a quick visual check isn&apos;t enough. Sellers often:
            </p>
            <ul className="space-y-3.5 text-base text-slate-700">
              {[
                "Miss top-ranking Amazon competitor keywords that drive actual traffic",
                "Struggle to understand what successful competitors are doing right",
                "Use formatting that doesn't comply with Amazon's best practices",
                "Rely on gut instinct instead of data-backed competitor benchmarks",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#0c1d52]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="pt-1 text-base font-medium text-slate-600">
              Fakhri Listing Analyzer solves all that — by giving you a clear, competitive, and actionable view of your
              listing&apos;s performance.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">Score Breakdown</p>
                  <p className="mt-1 text-lg font-bold text-[#0c1d52]">Listing Health vs Category Leaders</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  84 / 100
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { label: "Product Title Compliance", score: 88, tone: "bg-emerald-500" },
                  { label: "Bullet Points & Keyword Depth", score: 76, tone: "bg-sky-500" },
                  { label: "Images & A+ Content", score: 92, tone: "bg-[#5b25d4]" },
                  { label: "Backend Search Terms", score: 62, tone: "bg-amber-500" },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm font-semibold text-[#0c1d52]">
                      <span>{bar.label}</span>
                      <span>{bar.score}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${bar.tone}`} style={{ width: `${bar.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMMON CHALLENGES */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              Common Challenges
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              These are the obstacles that hold sellers back from achieving optimal listing conversion
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                icon: BarChart3,
                text: "Not knowing how your listing compares to competitors — leads to poor positioning and lower conversions",
              },
              {
                icon: TrendingUp,
                text: "Optimizing based on instinct instead of data — results in inconsistent improvements and missed revenue",
              },
              {
                icon: Clock,
                text: "Manually checking competitor listings — wastes hours of team time and slows decisions",
              },
              {
                icon: Eye,
                text: "Missing key content elements competitors have — reduces shopper trust and Buy Box conversion",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition hover:border-indigo-200 hover:shadow-sm"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                    <Icon size={20} />
                  </span>
                  <p className="text-base font-semibold leading-snug text-[#0c1d52]">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW FAKHRI HELPS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              How Fakhri Helps
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              One session. Up to 10 competitors. A scored breakdown of every listing factor that matters.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: FileCheck2,
                title: "The Fakhri Score — Your Listing Quality Benchmark",
                body: "Standardized quality score based on how well your listing meets Amazon's content guidelines and buyer conversion signals.",
              },
              {
                icon: Crown,
                title: "Good / Fair / Poor Factor Ratings",
                body: "Our Score Breakdown evaluates your listing across every key component: each factor gets a clear Good, Fair, or Poor rating.",
              },
              {
                icon: Layers,
                title: "Side-by-Side Comparison Table",
                body: "Put your product and up to 10 competitors on the same row-by-row view so winning patterns stand out immediately.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                    <Icon size={19} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0c1d52]">{card.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">{card.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 6 OUTCOMES + READY TO START LISTING SMARTER BANNER */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: TrendingUp,
                title: "30% Increase in Listing Visibility",
                body: "Targeted, data-backed keywords make your products easier for shoppers to find in search.",
              },
              {
                icon: Sparkles,
                title: "2x More Clicks on Product Listings",
                body: "Compliant titles and high-impact visuals drive qualified traffic and higher CTR.",
              },
              {
                icon: BarChart3,
                title: "Up to 25% Boost in Organic Sales",
                body: "Rank for buyer-intent keywords that convert — without continually inflating ad spend.",
              },
              {
                icon: Clock,
                title: "50% Less Time Spent on Listing Audits",
                body: "One audit matrix, one session — no more manually opening 10 competitor tabs.",
              },
              {
                icon: Globe,
                title: "Competitive Insight Across Marketplaces",
                body: "Discover what's working for category leaders and apply winning structure locally.",
              },
              {
                icon: ShieldCheck,
                title: "Reusable Optimization Checklists",
                body: "Every audit compounds over time into repeatable launch & refresh SOPs for your team.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-2xs"
                >
                  <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                    <Icon size={19} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0c1d52]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
                </div>
              );
            })}
          </div>

          {/* Ready to Start Listing Smarter CTA */}
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-b from-[#eef8ff] to-white p-10 text-center shadow-sm sm:p-14">
            <span className="inline-block rounded-full border border-indigo-200 bg-white px-4 py-1 text-xs font-bold text-[#0c1d52]">
              Smarter Listings
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              Ready to Start Listing Smarter?
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Use real customer search behavior and competitor benchmarks to fuel better-converting listings.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-[#0c1d52]">
              {["No setup fees", "Real customer insights", "14-day free trial", "Cancel anytime"].map((pill) => (
                <span key={pill} className="inline-flex items-center gap-1.5">
                  <Star size={14} className="fill-[#0c1d52] text-[#0c1d52]" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#ef533e] px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-[#dc422e]"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-7 text-sm font-semibold text-[#0c1d52] transition hover:bg-slate-50"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              Get Your Questions Answered (FAQ)
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="rounded-2xl border border-slate-200/80 bg-white">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left text-base font-semibold text-[#0c1d52]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open ? (
                    <div className="border-t border-slate-100 px-6 py-4 text-base leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. INSIGHTFUL ARTICLES + NEWSLETTER */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-center font-[family-name:var(--font-bricolage)] text-2xl font-semibold text-[#0c1d52] sm:text-3xl">
            Ignite your Amazon journey by diving into these insightful articles!
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ARTICLES.map((art) => (
              <article
                key={art.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#ef533e] px-3 py-1 text-xs font-bold text-white">
                      <Calendar size={13} />
                      {art.day} {art.month}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <BookOpen size={13} />
                      {art.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-[#0c1d52]">{art.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{art.excerpt}</p>
                </div>
                <Link
                  href="/solutions"
                  className="mt-5 inline-flex h-10 w-fit items-center justify-center rounded-lg bg-[#ef533e] px-5 text-xs font-semibold text-white transition hover:bg-[#dc422e]"
                >
                  Read more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="bg-[#001769] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-[family-name:var(--font-bricolage)] text-2xl font-semibold sm:text-3xl">
              Subscribe to Our Newsletter
            </h2>
            <p className="mt-1.5 text-sm text-indigo-100/85">
              Want to receive the latest Amazon &amp; Walmart news, product updates, and ranking tips?
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newsletterEmail.trim()) setSubscribed(true);
            }}
            className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="email@example.com"
              className="h-11 flex-1 rounded-lg bg-white px-4 text-sm text-[#0c1d52] outline-none"
            />
            <button
              type="submit"
              className="h-11 shrink-0 rounded-lg bg-[#ef533e] px-6 text-sm font-semibold text-white transition hover:bg-[#dc422e]"
            >
              {subscribed ? "Subscribed ✓" : "Subscribe"}
            </button>
          </form>
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
