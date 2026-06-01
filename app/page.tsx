"use client";

import { useState, useCallback } from "react";
import {
  TrendingUp,
  DollarSign,
  Users,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Inputs {
  arr: string;
  cogs: string;
  newCustomers: string;
  salesMarketingSpend: string;
  avgDealSize: string;
  churnRate: string;
  netNewMRR: string;
  beginningMRR: string;
  burnRate: string;
  cashOnHand: string;
}

interface Metrics {
  grossMargin: number;
  ltv: number;
  cac: number;
  ltvCacRatio: number;
  cacPayback: number;
  magicNumber: number;
  burnMultiple: number;
  runway: number;
  nrr: number;
  arrPerCustomer: number;
}

// ─── Slider / Number Input ────────────────────────────────────────────────────

function MetricInput({
  label,
  value,
  onChange,
  prefix,
  suffix,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      <div className="flex items-center gap-1.5">
        {prefix && (
          <span className="text-sm font-medium text-slate-400 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5">
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition bg-white"
          placeholder="0"
        />
        {suffix && (
          <span className="text-sm font-medium text-slate-400 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Score badge ──────────────────────────────────────────────────────────────

function ScoreBadge({ score, label }: { score: "great" | "good" | "warn" | "bad" | "na"; label: string }) {
  const configs = {
    great: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
    good: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", dot: "bg-blue-500" },
    warn: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-500" },
    bad: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", dot: "bg-red-500" },
    na: { bg: "bg-slate-50", text: "text-slate-500", border: "border-slate-200", dot: "bg-slate-300" },
  };
  const c = configs[score];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.bg} ${c.text} ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {label}
    </span>
  );
}

// ─── Metric Card ──────────────────────────────────────────────────────────────

function MetricCard({
  title,
  value,
  description,
  score,
  scoreLabel,
  benchmark,
}: {
  title: string;
  value: string;
  description: string;
  score: "great" | "good" | "warn" | "bad" | "na";
  scoreLabel: string;
  benchmark: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <ScoreBadge score={score} label={scoreLabel} />
      </div>
      <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
      <div className="space-y-1">
        <p className="text-xs text-slate-500">{description}</p>
        <p className="text-xs text-slate-400 font-medium">{benchmark}</p>
      </div>
    </div>
  );
}

// ─── Main calculation logic ───────────────────────────────────────────────────

function calculateMetrics(inputs: Inputs): Metrics {
  const arr = parseFloat(inputs.arr) || 0;
  const cogs = parseFloat(inputs.cogs) || 0;
  const newCustomers = parseFloat(inputs.newCustomers) || 0;
  const salesMarketingSpend = parseFloat(inputs.salesMarketingSpend) || 0;
  const avgDealSize = parseFloat(inputs.avgDealSize) || 0;
  const churnRate = parseFloat(inputs.churnRate) || 0;
  const netNewMRR = parseFloat(inputs.netNewMRR) || 0;
  const beginningMRR = parseFloat(inputs.beginningMRR) || 0;
  const burnRate = parseFloat(inputs.burnRate) || 0;
  const cashOnHand = parseFloat(inputs.cashOnHand) || 0;

  const grossMargin = arr > 0 ? ((arr - cogs) / arr) * 100 : 0;
  const cac = newCustomers > 0 ? salesMarketingSpend / newCustomers : 0;
  const ltv = churnRate > 0 && avgDealSize > 0 ? avgDealSize / (churnRate / 100) : 0;
  const ltvCacRatio = cac > 0 && ltv > 0 ? ltv / cac : 0;
  const cacPayback = avgDealSize > 0 && grossMargin > 0 ? cac / (avgDealSize * (grossMargin / 100)) : 0;
  const magicNumber = salesMarketingSpend > 0 ? (netNewMRR * 4) / salesMarketingSpend : 0;
  const burnMultiple = netNewMRR > 0 ? burnRate / netNewMRR : 0;
  const runway = burnRate > 0 ? cashOnHand / burnRate : 0;
  const nrr = beginningMRR > 0 ? ((beginningMRR + netNewMRR) / beginningMRR) * 100 : 0;
  const totalCustomers = arr > 0 && avgDealSize > 0 ? arr / avgDealSize : 0;
  const arrPerCustomer = totalCustomers > 0 ? arr / totalCustomers : avgDealSize;

  return {
    grossMargin,
    ltv,
    cac,
    ltvCacRatio,
    cacPayback,
    magicNumber,
    burnMultiple,
    runway,
    nrr,
    arrPerCustomer,
  };
}

function fmt(n: number, decimals = 1): string {
  if (!isFinite(n) || n === 0) return "—";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toFixed(decimals);
}

function fmtCurrency(n: number): string {
  if (!isFinite(n) || n === 0) return "—";
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

// ─── Calculator Section ───────────────────────────────────────────────────────

function Calculator() {
  const [inputs, setInputs] = useState<Inputs>({
    arr: "2400000",
    cogs: "480000",
    newCustomers: "80",
    salesMarketingSpend: "600000",
    avgDealSize: "30000",
    churnRate: "8",
    netNewMRR: "55000",
    beginningMRR: "180000",
    burnRate: "120000",
    cashOnHand: "3600000",
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const set = useCallback((key: keyof Inputs) => (v: string) => {
    setInputs((prev) => ({ ...prev, [key]: v }));
  }, []);

  const m = calculateMetrics(inputs);

  const gmScore = m.grossMargin >= 70 ? "great" : m.grossMargin >= 55 ? "good" : m.grossMargin >= 40 ? "warn" : m.grossMargin > 0 ? "bad" : "na";
  const ltvCacScore = m.ltvCacRatio >= 5 ? "great" : m.ltvCacRatio >= 3 ? "good" : m.ltvCacRatio >= 1.5 ? "warn" : m.ltvCacRatio > 0 ? "bad" : "na";
  const cacPaybackScore = m.cacPayback <= 12 ? "great" : m.cacPayback <= 18 ? "good" : m.cacPayback <= 24 ? "warn" : m.cacPayback > 0 ? "bad" : "na";
  const magicScore = m.magicNumber >= 1.5 ? "great" : m.magicNumber >= 0.75 ? "good" : m.magicNumber >= 0.5 ? "warn" : m.magicNumber > 0 ? "bad" : "na";
  const burnScore = m.burnMultiple <= 1 ? "great" : m.burnMultiple <= 1.5 ? "good" : m.burnMultiple <= 2 ? "warn" : m.burnMultiple > 0 ? "bad" : "na";
  const runwayScore = m.runway >= 18 ? "great" : m.runway >= 12 ? "good" : m.runway >= 6 ? "warn" : m.runway > 0 ? "bad" : "na";
  const nrrScore = m.nrr >= 120 ? "great" : m.nrr >= 110 ? "good" : m.nrr >= 100 ? "warn" : m.nrr > 0 ? "bad" : "na";
  const ltvScore = m.ltv > 0 ? (m.ltvCacRatio >= 3 ? "great" : m.ltvCacRatio >= 1.5 ? "good" : "warn") : "na";

  const overallHealth = (): { label: string; score: "great" | "good" | "warn" | "bad" | "na" } => {
    const scores = [gmScore, ltvCacScore, cacPaybackScore, magicScore, nrrScore].filter(s => s !== "na");
    if (scores.length === 0) return { label: "Enter your data", score: "na" };
    const pts: number[] = scores.map(s => s === "great" ? 3 : s === "good" ? 2 : s === "warn" ? 1 : 0);
    const avg = pts.reduce((a: number, b: number) => a + b, 0) / pts.length;
    if (avg >= 2.5) return { label: "Healthy", score: "great" };
    if (avg >= 1.8) return { label: "Good", score: "good" };
    if (avg >= 1.2) return { label: "Needs Work", score: "warn" };
    return { label: "Critical", score: "bad" };
  };

  const health = overallHealth();

  return (
    <section id="calculator" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Calculate your unit economics
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Enter your key metrics below. Results update in real time — no sign-up required.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Revenue & Costs</h3>
              <MetricInput label="Annual Recurring Revenue (ARR)" value={inputs.arr} onChange={set("arr")} prefix="$" hint="Your total annualized subscription revenue" />
              <MetricInput label="Cost of Goods Sold (COGS)" value={inputs.cogs} onChange={set("cogs")} prefix="$" hint="Hosting, support, infrastructure costs" />
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Acquisition</h3>
              <MetricInput label="New Customers (last 12 months)" value={inputs.newCustomers} onChange={set("newCustomers")} hint="Paid customers acquired" />
              <MetricInput label="Sales & Marketing Spend" value={inputs.salesMarketingSpend} onChange={set("salesMarketingSpend")} prefix="$" hint="Total S&M investment last 12 months" />
              <MetricInput label="Average Contract Value" value={inputs.avgDealSize} onChange={set("avgDealSize")} prefix="$" hint="Average ARR per new customer" />
            </div>

            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700 transition w-full"
            >
              {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {showAdvanced ? "Hide" : "Show"} advanced metrics
            </button>

            {showAdvanced && (
              <>
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                  <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Retention & Growth</h3>
                  <MetricInput label="Annual Churn Rate" value={inputs.churnRate} onChange={set("churnRate")} suffix="%" hint="% of customers lost per year" />
                  <MetricInput label="Net New MRR (last month)" value={inputs.netNewMRR} onChange={set("netNewMRR")} prefix="$" hint="New + expansion - churn MRR last month" />
                  <MetricInput label="Beginning MRR (last month)" value={inputs.beginningMRR} onChange={set("beginningMRR")} prefix="$" hint="MRR at start of last month" />
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                  <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Cash & Burn</h3>
                  <MetricInput label="Monthly Burn Rate" value={inputs.burnRate} onChange={set("burnRate")} prefix="$" hint="Net cash consumed per month" />
                  <MetricInput label="Cash on Hand" value={inputs.cashOnHand} onChange={set("cashOnHand")} prefix="$" hint="Total cash available today" />
                </div>
              </>
            )}
          </div>

          {/* Results */}
          <div className="lg:col-span-3 space-y-4">
            {/* Overall health banner */}
            <div className={`rounded-2xl p-5 border ${health.score === "great" ? "bg-emerald-50 border-emerald-200" : health.score === "good" ? "bg-blue-50 border-blue-200" : health.score === "warn" ? "bg-amber-50 border-amber-200" : health.score === "bad" ? "bg-red-50 border-red-200" : "bg-slate-50 border-slate-200"}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Overall Business Health</p>
                  <p className={`text-2xl font-bold mt-1 ${health.score === "great" ? "text-emerald-700" : health.score === "good" ? "text-blue-700" : health.score === "warn" ? "text-amber-700" : health.score === "bad" ? "text-red-700" : "text-slate-500"}`}>
                    {health.label}
                  </p>
                </div>
                <div className={`w-14 h-14 rounded-full flex items-center justify-center ${health.score === "great" ? "bg-emerald-100" : health.score === "good" ? "bg-blue-100" : health.score === "warn" ? "bg-amber-100" : health.score === "bad" ? "bg-red-100" : "bg-slate-100"}`}>
                  <BarChart3 size={24} className={health.score === "great" ? "text-emerald-600" : health.score === "good" ? "text-blue-600" : health.score === "warn" ? "text-amber-600" : health.score === "bad" ? "text-red-600" : "text-slate-400"} />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <MetricCard
                title="Gross Margin"
                value={m.grossMargin > 0 ? `${m.grossMargin.toFixed(1)}%` : "—"}
                description="Revenue remaining after COGS"
                score={gmScore}
                scoreLabel={gmScore === "great" ? "Excellent" : gmScore === "good" ? "Good" : gmScore === "warn" ? "Below avg" : gmScore === "bad" ? "Critical" : "N/A"}
                benchmark="Benchmark: 70–80% for top-tier SaaS"
              />
              <MetricCard
                title="LTV : CAC Ratio"
                value={m.ltvCacRatio > 0 ? `${m.ltvCacRatio.toFixed(1)}x` : "—"}
                description="Customer lifetime value vs. acquisition cost"
                score={ltvCacScore}
                scoreLabel={ltvCacScore === "great" ? "Excellent" : ltvCacScore === "good" ? "Good" : ltvCacScore === "warn" ? "Marginal" : ltvCacScore === "bad" ? "Poor" : "N/A"}
                benchmark="Benchmark: 3x minimum, 5x+ healthy"
              />
              <MetricCard
                title="Customer LTV"
                value={fmtCurrency(m.ltv)}
                description="Expected revenue per customer over lifetime"
                score={ltvScore}
                scoreLabel={ltvScore === "great" ? "Strong" : ltvScore === "good" ? "Solid" : ltvScore === "warn" ? "Review" : "N/A"}
                benchmark={`Based on ${parseFloat(inputs.churnRate) || 0}% annual churn`}
              />
              <MetricCard
                title="CAC Payback"
                value={m.cacPayback > 0 ? `${m.cacPayback.toFixed(1)} mo` : "—"}
                description="Months to recover customer acquisition cost"
                score={cacPaybackScore}
                scoreLabel={cacPaybackScore === "great" ? "Fast" : cacPaybackScore === "good" ? "Good" : cacPaybackScore === "warn" ? "Slow" : cacPaybackScore === "bad" ? "Too slow" : "N/A"}
                benchmark="Benchmark: ≤12 months for efficient growth"
              />
              <MetricCard
                title="Magic Number"
                value={m.magicNumber > 0 ? m.magicNumber.toFixed(2) : "—"}
                description="GTM efficiency: ARR gained per S&M dollar"
                score={magicScore}
                scoreLabel={magicScore === "great" ? "Excellent" : magicScore === "good" ? "Efficient" : magicScore === "warn" ? "Marginal" : magicScore === "bad" ? "Inefficient" : "N/A"}
                benchmark="Benchmark: 0.75+ solid, 1.5+ excellent"
              />
              <MetricCard
                title="Net Revenue Retention"
                value={m.nrr > 0 ? `${m.nrr.toFixed(1)}%` : "—"}
                description="Revenue retained + expanded from existing cohort"
                score={nrrScore}
                scoreLabel={nrrScore === "great" ? "World-class" : nrrScore === "good" ? "Strong" : nrrScore === "warn" ? "Flat" : nrrScore === "bad" ? "Shrinking" : "N/A"}
                benchmark="Benchmark: 100%+ good, 120%+ exceptional"
              />
              {showAdvanced && (
                <>
                  <MetricCard
                    title="Burn Multiple"
                    value={m.burnMultiple > 0 ? `${m.burnMultiple.toFixed(2)}x` : "—"}
                    description="Cash burned per $1 of net new ARR"
                    score={burnScore}
                    scoreLabel={burnScore === "great" ? "Efficient" : burnScore === "good" ? "Reasonable" : burnScore === "warn" ? "High" : burnScore === "bad" ? "Critical" : "N/A"}
                    benchmark="Benchmark: <1x great, 1–1.5x good"
                  />
                  <MetricCard
                    title="Runway"
                    value={m.runway > 0 ? `${m.runway.toFixed(0)} mo` : "—"}
                    description="Months of cash remaining at current burn"
                    score={runwayScore}
                    scoreLabel={runwayScore === "great" ? "Strong" : runwayScore === "good" ? "Comfortable" : runwayScore === "warn" ? "Tight" : runwayScore === "bad" ? "Urgent" : "N/A"}
                    benchmark="Benchmark: 18+ months ideal"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const features = [
  {
    icon: BarChart3,
    title: "8 key metrics, instantly",
    description: "Gross margin, LTV:CAC, CAC payback, magic number, burn multiple, NRR, runway — all in one view.",
  },
  {
    icon: Zap,
    title: "Real-time calculation",
    description: "Every metric updates as you type. No submissions, no delays. See the impact of every business decision instantly.",
  },
  {
    icon: TrendingUp,
    title: "Benchmark scoring",
    description: "Each metric is scored against industry benchmarks so you always know whether your numbers are best-in-class or need attention.",
  },
  {
    icon: Shield,
    title: "Scenario planning",
    description: "Test the impact of price changes, hiring plans, or new sales strategies before committing. Model confidence, not guesswork.",
  },
  {
    icon: Users,
    title: "Team collaboration",
    description: "Share live scenarios with your board, investors, or team. Everyone works from the same model, not different spreadsheets.",
  },
  {
    icon: Globe,
    title: "Investor-ready reports",
    description: "Export PDF reports formatted for board decks and investor updates. Show your metrics the way VCs want to see them.",
  },
];

const steps = [
  {
    step: "01",
    title: "Enter your numbers",
    description: "Input your ARR, COGS, S&M spend, and acquisition data. Takes under 2 minutes.",
  },
  {
    step: "02",
    title: "See your health score",
    description: "MarginMap instantly calculates 8 critical metrics and benchmarks each one against top-quartile SaaS.",
  },
  {
    step: "03",
    title: "Identify the lever",
    description: "The dashboard highlights your weakest metric so you know exactly what to fix — not just that something is off.",
  },
  {
    step: "04",
    title: "Model the fix",
    description: "Adjust inputs to test scenarios: what if churn drops 2%? What if CAC falls by 20%? See the ripple effect everywhere.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For founders exploring their unit economics.",
    features: [
      "Core 8-metric calculator",
      "Real-time benchmarks",
      "3 saved scenarios",
      "PDF export (watermarked)",
    ],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$49",
    period: "/month",
    description: "For Series A teams and finance leads.",
    features: [
      "Everything in Starter",
      "Unlimited saved scenarios",
      "Board-ready PDF exports",
      "Historical trend tracking",
      "CSV import",
      "Slack & Notion integration",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "/month",
    description: "For CFOs and finance teams at scale.",
    features: [
      "Everything in Growth",
      "Multi-entity consolidation",
      "Custom benchmarks by cohort",
      "SSO & audit logs",
      "Dedicated CSM",
      "API access",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <TrendingUp size={16} className="text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">MarginMap</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#calculator" className="hover:text-slate-900 transition">Calculator</a>
            <a href="#features" className="hover:text-slate-900 transition">Features</a>
            <a href="#pricing" className="hover:text-slate-900 transition">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#pricing" className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-900 transition">Sign in</a>
            <a
              href="#calculator"
              className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
            >
              Try free
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 rounded-full px-4 py-1.5 text-sm font-medium text-violet-700 mb-8">
            <span className="w-2 h-2 bg-violet-500 rounded-full" />
            Free to use — no credit card required
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.08] tracking-tight mb-6 text-balance">
            Know your SaaS<br />
            <span className="text-violet-600">unit economics</span><br />
            in minutes.
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            MarginMap calculates your gross margin, LTV:CAC, magic number, burn multiple, and 5 more critical metrics — then benchmarks each one against top-quartile SaaS. Stop guessing. Start knowing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#calculator"
              className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition inline-flex items-center justify-center gap-2"
            >
              Calculate for free <ArrowRight size={20} />
            </a>
            <a
              href="#how-it-works"
              className="border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 font-semibold px-8 py-4 rounded-xl text-lg transition inline-flex items-center justify-center gap-2"
            >
              See how it works
            </a>
          </div>
        </div>

        {/* Social proof strip */}
        <div className="max-w-3xl mx-auto mt-16">
          <p className="text-center text-sm text-slate-400 mb-6 font-medium uppercase tracking-wide">Trusted by 2,400+ SaaS founders and CFOs</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 items-center opacity-40 grayscale">
            {["Acme Corp", "Northstar", "Arclight", "Pinnacle", "Velos", "Brightfield"].map((name) => (
              <div key={name} className="text-center text-sm font-bold text-slate-700">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: "2,400+", label: "Teams using MarginMap" },
              { value: "8", label: "Core metrics tracked" },
              { value: "<2 min", label: "To your first insight" },
              { value: "$0", label: "To get started" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <Calculator />

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Everything a SaaS CFO needs
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              MarginMap is purpose-built for SaaS finance — not a spreadsheet template you adapt.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-sm transition-shadow">
                <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center mb-4">
                  <f.icon size={20} className="text-violet-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-slate-50 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">How it works</h2>
            <p className="text-lg text-slate-500">From raw numbers to strategic clarity in four steps.</p>
          </div>
          <div className="space-y-6">
            {steps.map((s, i) => (
              <div key={s.step} className="flex gap-6 items-start bg-white border border-slate-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{s.step}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-500">Start free. Upgrade when your team needs more.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-7 space-y-6 ${
                  plan.highlighted
                    ? "bg-violet-600 text-white ring-2 ring-violet-600"
                    : "bg-white border border-slate-200"
                }`}
              >
                <div>
                  <p className={`text-sm font-semibold uppercase tracking-wide ${plan.highlighted ? "text-violet-200" : "text-slate-500"}`}>
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className={`text-4xl font-extrabold ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className={`text-sm ${plan.highlighted ? "text-violet-200" : "text-slate-500"}`}>{plan.period}</span>
                    )}
                  </div>
                  <p className={`text-sm mt-1 ${plan.highlighted ? "text-violet-200" : "text-slate-500"}`}>{plan.description}</p>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle size={16} className={`mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-violet-200" : "text-violet-600"}`} />
                      <span className={plan.highlighted ? "text-violet-100" : "text-slate-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#calculator"
                  className={`block text-center font-semibold py-3 px-4 rounded-xl transition text-sm ${
                    plan.highlighted
                      ? "bg-white text-violet-600 hover:bg-violet-50"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-violet-600 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Know your numbers. Run a better business.
          </h2>
          <p className="text-lg text-violet-200 mb-10 max-w-xl mx-auto">
            Join 2,400+ SaaS founders and CFOs who use MarginMap to make faster, smarter financial decisions.
          </p>
          <a
            href="#calculator"
            className="bg-white text-violet-600 hover:bg-violet-50 font-bold px-10 py-4 rounded-xl text-lg transition inline-flex items-center gap-2"
          >
            Calculate for free <ArrowRight size={20} />
          </a>
          <p className="text-violet-300 text-sm mt-4">No credit card required. Free forever on Starter plan.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-100 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center">
              <TrendingUp size={12} className="text-white" />
            </div>
            <span className="font-bold text-slate-900">MarginMap</span>
          </div>
          <p className="text-sm text-slate-400">© 2026 MarginMap. Built by RichF Labs.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-700 transition">Privacy</a>
            <a href="#" className="hover:text-slate-700 transition">Terms</a>
            <a href="#" className="hover:text-slate-700 transition">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
