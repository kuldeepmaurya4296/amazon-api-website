"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Crown,
  Filter,
  Layers,
  LineChart,
  Rocket,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { MarketingFooter, MarketingHeader } from "../components/marketing-shell";

type KeywordRow = {
  keyword: string;
  sfr: number;
  volume: number;
  clickRate: string;
  conversion: "High" | "Medium";
  revenue: string;
  source: "ABA" | "SQP" | "SUG";
  relevant: boolean;
};

const SAMPLE_KEYWORDS: KeywordRow[] = [
  {
    keyword: "wireless earbuds noise cancelling",
    sfr: 412,
    volume: 148200,
    clickRate: "34.8%",
    conversion: "High",
    revenue: "$64,200",
    source: "ABA",
    relevant: true,
  },
  {
    keyword: "bluetooth earbuds for running",
    sfr: 890,
    volume: 92400,
    clickRate: "29.4%",
    conversion: "High",
    revenue: "$41,850",
    source: "SQP",
    relevant: true,
  },
  {
    keyword: "waterproof sport earbuds",
    sfr: 1420,
    volume: 61500,
    clickRate: "27.1%",
    conversion: "High",
    revenue: "$28,900",
    source: "ABA",
    relevant: true,
  },
  {
    keyword: "earbuds with wireless charging case",
    sfr: 2150,
    volume: 44800,
    clickRate: "24.6%",
    conversion: "Medium",
    revenue: "$19,400",
    source: "SUG",
    relevant: true,
  },
  {
    keyword: "anc wireless headphones",
    sfr: 3090,
    volume: 38200,
    clickRate: "19.2%",
    conversion: "Medium",
    revenue: "$15,600",
    source: "ABA",
    relevant: false,
  },
];

const WORD_TAGS = ["noise cancelling", "bluetooth", "running", "waterproof", "charging case", "anc"];

const FILTER_TABS = [
  {
    id: "exclude",
    label: "Exclude Word Filter",
    title: "Exclude Word Filter",
    desc: "Remove keywords that don't match your product or audience by filtering out irrelevant brand names, materials, or incompatible models in one click.",
    highlight: "Exclude: apple, wired, kids",
    badge: "Noise Reduction",
    rows: ["wireless earbuds noise cancelling", "bluetooth earbuds for running", "waterproof sport earbuds"],
  },
  {
    id: "type",
    label: "Keyword Type",
    title: "Keyword Type",
    desc: "Separate short-tail head terms from high-converting long-tail buyer phrases so you can balance discovery and profitability.",
    highlight: "Type: Long-Tail (3+ words)",
    badge: "Intent Split",
    rows: ["earbuds with wireless charging case", "bluetooth earbuds for running", "waterproof sport earbuds"],
  },
  {
    id: "volume",
    label: "Search Query Volume",
    title: "Search Query Volume",
    desc: "Set minimum and maximum monthly search volume thresholds to uncover sweet-spot keywords with real traffic and manageable competition.",
    highlight: "Volume: 25,000 – 150,000 / mo",
    badge: "Demand Filter",
    rows: ["bluetooth earbuds for running", "waterproof sport earbuds", "earbuds with wireless charging case"],
  },
  {
    id: "conversion",
    label: "Conversion Potential",
    title: "Conversion Potential",
    desc: "Prioritize keywords where Amazon shoppers consistently click and buy, instead of wasting ad spend on window-shopping terms.",
    highlight: "Conversion Potential: High (> 25%)",
    badge: "Profit Focus",
    rows: ["wireless earbuds noise cancelling", "bluetooth earbuds for running", "waterproof sport earbuds"],
  },
  {
    id: "relevancy",
    label: "Keyword Relevancy",
    title: "Keyword Relevancy",
    desc: "Score every keyword against your target ASIN and category signals so only tightly matched terms make it into your title and backend.",
    highlight: "Relevancy Score: 85%+",
    badge: "Catalog Match",
    rows: ["wireless earbuds noise cancelling", "waterproof sport earbuds", "earbuds with wireless charging case"],
  },
  {
    id: "sfr",
    label: "Search Frequency Rank (SFR)",
    title: "Search Frequency Rank (SFR)",
    desc: "Sort by official Amazon Brand Analytics SFR to see which exact phrases carry the strongest real-time shopper demand.",
    highlight: "SFR Range: #1 – #2,500",
    badge: "Amazon ABA",
    rows: ["wireless earbuds noise cancelling", "bluetooth earbuds for running", "waterproof sport earbuds"],
  },
  {
    id: "source",
    label: "Data Source",
    title: "Data Source",
    desc: "Filter or combine Brand Analytics (ABA), Search Query Performance (SQP), and Amazon Autocomplete Suggestions in one unified view.",
    highlight: "Sources: ABA + SQP + SUG",
    badge: "Multi-Source",
    rows: ["wireless earbuds noise cancelling", "bluetooth earbuds for running", "earbuds with wireless charging case"],
  },
  {
    id: "preapplied",
    label: "Pre-Applied Filters",
    title: "Pre-Applied Filters",
    desc: "Save your winning filter presets for product launches, PPC harvesting, or listing refreshes and apply them across any ASIN instantly.",
    highlight: "Preset: Launch Sweet-Spot",
    badge: "1-Click Preset",
    rows: ["bluetooth earbuds for running", "waterproof sport earbuds", "earbuds with wireless charging case"],
  },
];

const FAQS = [
  {
    q: "1. How is this different from other Amazon keyword tools?",
    a: "Most tools rely on scraped estimates alone. Fakhri combines official Amazon Brand Analytics (ABA), Search Query Performance (SQP), and live Amazon Suggestions with real conversion and revenue signals in one clean workflow.",
  },
  {
    q: "2. How often should I update my keywords?",
    a: "We recommend reviewing your core keyword bank every 2–4 weeks, and checking Search Frequency Rank (SFR) trends ahead of seasonal peaks like Prime Day, Q4, and category promotions.",
  },
  {
    q: "3. Can I track how my keywords are performing?",
    a: "Yes. Any keyword you save to your Keyword Bank can be sent directly to Fakhri Keyword Tracker and Listing Optimizer to monitor organic rank, sponsored position, and click share over time.",
  },
  {
    q: "4. How are the keywords generated?",
    a: "Enter a seed keyword or pin a specific ASIN. Fakhri pulls verified buyer search terms from Amazon Brand Analytics, SQP reports, and autocomplete suggestions, then enriches each term with SFR, volume, and revenue potential.",
  },
  {
    q: "5. Will this help with backend keywords too?",
    a: "Yes. You can filter out words already present in your title and bullets, then export clean, deduplicated backend search terms that fit Amazon's byte limits.",
  },
  {
    q: "6. Does it work for both Amazon and Walmart?",
    a: "This workflow is purpose-built around Amazon's Brand Analytics and SQP data sources, and integrates seamlessly into your multi-marketplace Fakhri workspace.",
  },
  {
    q: "7. Is the tool beginner-friendly?",
    a: "Completely. Pre-Applied Filters and plain-English metrics mean you can find winning, low-competition keywords in minutes without needing spreadsheet formulas.",
  },
  {
    q: "8. What if I already use another keyword tool?",
    a: "You can start a 14-day free trial and run your existing ASINs side-by-side. Most sellers replace 2–3 disconnected keyword & rank tools once they see ABA + SQP + Listing Optimizer connected.",
  },
];

const ARTICLES = [
  {
    day: "09",
    month: "Mar",
    title: "What Nobody Tells You About Your Best Seller",
    readTime: "6 minutes",
    excerpt:
      "Why best-selling products hide hidden fee leaks and how keyword-level ad spend quietly eats your contribution margin.",
  },
  {
    day: "26",
    month: "Jun",
    title: "Amazon Product Title Guidelines Changed — Protect Your Listings",
    readTime: "5 minutes",
    excerpt:
      "What happens when Amazon rewrites your title and how clean keyword prioritization keeps your organic rank intact.",
  },
  {
    day: "07",
    month: "Apr",
    title: "Amazon Listing Optimization: 9 Key Indicators of Low-Converting Pages",
    readTime: "12 minutes",
    excerpt:
      "Learn how to spot search-term mismatches, weak click share, and missing buyer-intent phrases before your conversion drops.",
  },
];

export default function KeywordResearcherPage() {
  const [tabMode, setTabMode] = useState<"all" | "relevant">("all");
  const [excludeInput, setExcludeInput] = useState("");
  const [excludedTags, setExcludedTags] = useState<string[]>([]);
  const [activeFilterId, setActiveFilterId] = useState<string>(FILTER_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const toggleWordTag = (tag: string) => {
    setExcludedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const filteredKeywords = useMemo(() => {
    return SAMPLE_KEYWORDS.filter((row) => {
      if (tabMode === "relevant" && !row.relevant) return false;
      const lower = row.keyword.toLowerCase();
      if (excludeInput.trim() && lower.includes(excludeInput.trim().toLowerCase())) return false;
      for (const tag of excludedTags) {
        if (lower.includes(tag.toLowerCase())) return false;
      }
      return true;
    });
  }, [tabMode, excludeInput, excludedTags]);

  const activeFilter = FILTER_TABS.find((f) => f.id === activeFilterId) ?? FILTER_TABS[0];

  return (
    <main className="min-h-screen bg-white text-[#0c1d52]">
      <MarketingHeader />

      {/* 1. HERO + INTERACTIVE KEYWORD RESEARCHER WORKBENCH */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#f4f8ff] via-[#f6fbff] to-white pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase shadow-2xs">
              <Search size={13} className="text-[#ef533e]" />
              Keyword Researcher Tool
            </span>

            <h1 className="mt-6 font-[family-name:var(--font-bricolage)] text-4xl leading-[1.1] font-semibold tracking-tight text-[#0c1d52] sm:text-5xl lg:text-[56px]">
              Amazon Keyword Researcher: Find the Exact Words Your Buyers Type
            </h1>

            <p className="mt-5 text-base font-semibold text-[#0c1d52] sm:text-lg">
              Stop guessing. Start ranking. Keywords backed by real Amazon search data.
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Your product is only as visible as the keywords behind it. Fakhri Keyword Researcher pulls from
              multiple Amazon data sources — Brand Analytics, Search Query Performance, and Amazon Suggestions — to
              surface the exact keywords real shoppers type, filtered by demand, revenue potential, and competition.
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

          {/* Interactive Keyword Workbench Preview */}
          <div className="mx-auto mt-12 max-w-6xl rounded-3xl border border-indigo-200/80 bg-white p-5 shadow-[0_24px_65px_rgba(12,29,82,0.1)] sm:p-7">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg bg-[#0c1d52] px-3.5 py-1.5 text-xs font-semibold text-white">
                  <Search size={13} /> Seed: wireless earbuds
                </span>
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  ASIN: B09X7K2M4P
                </span>
                <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  Amazon US · Live
                </span>
              </div>
              <span className="text-xs font-medium text-slate-400">
                Click any Word Frequency tag below to test live filtering
              </span>
            </div>

            {/* Summary + Word Frequency Grid */}
            <div className="mt-5 grid gap-6 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 lg:col-span-5">
                {[
                  { label: "Total Keywords", val: "2,840", sub: "ABA + SQP + SUG" },
                  { label: "Search Volume", val: "1,120,400", sub: "Monthly searches" },
                  { label: "Avg. Gross Revenue", val: "$48,920", sub: "Top 10 ASINs" },
                  { label: "High-Intent Terms", val: "312", sub: "Conversion > 25%" },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-xl bg-white p-3.5 shadow-2xs">
                    <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                    <p className="mt-1 font-[family-name:var(--font-bricolage)] text-xl font-bold text-[#0c1d52]">
                      {kpi.val}
                    </p>
                    <p className="mt-0.5 text-[11px] text-emerald-600">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-[#0c1d52]">Word Frequency (Click to exclude)</p>
                  {excludedTags.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setExcludedTags([])}
                      className="text-xs font-semibold text-[#ef533e] hover:underline"
                    >
                      Clear excluded ({excludedTags.length})
                    </button>
                  ) : null}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {WORD_TAGS.map((tag) => {
                    const isExcluded = excludedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleWordTag(tag)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          isExcluded
                            ? "border-[#ef533e] bg-rose-50 text-[#ef533e] line-through"
                            : "border-slate-200 bg-white text-[#0c1d52] hover:border-indigo-300"
                        }`}
                      >
                        <span>{tag}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Filter Row */}
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-4">
                  <div className="flex rounded-lg bg-white p-1 ring-1 ring-slate-200">
                    <button
                      type="button"
                      onClick={() => setTabMode("all")}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                        tabMode === "all" ? "bg-[#0c1d52] text-white" : "text-slate-600"
                      }`}
                    >
                      All Keywords
                    </button>
                    <button
                      type="button"
                      onClick={() => setTabMode("relevant")}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                        tabMode === "relevant" ? "bg-[#0c1d52] text-white" : "text-slate-600"
                      }`}
                    >
                      Highly Relevant
                    </button>
                  </div>

                  <input
                    type="text"
                    value={excludeInput}
                    onChange={(e) => setExcludeInput(e.target.value)}
                    placeholder="Exclude keyword (e.g. anc)..."
                    className="h-9 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs text-[#0c1d52] outline-none focus:border-[#0c1d52]"
                  />
                </div>
              </div>
            </div>

            {/* Live Results Table */}
            <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200/80">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Keyword Phrase</th>
                    <th className="px-4 py-3.5">SFR</th>
                    <th className="px-4 py-3.5">Search Volume</th>
                    <th className="px-4 py-3.5">Click Rate</th>
                    <th className="px-4 py-3.5">Conversion</th>
                    <th className="px-4 py-3.5">Est. Revenue</th>
                    <th className="px-4 py-3.5">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredKeywords.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-5 py-6 text-center text-sm text-slate-500">
                        No keywords match your active exclusions. Clear filters to view all terms.
                      </td>
                    </tr>
                  ) : (
                    filteredKeywords.map((row) => (
                      <tr key={row.keyword} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 font-semibold text-[#0c1d52]">{row.keyword}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">#{row.sfr}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-700">{row.volume.toLocaleString()}</td>
                        <td className="px-4 py-3.5 font-semibold text-sky-700">{row.clickRate}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              row.conversion === "High"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {row.conversion}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#0c1d52]">{row.revenue}</td>
                        <td className="px-4 py-3.5">
                          <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-bold text-[#0c1d52]">
                            {row.source}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY KEYWORD RESEARCH ISN'T OPTIONAL */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0c1d52] uppercase">
              <span className="size-2 rounded-full bg-[#ef533e]" />
              Keyword Research &amp; SEO
            </span>
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl leading-tight font-semibold text-[#0c1d52] sm:text-4xl lg:text-[42px]">
              Why Keyword Research isn&apos;t Optional — It&apos;s Essential
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Your listing is only as strong as the keywords behind it. Relying on guesswork or stale spreadsheets
              causes sellers to fall into three costly traps:
            </p>
            <ul className="space-y-3.5 text-base text-slate-700">
              {[
                "Guess what keywords to use and miss real buyer search traffic",
                "Spend hours toggling between multiple disconnected keyword platforms",
                "Use generic terms that bring clicks but don't convert",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#0c1d52]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="pt-1 text-base font-medium text-slate-600">
              Fakhri Keyword Researcher solves all of that with focused, data-backed discovery built straight into
              your listing workflow.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">Keyword Bank · Live</p>
                  <p className="mt-1 text-lg font-bold text-[#0c1d52]">Top Opportunity Phrases</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Ready for Listing
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { term: "wireless earbuds noise cancelling", share: "38% Click Share", tag: "High Intent" },
                  { term: "waterproof sport earbuds", share: "Low Competition", tag: "Winnable Gap" },
                  { term: "bluetooth earbuds for running", share: "29% Conversion", tag: "Add to Title" },
                ].map((row) => (
                  <div
                    key={row.term}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#0c1d52]">{row.term}</p>
                      <p className="text-xs text-slate-500">{row.share}</p>
                    </div>
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#0c1d52]">
                      {row.tag}
                    </span>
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
              These are the obstacles that hold sellers back from achieving optimal keyword performance
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              { icon: Target, text: "Targeting keywords with no real buyer demand" },
              { icon: Search, text: "Using broad terms that attract traffic but don't convert" },
              { icon: Layers, text: "Jumping between 3–4 disconnected tools to assemble keyword data" },
              { icon: TrendingUp, text: "Missing high-revenue phrases competitors already rank for" },
              { icon: Zap, text: "Running ads on keywords dominated by listings you can't displace" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition hover:border-indigo-200 hover:shadow-sm"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                    <Icon size={20} />
                  </span>
                  <p className="text-base font-semibold text-[#0c1d52]">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW FAKHRI KEYWORD RESEARCHER SOLVES IT */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              How Fakhri Keyword Researcher Solves It
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Built on multiple Amazon data sources. Works for every seller — with or without Brand Registry.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "Real Buyer Search Terms from Amazon",
                body: "Discover keywords from Brand Analytics, Search Query Performance, and Amazon Suggestions. Enter a seed keyword, optionally pin an ASIN, and get a focused list of terms real buyers type.",
              },
              {
                icon: Crown,
                title: "Search Frequency Rank (SFR)",
                body: "Every keyword includes its official SFR from Brand Analytics. Lower rank = higher demand. Quickly identify which terms carry the strongest buyer intent before committing.",
              },
              {
                icon: BarChart3,
                title: "Search Volume, Click Rate & Gross Revenue",
                body: "For brand-registered sellers with SQP access: see the exact search volume per period, percentage resulting in clicks, and estimated gross revenue.",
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

          <div className="mt-8 rounded-2xl border border-rose-200/80 bg-[#fff5f3] p-6 text-center sm:p-7">
            <p className="text-base font-bold text-[#0c1d52]">Visual trends?</p>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              See keyword and competitor performance mapped over the last 4 weeks via intuitive graphs.
            </p>
            <div className="mt-5">
              <Link
                href="/solutions"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#ef533e] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#dc422e]"
              >
                See How It Works for Amazon Listings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE "PICK THE RIGHT KEYWORDS WITH EASY FILTERS" */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
              Pick the Right Keywords with Easy Filters
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Don&apos;t sift through noise. Use Advanced Filters to refine keyword lists based on:
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {FILTER_TABS.map((tab) => {
              const active = tab.id === activeFilterId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilterId(tab.id)}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "border-[#0c1d52] bg-[#0c1d52] text-white shadow-xs"
                      : "border-slate-200 bg-white text-[#0c1d52] hover:border-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            key={activeFilter.id}
            className="animate-slide-panel mt-10 grid items-center gap-10 rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-12"
          >
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-[#0c1d52]">
                <Filter size={13} className="text-[#ef533e]" />
                {activeFilter.badge}
              </span>
              <h3 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-[#0c1d52] sm:text-3xl">
                {activeFilter.title}
              </h3>
              <p className="text-base leading-relaxed text-slate-600">{activeFilter.desc}</p>
              <div className="pt-2">
                <Link
                  href="/signup"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#ef533e] px-6 text-sm font-semibold text-white transition hover:bg-[#dc422e]"
                >
                  <span>Explore the Keyword Tool in Action</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-slate-50/70 p-5 sm:p-6 lg:col-span-7">
              <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0c1d52] shadow-2xs">
                <span>Active Rule</span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-[#5b25d4]">
                  {activeFilter.highlight}
                </span>
              </div>
              <div className="mt-4 space-y-2.5">
                {activeFilter.rows.map((kw) => (
                  <div
                    key={kw}
                    className="flex items-center justify-between rounded-xl border border-slate-200/75 bg-white px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-[#0c1d52]">{kw}</span>
                    <span className="text-xs font-semibold text-emerald-600">Matched ✓</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. KEYWORD & COMPETITOR INTELLIGENCE + WHAT YOU CAN DO */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8">
          <div>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
                Keyword &amp; Competitor Intelligence
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Uncover demand trends and outsmart your competition.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-xs">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                  <LineChart size={20} />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#0c1d52]">Understand Keyword Demand Over Time</h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                  See how click potential and conversion share have trended across the past 4 weeks. Time your listing
                  updates and ad launches around real demand — not guesses.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-xs">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                  <Users size={20} />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#0c1d52]">See Who Dominates Each Keyword</h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                  The Competitors View inside your Keyword Bank shows the top ASINs buyers clicked, ranked by
                  dominance. Assess their click share and pick winnable keywords first.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
                What You Can Do with this Tool
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Sparkles,
                  title: "Refreshing a Stale Listing",
                  body: "Find competitor keywords with high conversion potential and update listing + ads together.",
                },
                {
                  icon: Rocket,
                  title: "Launching a New Product",
                  body: "Build titles, bullets, and backend keywords using high-demand, low-competition terms.",
                },
                {
                  icon: Layers,
                  title: "Building Ad Campaign Keyword Lists",
                  body: "Save winning keywords to your bank and push them directly into Sponsored Products campaigns.",
                },
                {
                  icon: Filter,
                  title: "Identifying Winnable Competitive Gaps",
                  body: "Spot mid-competition buyer phrases where you can rank organically without a huge ad budget.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                      <Icon size={18} />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#0c1d52]">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WORKS SEAMLESSLY WITH + OUTCOMES */}
      <section className="bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8">
          <div>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
                Works Seamlessly With:
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Enhance your keyword research with powerful integrations that streamline your workflow
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Amazon Listing Analyzer", desc: "Identify gaps between ranking and listing quality.", href: "/listing-analyzer" },
                { title: "Amazon Listing Optimizer", desc: "Immediately apply improvements to dropping keywords.", href: "/solutions" },
                { title: "Amazon Listing Tracker", desc: "Track listing quality and spot content gaps early.", href: "/solutions" },
                { title: "Amazon Keyword Tracker", desc: "Monitor organic & sponsored rank changes daily.", href: "/solutions" },
              ].map((tool) => (
                <Link
                  key={tool.title}
                  href={tool.href}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition hover:border-indigo-200 hover:shadow-md"
                >
                  <p className="text-base font-bold text-[#0c1d52] group-hover:text-[#ef533e]">
                    {tool.title} →
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-bricolage)] text-3xl font-semibold text-[#0c1d52] sm:text-4xl">
                Outcomes
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  metric: "30% Increase in Listing Visibility",
                  body: "Targeted, data-backed keywords make your products easier for shoppers to find in search.",
                },
                {
                  metric: "2x More Clicks on Product Listings",
                  body: "Relevant buyer-intent keywords drive qualified traffic and higher click-through rates (CTR).",
                },
                {
                  metric: "Up to 25% Boost in Organic Sales",
                  body: "Rank for high-converting search terms without continually inflating your PPC ad spend.",
                },
              ].map((out) => (
                <div key={out.metric} className="rounded-2xl border border-slate-200/80 bg-white p-7 text-center">
                  <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-[#0c1d52] text-white">
                    <TrendingUp size={19} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0c1d52]">{out.metric}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{out.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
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

      {/* 9. INSIGHTFUL ARTICLES + NEWSLETTER */}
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
