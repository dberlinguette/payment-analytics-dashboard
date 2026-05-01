import { useState } from "react";
import { Send, History, Trash2, Pin, PinOff, ChevronUp, Sparkles } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { PinnedQuery } from "./DashboardLayout";

interface InlineNLQueryProps {
  onPinQuery: (query: PinnedQuery) => void;
  pinnedQueries: PinnedQuery[];
}

const sampleQueries = [
  "Compare authorization rates by merchant this month",
  "Show me decline trends over the last 90 days",
  "What's the refund rate for each processor?",
  "Compare capture amounts by currency",
];

const sampleChartData = [
  { name: "Jan", value1: 4000, value2: 2400 },
  { name: "Feb", value1: 3000, value2: 1398 },
  { name: "Mar", value1: 2000, value2: 9800 },
  { name: "Apr", value1: 2780, value2: 3908 },
  { name: "May", value1: 1890, value2: 4800 },
  { name: "Jun", value1: 2390, value2: 3800 },
];

const sampleTableData = [
  { merchant: "Amazon Store", approvalRate: "92.5%", declineRate: "7.5%", totalCount: 15432 },
  { merchant: "Best Buy", approvalRate: "89.2%", declineRate: "10.8%", totalCount: 12890 },
  { merchant: "Target", approvalRate: "91.8%", declineRate: "8.2%", totalCount: 14221 },
  { merchant: "Walmart", approvalRate: "88.5%", declineRate: "11.5%", totalCount: 18654 },
];

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function InlineNLQuery({ onPinQuery, pinnedQueries }: InlineNLQueryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [currentResult, setCurrentResult] = useState<PinnedQuery | null>(null);
  const [queryHistory, setQueryHistory] = useState<PinnedQuery[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleSubmit = () => {
    if (query.trim()) {
      const newQuery: PinnedQuery = {
        id: Date.now().toString(),
        query: query.trim(),
        timestamp: new Date(),
        showChart: Math.random() > 0.5,
      };
      setQueryHistory(prev => [newQuery, ...prev]);
      setCurrentResult(newQuery);
      setQuery("");
      setShowHistory(false);
    }
  };

  const handleSelectHistory = (item: PinnedQuery) => {
    setCurrentResult(item);
    setShowHistory(false);
  };

  const handleDeleteHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setQueryHistory(prev => prev.filter(item => item.id !== id));
    if (currentResult?.id === id) setCurrentResult(null);
  };

  const handleNewQuery = () => {
    setCurrentResult(null);
    setQuery("");
    setShowHistory(false);
  };

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1434CB]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Ask a question about your payment data..."
            className="w-full pl-11 pr-4 py-[10px] border border-[rgba(0,0,0,0.12)] rounded-[6px] bg-white font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] focus:outline-none focus:border-[#1434CB] focus:ring-1 focus:ring-[#1434CB] transition-colors"
          />
        </div>
        {isExpanded && (
          <>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`flex items-center gap-2 px-4 py-[10px] rounded-[6px] font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] transition-colors whitespace-nowrap ${showHistory ? "bg-[#1434CB] text-white" : "border border-[rgba(0,0,0,0.12)] bg-white text-[#1434CB] hover:bg-[#f0f3ff]"}`}
            >
              <History className="w-4 h-4" />
              History
              {queryHistory.length > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[11px] ${showHistory ? "bg-white/20 text-white" : "bg-[#1434CB] text-white"}`}>
                  {queryHistory.length}
                </span>
              )}
            </button>
            <button
              onClick={handleSubmit}
              disabled={!query.trim()}
              className="px-5 py-[10px] bg-[#1434CB] text-white rounded-[6px] font-['Visa_Dialect_UI:medium',sans-serif] text-[13px] hover:bg-[#0f2a9f] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Ask
            </button>
            <button
              onClick={() => setIsExpanded(false)}
              className="px-3 py-[10px] border border-[rgba(0,0,0,0.12)] bg-white rounded-[6px] text-[#aaa] hover:text-[#333] transition-colors"
              title="Collapse"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      <div className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0,0,0.2,1)] ${isExpanded ? "max-h-[800px] opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"}`}>
        <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[8px] p-5">
          {!showHistory ? (
            <>
              {!currentResult ? (
                <div>
                  <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#999] mb-3 uppercase tracking-[0.2px]">Example questions</p>
                  <div className="flex flex-wrap gap-2">
                    {sampleQueries.map((sq, i) => (
                      <button key={i} onClick={() => setQuery(sq)} className="px-4 py-2 bg-[#f5f5f5] hover:bg-[#ebebeb] rounded-[20px] font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] text-[#333] transition-colors">
                        {sq}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-start justify-between mb-4 gap-4">
                    <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] text-[#888]">
                      Result for: <span className="text-[#1a1a1a]">"{currentResult.query}"</span>
                    </p>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#aaa]">{formatTimestamp(currentResult.timestamp)}</span>
                      <button
                        onClick={() => onPinQuery(currentResult)}
                        disabled={pinnedQueries.some(q => q.id === currentResult.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12px] font-['Visa_Dialect_UI:medium',sans-serif] transition-colors ${pinnedQueries.some(q => q.id === currentResult.id) ? "bg-[#f0f0f0] text-[#999] cursor-not-allowed" : "bg-[#1434CB] text-white hover:bg-[#0f2a9f]"}`}
                      >
                        {pinnedQueries.some(q => q.id === currentResult.id) ? <><PinOff className="w-3.5 h-3.5" /> Pinned</> : <><Pin className="w-3.5 h-3.5" /> Pin to Dashboard</>}
                      </button>
                      <button onClick={handleNewQuery} className="text-[#1434CB] font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] hover:underline">New question</button>
                    </div>
                  </div>
                  {currentResult.showChart ? (
                    <div className="border border-[#e8e8e8] rounded-[6px] p-4">
                      <ResponsiveContainer width="100%" height={240}>
                        <AreaChart data={sampleChartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Legend />
                          <Area type="monotone" dataKey="value1" stroke="#1434CB" fill="#6B8EFF" fillOpacity={0.15} name="Metric 1" />
                          <Area type="monotone" dataKey="value2" stroke="#ad2929" fill="#FF9999" fillOpacity={0.15} name="Metric 2" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="border border-[#e8e8e8] rounded-[6px] overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-[#fafafa]">
                          <tr>
                            <th className="px-4 py-3 text-left font-['Visa_Dialect_UI:medium',sans-serif] text-[11px] text-[#888] uppercase tracking-[0.2px]">Merchant</th>
                            <th className="px-4 py-3 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[11px] text-[#888] uppercase tracking-[0.2px]">Approval Rate</th>
                            <th className="px-4 py-3 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[11px] text-[#888] uppercase tracking-[0.2px]">Decline Rate</th>
                            <th className="px-4 py-3 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[11px] text-[#888] uppercase tracking-[0.2px]">Total Count</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sampleTableData.map((row, i) => (
                            <tr key={i} className="border-t border-[#f0f0f0]">
                              <td className="px-4 py-3 font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#1a1a1a]">{row.merchant}</td>
                              <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#1a1a1a]">{row.approvalRate}</td>
                              <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#1a1a1a]">{row.declineRate}</td>
                              <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#1a1a1a]">{row.totalCount.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[15px] text-black">Query History</h3>
                {queryHistory.length > 0 && <button onClick={handleNewQuery} className="text-[#1434CB] text-[13px] hover:underline">+ New Question</button>}
              </div>
              {queryHistory.length === 0 ? (
                <div className="text-center py-8">
                  <History className="w-10 h-10 text-[#e0e0e0] mx-auto mb-3" />
                  <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#888]">No query history yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {queryHistory.map((item) => (
                    <div key={item.id} onClick={() => handleSelectHistory(item)} className="group flex items-start justify-between gap-3 p-3 bg-[#f9f9f9] hover:bg-[#f0f0f0] rounded-[6px] cursor-pointer transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black truncate mb-0.5">{item.query}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] text-[#999]">{formatTimestamp(item.timestamp)}</span>
                          <span className="px-2 py-0.5 bg-white border border-[#e8e8e8] rounded text-[10px] text-[#999]">{item.showChart ? "Chart" : "Table"}</span>
                        </div>
                      </div>
                      <button onClick={(e) => handleDeleteHistory(item.id, e)} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white rounded transition-opacity">
                        <Trash2 className="w-4 h-4 text-[#ad2929]" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
