import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Sparkles, X, Maximize2, Minimize2, History, Pin, PinOff,
  Copy, ThumbsUp, ThumbsDown, Share2, ExternalLink, Volume2,
  FileText, Send, Square, Plus, ArrowLeft, Search,
  Database, Calculator, BarChart2, Check, ChevronDown,
  RotateCcw, BookOpen, Download,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import type { PinnedQuery } from "./DashboardLayout";

// ─── Types ────────────────────────────────────────────────────────────────────

export type PanelMode = "closed" | "panel" | "fullscreen";

interface Source { id: string; title: string; description: string }
interface Artifact { kind: "chart" | "table"; title: string; pinned: boolean }
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  artifact?: Artifact;
  sources?: Source[];
  followups?: string[];
  feedback: "up" | "down" | null;
  copied: boolean;
}
interface Session {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Static fixtures ──────────────────────────────────────────────────────────

const CHART_DATA = [
  { name: "Jan", approved: 4200, declined: 580 },
  { name: "Feb", approved: 3800, declined: 620 },
  { name: "Mar", approved: 4100, declined: 490 },
  { name: "Apr", approved: 4500, declined: 510 },
  { name: "May", approved: 4700, declined: 440 },
  { name: "Jun", approved: 4900, declined: 420 },
];

const TABLE_DATA = [
  { merchant: "Amazon Store", approvalRate: "92.5%", declineRate: "7.5%", totalCount: 15432 },
  { merchant: "Best Buy", approvalRate: "89.2%", declineRate: "10.8%", totalCount: 12890 },
  { merchant: "Target", approvalRate: "91.8%", declineRate: "8.2%", totalCount: 14221 },
  { merchant: "Walmart", approvalRate: "88.5%", declineRate: "11.5%", totalCount: 18654 },
  { merchant: "Costco", approvalRate: "94.1%", declineRate: "5.9%", totalCount: 9820 },
];

const SEED_SUGGESTIONS = [
  "Show authorization rates by merchant this month",
  "Visualize decline trends over the last 90 days",
  "Break down refund rate by processor",
  "Compare capture amounts by currency",
];

const SOURCES: Source[] = [
  { id: "s1", title: "VIA Payment Transaction Ledger", description: "Real-time authorization and settlement data, refreshed every 15 minutes." },
  { id: "s2", title: "Merchant Performance Dataset", description: "Aggregated merchant-level metrics computed daily from transaction events." },
  { id: "s3", title: "Visa Risk Score Signals", description: "Decline reason codes and fraud indicators from Visa Risk Engine." },
];

const THINKING_STEPS = [
  { label: "Parsing your query", Icon: Search },
  { label: "Querying payment database", Icon: Database },
  { label: "Computing metrics", Icon: Calculator },
  { label: "Building visualization", Icon: BarChart2 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function uid(): string { return Math.random().toString(36).slice(2); }

function generateTitle(q: string): string {
  const l = q.toLowerCase();
  if (l.includes("authoriz")) return "Authorization Rate Analysis";
  if (l.includes("decline")) return "Decline Trends Overview";
  if (l.includes("refund")) return "Refund Rate Breakdown";
  if (l.includes("capture")) return "Capture Amount Analysis";
  if (l.includes("merchant")) return "Merchant Performance Report";
  if (l.includes("fraud")) return "Fraud Detection Insights";
  if (l.includes("currency")) return "Currency Distribution Report";
  const snippet = q.split(" ").slice(0, 5).join(" ");
  return snippet.charAt(0).toUpperCase() + snippet.slice(1);
}

function generateFollowups(q: string): string[] {
  const l = q.toLowerCase();
  if (l.includes("authoriz") || l.includes("decline"))
    return ["Break down by card type", "Compare to last quarter", "Show top 10 declined merchants"];
  if (l.includes("merchant"))
    return ["Filter by region", "Show monthly trend", "Add fraud metrics"];
  if (l.includes("refund"))
    return ["Show refund reason codes", "Compare by product category", "Trend over 6 months"];
  return ["Add a comparison period", "Break down by processor", "Export this as CSV"];
}

function generateResponse(q: string): { content: string; artifactKind: "chart" | "table" } {
  const l = q.toLowerCase();
  if (l.includes("merchant") || l.includes("refund") || l.includes("processor") || l.includes("currency")) {
    return {
      content: "Here is the breakdown across merchants for the selected period. Costco leads with a 94.1% approval rate, while Walmart has the highest volume at 18,654 transactions. Decline rates have improved across all merchants compared to the prior quarter — a positive overall trend.",
      artifactKind: "table",
    };
  }
  return {
    content: "Authorization rates have trended upward over the past 6 months, reaching a peak of 4,900 approved transactions in June with only 420 declines — the lowest in the period. This represents a 27.6% improvement in approval quality compared to January, driven by stronger cardholder data quality and fewer risk signals.",
    artifactKind: "chart",
  };
}

function fmtTime(d: Date): string {
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function fmtHistDate(d: Date): string {
  const diff = Math.floor((Date.now() - d.getTime()) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ChartArtifact() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={CHART_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip contentStyle={{ fontSize: 12 }} />
        <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
        <Area type="monotone" dataKey="approved" stroke="#1434CB" fill="#1434CB" fillOpacity={0.1} name="Approved" />
        <Area type="monotone" dataKey="declined" stroke="#d4183d" fill="#d4183d" fillOpacity={0.1} name="Declined" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function TableArtifact() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr>
            <th className="px-3 py-2 font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#888] uppercase tracking-[0.3px] bg-[#fafafa]">Merchant</th>
            <th className="px-3 py-2 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#888] uppercase tracking-[0.3px] bg-[#fafafa]">Approval</th>
            <th className="px-3 py-2 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#888] uppercase tracking-[0.3px] bg-[#fafafa]">Decline</th>
            <th className="px-3 py-2 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#888] uppercase tracking-[0.3px] bg-[#fafafa]">Volume</th>
          </tr>
        </thead>
        <tbody>
          {TABLE_DATA.map((row, i) => (
            <tr key={i} className="border-t border-[rgba(0,0,0,0.05)] hover:bg-[#fafafa] transition-colors">
              <td className="px-3 py-2 font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-black">{row.merchant}</td>
              <td className="px-3 py-2 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#2e7d32]">{row.approvalRate}</td>
              <td className="px-3 py-2 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#d4183d]">{row.declineRate}</td>
              <td className="px-3 py-2 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#444]">{row.totalCount.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface ActionBtnProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
  danger?: boolean;
}
function ActionBtn({ icon, label, onClick, active, danger }: ActionBtnProps) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`flex items-center gap-1 px-2 py-1 rounded-[6px] font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] transition-all ${
        active && danger ? "bg-[#fff0f2] text-[#d4183d]"
        : active ? "bg-[#f0f3ff] text-[#1434CB]"
        : "text-[#888] hover:bg-[#f0f0f0] hover:text-[#333]"
      }`}
    >
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </button>
  );
}

interface ThinkingIndicatorProps { progress: number }
function ThinkingIndicator({ progress }: ThinkingIndicatorProps) {
  return (
    <div className="flex gap-3 px-1">
      <div className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-[#1434CB] to-[#6B8EFF] flex items-center justify-center">
        <Sparkles className="w-3 h-3 text-white animate-pulse" />
      </div>
      <div className="flex-1 pt-0.5 space-y-2">
        {THINKING_STEPS.map((step, i) => {
          if (i > progress) return null;
          const done = i < progress;
          const active = i === progress;
          const { Icon, label } = step;
          return (
            <div
              key={i}
              className={`flex items-center gap-2.5 transition-all duration-300 ${
                done ? "opacity-40" : "opacity-100"
              }`}
            >
              <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                done ? "bg-green-100" : active ? "bg-[#e0e7ff] animate-pulse" : "bg-[#f5f5f5]"
              }`}>
                {done
                  ? <Check className="w-2.5 h-2.5 text-green-600" />
                  : <Icon className={`w-2.5 h-2.5 ${active ? "text-[#1434CB]" : "text-[#ccc]"}`} />}
              </div>
              <span className={`font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] ${
                done ? "text-[#aaa]" : active ? "text-[#1434CB]" : "text-[#ccc]"
              }`}>
                {label}
                {active && (
                  <span className="inline-flex gap-0.5 ml-1.5 items-center">
                    {[0, 1, 2].map(j => (
                      <span
                        key={j}
                        className="w-1 h-1 bg-[#1434CB] rounded-full animate-bounce"
                        style={{ animationDelay: `${j * 150}ms` }}
                      />
                    ))}
                  </span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface MsgBubbleProps {
  message: Message;
  sourcesOpen: boolean;
  onToggleSources: () => void;
  onFeedback: (k: "up" | "down") => void;
  onCopy: () => void;
  onPin: () => void;
  onSuggestion: (text: string) => void;
}
function MsgBubble({ message: m, sourcesOpen, onToggleSources, onFeedback, onCopy, onPin, onSuggestion }: MsgBubbleProps) {
  if (m.role === "user") {
    return (
      <div className="flex justify-end px-1">
        <div className="max-w-[80%] bg-[#1434CB] text-white px-4 py-2.5 rounded-[14px] rounded-tr-[4px] shadow-sm">
          <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] leading-relaxed">{m.content}</p>
          <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[10px] text-white/50 mt-1 text-right">{fmtTime(m.timestamp)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 px-1">
      <div className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-[#1434CB] to-[#6B8EFF] flex items-center justify-center shadow-sm">
        <Sparkles className="w-3 h-3 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        {/* Response text */}
        <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#1a1a1a] leading-relaxed mb-3">{m.content}</p>

        {/* Artifact */}
        {m.artifact && (
          <div className="border border-[rgba(0,0,0,0.1)] rounded-[10px] overflow-hidden mb-3 bg-white shadow-sm">
            <div className="flex items-center justify-between px-3 py-2 border-b border-[rgba(0,0,0,0.06)] bg-gradient-to-r from-[#fafafa] to-white">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1434CB]" />
                <span className="font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#333]">{m.artifact.title}</span>
              </div>
              <button
                onClick={onPin}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-[11px] font-['Visa_Dialect_UI:medium',sans-serif] transition-all ${
                  m.artifact.pinned
                    ? "text-[#888] bg-[#f5f5f5]"
                    : "text-[#1434CB] hover:bg-[#f0f3ff] border border-[#1434CB]/20 hover:border-[#1434CB]/40"
                }`}
              >
                {m.artifact.pinned
                  ? <><PinOff className="w-3 h-3" /> Pinned</>
                  : <><Pin className="w-3 h-3" /> Pin to dashboard</>}
              </button>
            </div>
            <div className="p-3">
              {m.artifact.kind === "chart" ? <ChartArtifact /> : <TableArtifact />}
            </div>
          </div>
        )}

        {/* Quick actions */}
        <div className="flex items-center flex-wrap gap-0.5 mb-3 -ml-1.5">
          <ActionBtn
            icon={m.copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
            label={m.copied ? "Copied" : "Copy"}
            onClick={onCopy}
            active={m.copied}
          />
          <ActionBtn
            icon={<ThumbsUp className="w-3.5 h-3.5" />}
            label="Helpful"
            onClick={() => onFeedback("up")}
            active={m.feedback === "up"}
          />
          <ActionBtn
            icon={<ThumbsDown className="w-3.5 h-3.5" />}
            label="Not helpful"
            onClick={() => onFeedback("down")}
            active={m.feedback === "down"}
            danger
          />
          <ActionBtn icon={<Share2 className="w-3.5 h-3.5" />} label="Share" onClick={() => {}} />
          <ActionBtn icon={<ExternalLink className="w-3.5 h-3.5" />} label="Edit in Pages" onClick={() => {}} />
          <ActionBtn icon={<Volume2 className="w-3.5 h-3.5" />} label="Read aloud" onClick={() => {}} />
          <ActionBtn icon={<Download className="w-3.5 h-3.5" />} label="Export to Word" onClick={() => {}} />
        </div>

        {/* Sources */}
        {m.sources && m.sources.length > 0 && (
          <div className="mb-3">
            <button
              onClick={onToggleSources}
              className="flex items-center gap-1.5 font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#888] hover:text-[#555] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {m.sources.length} source{m.sources.length !== 1 ? "s" : ""}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${sourcesOpen ? "rotate-180" : ""}`} />
            </button>
            {sourcesOpen && (
              <div className="mt-2 space-y-1.5 pl-1">
                {m.sources.map((src, i) => (
                  <div key={src.id} className="flex gap-2.5 px-3 py-2 bg-[#f9f9f9] rounded-[8px] border border-[rgba(0,0,0,0.05)]">
                    <span className="font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#bbb] shrink-0 mt-0.5 w-4 text-right">{i + 1}</span>
                    <div>
                      <p className="font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#333]">{src.title}</p>
                      <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#888] mt-0.5">{src.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Follow-up chips */}
        {m.followups && m.followups.length > 0 && (
          <div className="mb-2">
            <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[10px] text-[#bbb] uppercase tracking-[0.4px] mb-2">Suggested follow-ups</p>
            <div className="flex flex-wrap gap-1.5">
              {m.followups.map((f, i) => (
                <button
                  key={i}
                  onClick={() => onSuggestion(f)}
                  className="px-3 py-1.5 bg-white border border-[rgba(0,0,0,0.1)] rounded-full font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#555] hover:border-[#1434CB]/40 hover:text-[#1434CB] hover:bg-[#f0f3ff] transition-all shadow-sm"
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[10px] text-[#ccc] mt-1">{fmtTime(m.timestamp)}</p>
      </div>
    </div>
  );
}

// ─── Main panel ───────────────────────────────────────────────────────────────

export interface NLQSidePanelProps {
  mode: PanelMode;
  onClose: () => void;
  onToggleFullscreen: () => void;
  onPinQuery: (q: PinnedQuery) => void;
}

export function NLQSidePanel({ mode, onClose, onToggleFullscreen, onPinQuery }: NLQSidePanelProps) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [viewingSessionId, setViewingSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingProgress, setThinkingProgress] = useState(0);
  const [showHistory, setShowHistory] = useState(false);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const viewedSession = sessions.find(s => s.id === viewingSessionId) ?? null;
  const currentSession = sessions.find(s => s.id === currentSessionId) ?? null;
  const isViewingHistory = viewingSessionId !== null && viewingSessionId !== currentSessionId;
  const displayedMessages = showHistory ? [] : (viewedSession?.messages ?? []);
  const historyList = sessions.filter(s => s.id !== currentSessionId).slice(0, 5);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayedMessages.length, isThinking]);

  useEffect(() => {
    if (mode !== "closed") {
      const t = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(t);
    }
  }, [mode]);

  const stopThinking = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsThinking(false);
    setThinkingProgress(0);
  }, []);

  const resizeTextarea = () => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  };

  const handleSubmit = useCallback(() => {
    const q = input.trim();
    if (!q || isThinking) return;
    setInput("");
    setShowHistory(false);
    setTimeout(resizeTextarea, 0);

    const now = new Date();
    let targetId = viewingSessionId ?? currentSessionId;

    if (!targetId) {
      const ns: Session = { id: uid(), title: generateTitle(q), messages: [], createdAt: now, updatedAt: now };
      setSessions([ns]);
      setCurrentSessionId(ns.id);
      setViewingSessionId(ns.id);
      targetId = ns.id;
    } else if (isViewingHistory) {
      setCurrentSessionId(targetId);
    }

    const captured = targetId;

    const userMsg: Message = {
      id: uid(), role: "user", content: q, timestamp: now, feedback: null, copied: false,
    };
    setSessions(prev => prev.map(s => {
      if (s.id !== captured) return s;
      return {
        ...s,
        title: s.messages.length === 0 ? generateTitle(q) : s.title,
        messages: [...s.messages, userMsg],
        updatedAt: now,
      };
    }));

    setIsThinking(true);
    setThinkingProgress(0);
    let step = 0;
    const tick = () => {
      if (step < THINKING_STEPS.length) {
        setThinkingProgress(step);
        step++;
        timerRef.current = setTimeout(tick, 500 + Math.random() * 200);
      } else {
        const { content, artifactKind } = generateResponse(q);
        const aiMsg: Message = {
          id: uid(),
          role: "assistant",
          content,
          timestamp: new Date(),
          artifact: { kind: artifactKind, title: generateTitle(q), pinned: false },
          sources: SOURCES,
          followups: generateFollowups(q),
          feedback: null,
          copied: false,
        };
        setSessions(prev => prev.map(s => {
          if (s.id !== captured) return s;
          return { ...s, messages: [...s.messages, aiMsg], updatedAt: new Date() };
        }));
        setIsThinking(false);
        setThinkingProgress(0);
      }
    };
    timerRef.current = setTimeout(tick, 350);
  }, [input, isThinking, viewingSessionId, currentSessionId, isViewingHistory]);

  const handleNewConversation = useCallback(() => {
    stopThinking();
    const ns: Session = { id: uid(), title: "New conversation", messages: [], createdAt: new Date(), updatedAt: new Date() };
    setSessions(prev => [ns, ...prev].slice(0, 6));
    setCurrentSessionId(ns.id);
    setViewingSessionId(ns.id);
    setInput("");
    setShowHistory(false);
  }, [stopThinking]);

  const handleViewSession = useCallback((id: string) => {
    setViewingSessionId(id);
    setShowHistory(false);
  }, []);

  const handleReturnToCurrent = useCallback(() => {
    if (currentSessionId) {
      setViewingSessionId(currentSessionId);
    } else {
      handleNewConversation();
    }
  }, [currentSessionId, handleNewConversation]);

  const handlePin = useCallback((messageId: string) => {
    setSessions(prev => prev.map(s => {
      if (s.id !== viewingSessionId) return s;
      return {
        ...s,
        messages: s.messages.map(m => {
          if (m.id !== messageId || !m.artifact) return m;
          if (!m.artifact.pinned) {
            onPinQuery({ id: messageId, query: m.artifact.title, timestamp: m.timestamp, showChart: m.artifact.kind === "chart" });
          }
          return { ...m, artifact: { ...m.artifact, pinned: !m.artifact.pinned } };
        }),
      };
    }));
  }, [viewingSessionId, onPinQuery]);

  const handleFeedback = useCallback((messageId: string, kind: "up" | "down") => {
    setSessions(prev => prev.map(s => ({
      ...s,
      messages: s.messages.map(m => m.id === messageId ? { ...m, feedback: m.feedback === kind ? null : kind } : m),
    })));
  }, []);

  const handleCopy = useCallback((messageId: string, content: string) => {
    navigator.clipboard.writeText(content).catch(() => {});
    setSessions(prev => prev.map(s => ({
      ...s, messages: s.messages.map(m => m.id === messageId ? { ...m, copied: true } : m),
    })));
    setTimeout(() => {
      setSessions(prev => prev.map(s => ({
        ...s, messages: s.messages.map(m => m.id === messageId ? { ...m, copied: false } : m),
      })));
    }, 2000);
  }, []);

  const handleSuggestion = useCallback((text: string) => {
    setInput(text);
    setTimeout(() => { inputRef.current?.focus(); resizeTextarea(); }, 0);
    setShowHistory(false);
  }, []);

  const toggleSources = useCallback((id: string) => {
    setExpandedSources(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(); }
  };

  if (mode === "closed") return null;

  const isWide = mode === "fullscreen";

  return (
    <>
      {/* Fullscreen backdrop */}
      {isWide && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        className={`
          fixed top-0 right-0 h-screen z-50 flex flex-col bg-white
          border-l border-[rgba(0,0,0,0.1)] shadow-2xl
          transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]
          ${isWide ? "w-full" : "w-[480px]"}
        `}
      >
        {/* ── Header ── */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(0,0,0,0.08)] bg-white shrink-0">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#1434CB] to-[#6B8EFF] shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[14px] text-black truncate leading-tight">
                {viewedSession?.title ?? "AI Query Assistant"}
              </h2>
              {viewedSession && (
                <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#888] leading-tight">
                  {viewedSession.messages.length} message{viewedSession.messages.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              onClick={() => setShowHistory(!showHistory)}
              title="Query history"
              className={`relative p-1.5 rounded-[6px] transition-colors ${
                showHistory ? "bg-[#1434CB] text-white" : "text-[#666] hover:bg-[#f0f0f0]"
              }`}
            >
              <History className="w-4 h-4" />
              {historyList.length > 0 && !showHistory && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#d4183d] text-white rounded-full text-[8px] flex items-center justify-center font-bold leading-none">
                  {historyList.length}
                </span>
              )}
            </button>
            <button
              onClick={handleNewConversation}
              title="New conversation"
              className="p-1.5 text-[#666] hover:bg-[#f0f0f0] rounded-[6px] transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={onToggleFullscreen}
              title={isWide ? "Exit fullscreen" : "Fullscreen"}
              className="p-1.5 text-[#666] hover:bg-[#f0f0f0] rounded-[6px] transition-colors"
            >
              {isWide ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button onClick={onClose} title="Close" className="p-1.5 text-[#666] hover:bg-[#f0f0f0] rounded-[6px] transition-colors ml-0.5">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ── Return-to-current banner ── */}
        {isViewingHistory && (
          <div className="flex items-center gap-2 px-4 py-2 bg-[#fffbea] border-b border-[#ffe58a] shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-[#d4a017] shrink-0" />
            <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#7a5c00] flex-1">
              Viewing a past conversation
            </span>
            <button
              onClick={handleReturnToCurrent}
              className="flex items-center gap-1.5 font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#1434CB] hover:underline shrink-0"
            >
              <ArrowLeft className="w-3 h-3" />
              Back to current
            </button>
          </div>
        )}

        {/* ── History list ── */}
        {showHistory ? (
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 pt-4 pb-2">
              <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[13px] text-black">
                Recent conversations
              </h3>
              <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#888] mt-0.5">
                Click any conversation to continue it
              </p>
            </div>
            {/* Current session preview */}
            {currentSession && currentSession.messages.length > 0 && (
              <div className="mx-4 mb-2">
                <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[10px] text-[#bbb] uppercase tracking-[0.4px] mb-1.5">Current</p>
                <button
                  onClick={() => { setViewingSessionId(currentSession.id); setShowHistory(false); }}
                  className="w-full flex items-start gap-3 p-3 bg-[#f0f3ff] border border-[#1434CB]/20 rounded-[10px] text-left"
                >
                  <div className="mt-0.5 p-1.5 rounded-full bg-[#1434CB]/10">
                    <Sparkles className="w-3 h-3 text-[#1434CB]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-['Visa_Dialect_UI:medium',sans-serif] text-[13px] text-black truncate">{currentSession.title}</p>
                    <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#888]">
                      {currentSession.messages.length} messages · {fmtHistDate(currentSession.updatedAt)}
                    </p>
                  </div>
                </button>
              </div>
            )}
            {historyList.length === 0 ? (
              <div className="px-4 py-12 text-center">
                <History className="w-8 h-8 text-[#e0e0e0] mx-auto mb-3" />
                <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] text-[#888]">No past conversations yet</p>
                <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#bbb] mt-1">Past sessions will appear here</p>
              </div>
            ) : (
              <div className="px-4 pb-4">
                <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[10px] text-[#bbb] uppercase tracking-[0.4px] mb-1.5">Past</p>
                <div className="space-y-1.5">
                  {historyList.map(s => (
                    <button
                      key={s.id}
                      onClick={() => handleViewSession(s.id)}
                      className="w-full flex items-start gap-3 p-3 bg-white border border-[rgba(0,0,0,0.08)] rounded-[10px] hover:border-[#1434CB]/30 hover:bg-[#fafbff] transition-all text-left group"
                    >
                      <div className="mt-0.5 p-1.5 rounded-full bg-[#f5f5f5] group-hover:bg-[#e0e7ff] transition-colors">
                        <Sparkles className="w-3 h-3 text-[#888] group-hover:text-[#1434CB] transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-['Visa_Dialect_UI:medium',sans-serif] text-[13px] text-black truncate">{s.title}</p>
                        <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#888]">
                          {s.messages.length} message{s.messages.length !== 1 ? "s" : ""} · {fmtHistDate(s.updatedAt)}
                        </p>
                        {s.messages[0] && (
                          <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#bbb] truncate mt-0.5">
                            {s.messages[0].content}
                          </p>
                        )}
                      </div>
                      <RotateCcw className="w-3.5 h-3.5 text-[#ccc] group-hover:text-[#888] mt-0.5 shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ── Conversation area ── */
          <div className="flex-1 overflow-y-auto">
            {displayedMessages.length === 0 && !isThinking ? (
              /* Empty state */
              <div className={`flex flex-col items-center justify-center min-h-full px-6 py-10 ${isWide ? "max-w-2xl mx-auto w-full" : ""}`}>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1434CB] to-[#6B8EFF] flex items-center justify-center mb-4 shadow-lg shadow-[#1434CB]/20">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-1.5">
                  Ask your data anything
                </h3>
                <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#666] text-center mb-8 max-w-xs">
                  Get instant visualizations from your payment data using plain language.
                </p>
                <div className="w-full max-w-sm">
                  <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[10px] text-[#bbb] uppercase tracking-[0.5px] mb-3">
                    Try asking
                  </p>
                  <div className="flex flex-col gap-2">
                    {SEED_SUGGESTIONS.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => handleSuggestion(s)}
                        className="flex items-center gap-3 p-3 bg-white border border-[rgba(0,0,0,0.08)] rounded-[10px] hover:border-[#1434CB]/30 hover:bg-[#f0f3ff] transition-all text-left group shadow-sm hover:shadow"
                      >
                        <div className="p-1.5 rounded-[6px] bg-[#f5f5f5] group-hover:bg-[#e0e7ff] transition-colors shrink-0">
                          <BarChart2 className="w-3.5 h-3.5 text-[#1434CB]" />
                        </div>
                        <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] text-[#333] group-hover:text-[#1434CB] transition-colors">
                          {s}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Messages */
              <div className={`px-4 py-5 space-y-6 ${isWide ? "max-w-3xl mx-auto" : ""}`}>
                {displayedMessages.map(msg => (
                  <MsgBubble
                    key={msg.id}
                    message={msg}
                    sourcesOpen={!!expandedSources[msg.id]}
                    onToggleSources={() => toggleSources(msg.id)}
                    onFeedback={kind => handleFeedback(msg.id, kind)}
                    onCopy={() => handleCopy(msg.id, msg.content)}
                    onPin={() => handlePin(msg.id)}
                    onSuggestion={handleSuggestion}
                  />
                ))}
                {isThinking && <ThinkingIndicator progress={thinkingProgress} />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        )}

        {/* ── Input area ── */}
        <div className="shrink-0 border-t border-[rgba(0,0,0,0.08)] bg-white px-4 pt-3 pb-4">
          {isViewingHistory && !showHistory && (
            <div className="flex items-center gap-2 mb-2 px-1">
              <div className="w-1 h-1 rounded-full bg-[#1434CB]" />
              <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#888]">
                Replying will continue this past conversation and make it current
              </p>
            </div>
          )}
          <div className="flex gap-2 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => { setInput(e.target.value); resizeTextarea(); }}
              onKeyDown={handleKeyDown}
              placeholder={showHistory ? "Search conversations..." : "Ask a question about your payment data..."}
              rows={1}
              disabled={isThinking}
              className="flex-1 px-3 py-2.5 border border-[rgba(0,0,0,0.12)] rounded-[8px] bg-[#f9f9f9] font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] focus:outline-none focus:border-[#1434CB] focus:ring-1 focus:ring-[#1434CB] focus:bg-white transition-all resize-none leading-[1.5] overflow-hidden disabled:opacity-50"
              style={{ minHeight: 42, maxHeight: 120 }}
            />
            {isThinking ? (
              <button
                onClick={stopThinking}
                className="flex items-center gap-1.5 px-3 py-2.5 bg-[#f5f5f5] border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[#555] hover:bg-[#ebebeb] transition-colors font-['Visa_Dialect_UI:medium',sans-serif] text-[13px] h-[42px]"
              >
                <Square className="w-3.5 h-3.5" />
                Stop
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!input.trim()}
                className="flex items-center gap-1.5 px-3 py-2.5 bg-[#1434CB] text-white rounded-[8px] hover:bg-[#0f2a9f] disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-['Visa_Dialect_UI:medium',sans-serif] text-[13px] h-[42px]"
              >
                <Send className="w-3.5 h-3.5" />
                Ask
              </button>
            )}
          </div>
          <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[10px] text-[#ccc] mt-2 text-center">
            Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>
    </>
  );
}
