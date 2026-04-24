"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  ShieldAlert,
  Activity,
  MessageSquare,
  ToggleLeft,
  ToggleRight,
  Settings2,
  Eye,
  Zap,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Globe,
  Target,
  Wifi,
  Radio,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type AlertLevel = "critical" | "warning" | "info" | "neutral";
type FeedItem = {
  id: number;
  type: string;
  text: string;
  platform: string;
  time: string;
  alert: AlertLevel;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const FEED_ITEMS: FeedItem[] = [
  {
    id: 1,
    type: "competitor",
    text: "Competitor X just launched 'Auto-reply bot' feature targeting PhD students — directly overlaps our core value prop.",
    platform: "LinkedIn",
    time: "2m ago",
    alert: "critical",
  },
  {
    id: 2,
    type: "mention",
    text: "Viral mention on Reddit r/MachineLearning: 'Lumen AI just changed how I write my thesis. Citations actually work!'",
    platform: "Reddit",
    time: "8m ago",
    alert: "info",
  },
  {
    id: 3,
    type: "trend",
    text: "Trending Topic: #AIAgents surging +340% in 24h across academic Twitter. High-opportunity window.",
    platform: "Twitter/X",
    time: "15m ago",
    alert: "warning",
  },
  {
    id: 4,
    type: "mention",
    text: "Discord community inquiry: 10 users asking about pricing tiers simultaneously. Potential group discount opportunity.",
    platform: "Discord",
    time: "32m ago",
    alert: "neutral",
  },
  {
    id: 5,
    type: "sentiment",
    text: "Negative sentiment spike detected on TikTok: 3 videos comparing LumenAI load time unfavorably. AI response drafted.",
    platform: "TikTok",
    time: "1h ago",
    alert: "warning",
  },
  {
    id: 6,
    type: "trend",
    text: "LinkedIn algorithm shift detected: carousel posts +67% reach. Recommending pivot to carousel format this week.",
    platform: "LinkedIn",
    time: "2h ago",
    alert: "info",
  },
];

const COMPETITORS = [
  { name: "Competitor X", threat: 78, trend: "up", newFeature: "Auto-reply bot" },
  { name: "Elicit AI", threat: 55, trend: "stable", newFeature: "Literature maps" },
  { name: "Consensus AI", threat: 42, trend: "down", newFeature: "PDF summaries" },
  { name: "Scite.ai", threat: 35, trend: "stable", newFeature: "Citation analysis" },
];

const SENTIMENT_PLATFORMS = [
  { platform: "Twitter/X", score: 72, delta: +5 },
  { platform: "Reddit", score: 88, delta: +12 },
  { platform: "Discord", score: 65, delta: -3 },
  { platform: "LinkedIn", score: 81, delta: +8 },
  { platform: "TikTok", score: 54, delta: -18 },
];

const PLATFORM_COLORS: Record<string, string> = {
  "Twitter/X": "text-sky-400 bg-sky-400/10 border-sky-400/20",
  Reddit: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  Discord: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
  LinkedIn: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  TikTok: "text-pink-400 bg-pink-400/10 border-pink-400/20",
};

const ALERT_STYLES: Record<AlertLevel, string> = {
  critical: "bg-rose-500/10 border-rose-500/40 shadow-rose-500/5",
  warning: "bg-amber-500/10 border-amber-500/40 shadow-amber-500/5",
  info: "bg-emerald-500/10 border-emerald-500/40 shadow-emerald-500/5",
  neutral: "bg-charcoal-deep border-charcoal-light",
};

const ALERT_DOT: Record<AlertLevel, string> = {
  critical: "bg-rose-500",
  warning: "bg-amber-500",
  info: "bg-emerald-500",
  neutral: "bg-text-muted",
};

// ─── Subcomponents ────────────────────────────────────────────────────────────

function LivePulse() {
  return (
    <span className="relative inline-flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
    </span>
  );
}

function SentimentBar({ score, delta }: { score: number; delta: number }) {
  const color =
    score >= 75 ? "bg-emerald-500" : score >= 55 ? "bg-amber-500" : "bg-rose-500";
  return (
    <div className="w-full bg-charcoal-light/50 rounded-full h-1.5 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full rounded-full ${color}`}
      />
    </div>
  );
}

function ThreatMeter({ value }: { value: number }) {
  const color =
    value >= 70 ? "text-rose-500" : value >= 45 ? "text-amber-500" : "text-emerald-500";
  const barColor =
    value >= 70 ? "bg-rose-500" : value >= 45 ? "bg-amber-500" : "bg-emerald-500";
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 bg-charcoal-light/50 rounded-full h-1.5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${barColor}`}
        />
      </div>
      <span className={`text-sm font-bold tabular-nums ${color}`}>{value}</span>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function AIWatchDashboard() {
  const [autoMonitor, setAutoMonitor] = useState(true);
  const [autoRespond, setAutoRespond] = useState(false);
  const [competitorAlert, setCompetitorAlert] = useState(true);
  const [sensitivity, setSensitivity] = useState(85);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [tickCount, setTickCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Mark as mounted to avoid hydration mismatch with toLocaleTimeString
  useEffect(() => {
    setMounted(true);
  }, []);

  // Live clock tick for "last refreshed" feel
  useEffect(() => {
    const interval = setInterval(() => {
      setTickCount((c) => c + 1);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setLastRefresh(new Date());
    }, 1200);
  };

  const filters = ["all", "competitor", "mention", "trend", "sentiment"];
  const filteredFeed =
    activeFilter === "all"
      ? FEED_ITEMS
      : FEED_ITEMS.filter((item) => item.type === activeFilter);

  const overallSentiment = Math.round(
    SENTIMENT_PLATFORMS.reduce((acc, p) => acc + p.score, 0) / SENTIMENT_PLATFORMS.length
  );

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
            <Brain className="w-6 h-6 text-gold" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-charcoal-deep" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text-light flex items-center gap-2">
              AI Agentic Watch
              <span className="hidden sm:inline-flex items-center gap-1.5 ml-2 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                <LivePulse />
                Live
              </span>
            </h1>
            <p className="text-text-muted text-sm">
              Autonomous Surveillance &amp; Intelligence Engine — Monitoring 10 channels
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <Clock className="w-3.5 h-3.5" />
            {mounted
              ? `Refreshed ${lastRefresh.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
              : "Refreshed —"}
          </div>
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-3 py-2 bg-charcoal-mid border border-charcoal-light rounded-lg text-text-main hover:text-gold hover:border-gold/40 transition-colors text-sm font-medium"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* ── KPI Row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Global Sentiment",
            value: `${overallSentiment}%`,
            icon: Activity,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
            sub: "+4% vs yesterday",
            subColor: "text-emerald-400",
          },
          {
            label: "Active Threats",
            value: "2",
            icon: ShieldAlert,
            color: "text-rose-400",
            bg: "bg-rose-400/10",
            sub: "1 critical, 1 warning",
            subColor: "text-rose-400",
          },
          {
            label: "Signals Captured",
            value: "147",
            icon: Radio,
            color: "text-gold",
            bg: "bg-gold/10",
            sub: "Last 24 hours",
            subColor: "text-text-muted",
          },
          {
            label: "AI Responses Queued",
            value: "3",
            icon: MessageSquare,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
            sub: "Awaiting approval",
            subColor: "text-blue-400",
          },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-charcoal-mid border border-charcoal-light rounded-xl p-5 hover:border-gold/30 transition-colors group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${kpi.bg}`}>
                  <Icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
              </div>
              <p className="text-xs text-text-muted uppercase tracking-wider font-bold mb-1">
                {kpi.label}
              </p>
              <p className="text-3xl font-bold text-text-light">{kpi.value}</p>
              <p className={`text-xs mt-2 font-medium ${kpi.subColor}`}>{kpi.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* ── Main Grid: Feed + Right Column ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ─── Intelligence Feed ─── */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Feed header + filters */}
          <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-text-light flex items-center gap-2">
                <Globe className="w-5 h-5 text-gold" />
                Global Intelligence Feed
              </h2>
              <span className="text-xs text-text-muted flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5 text-emerald-500" /> 10 channels
              </span>
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                    activeFilter === f
                      ? "bg-gold text-charcoal-deep"
                      : "bg-charcoal-deep border border-charcoal-light text-text-muted hover:border-gold/40 hover:text-text-light"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Feed items */}
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredFeed.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className={`p-4 rounded-xl border shadow-sm ${ALERT_STYLES[item.alert]} group cursor-pointer hover:scale-[1.01] transition-transform`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1.5 flex-shrink-0">
                      <span className={`block w-2 h-2 rounded-full ${ALERT_DOT[item.alert]}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            PLATFORM_COLORS[item.platform] ??
                            "text-text-muted bg-charcoal-light/30 border-charcoal-light"
                          }`}
                        >
                          {item.platform}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-text-muted">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </div>
                      </div>
                      <p className="text-sm text-text-light leading-relaxed">{item.text}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredFeed.length === 0 && (
              <div className="text-center py-12 text-text-muted">
                <Eye className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No signals match this filter.</p>
              </div>
            )}
          </div>
        </div>

        {/* ─── Right Column ─── */}
        <div className="flex flex-col gap-6">

          {/* Agent Directives */}
          <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-5">
            <h2 className="text-base font-bold text-text-light mb-5 flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-gold" />
              Agent Directives
            </h2>

            <div className="space-y-5">
              {[
                {
                  label: "Auto-Monitoring",
                  desc: "24/7 surveillance",
                  icon: Activity,
                  iconColor: "text-emerald-500",
                  val: autoMonitor,
                  set: setAutoMonitor,
                },
                {
                  label: "Auto-Responder",
                  desc: "Draft replies automatically",
                  icon: MessageSquare,
                  iconColor: "text-blue-400",
                  val: autoRespond,
                  set: setAutoRespond,
                },
                {
                  label: "Competitor Alerts",
                  desc: "Notify on rival moves",
                  icon: Target,
                  iconColor: "text-rose-400",
                  val: competitorAlert,
                  set: setCompetitorAlert,
                },
              ].map(({ label, desc, icon: Icon, iconColor, val, set }) => (
                <div key={label} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 flex-shrink-0 ${iconColor}`} />
                    <div>
                      <p className="text-sm font-semibold text-text-light">{label}</p>
                      <p className="text-xs text-text-muted">{desc}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => set(!val)}
                    className="flex-shrink-0"
                    aria-label={`Toggle ${label}`}
                  >
                    {val ? (
                      <ToggleRight className="w-9 h-9 text-gold" />
                    ) : (
                      <ToggleLeft className="w-9 h-9 text-charcoal-light" />
                    )}
                  </button>
                </div>
              ))}

              <div className="pt-4 border-t border-charcoal-light">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-semibold text-text-light flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                    Audit Sensitivity
                  </p>
                  <span className="text-sm font-bold text-gold">{sensitivity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sensitivity}
                  onChange={(e) => setSensitivity(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-charcoal-deep rounded-lg appearance-none cursor-pointer accent-gold"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1.5">
                  <span>Lenient</span>
                  <span>Maximum</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sentiment Monitor */}
          <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-5">
            <h2 className="text-base font-bold text-text-light mb-1 flex items-center gap-2">
              <Activity className="w-4 h-4 text-gold" />
              Sentiment Monitor
            </h2>
            <p className="text-xs text-text-muted mb-5">Brand perception across platforms</p>

            <div className="space-y-4">
              {SENTIMENT_PLATFORMS.map((p) => (
                <div key={p.platform}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-text-main">{p.platform}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-text-light">{p.score}%</span>
                      <span
                        className={`text-xs flex items-center gap-0.5 font-bold ${
                          p.delta > 0 ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {p.delta > 0 ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {Math.abs(p.delta)}%
                      </span>
                    </div>
                  </div>
                  <SentimentBar score={p.score} delta={p.delta} />
                </div>
              ))}
            </div>
          </div>

          {/* Competitor Radar */}
          <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-5">
            <h2 className="text-base font-bold text-text-light mb-1 flex items-center gap-2">
              <Zap className="w-4 h-4 text-gold" />
              Competitor Radar
            </h2>
            <p className="text-xs text-text-muted mb-5">Threat level by rival</p>

            <div className="space-y-4">
              {COMPETITORS.map((c) => (
                <div key={c.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div>
                      <span className="text-sm font-semibold text-text-light">{c.name}</span>
                      <p className="text-xs text-text-muted truncate max-w-[140px]">
                        {c.newFeature}
                      </p>
                    </div>
                    <span
                      className={`flex items-center gap-1 text-xs font-bold ${
                        c.trend === "up"
                          ? "text-rose-400"
                          : c.trend === "down"
                          ? "text-emerald-400"
                          : "text-text-muted"
                      }`}
                    >
                      {c.trend === "up" ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : c.trend === "down" ? (
                        <TrendingDown className="w-3 h-3" />
                      ) : (
                        <Activity className="w-3 h-3" />
                      )}
                      {c.trend}
                    </span>
                  </div>
                  <ThreatMeter value={c.threat} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
