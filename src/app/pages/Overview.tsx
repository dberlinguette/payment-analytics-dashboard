import { useState } from "react";
import { useOutletContext } from "react-router";
import { Settings } from "lucide-react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { FilterBar } from "../components/FilterBar";
import { MetricCard } from "../components/MetricCard";
import { PinnedQueryCard } from "../components/PinnedQueryCard";
import { InlineNLQuery } from "../components/InlineNLQuery";
import { PinnedQuery } from "../components/DashboardLayout";

interface OutletContext {
  PageHeader: React.ComponentType<{ title: string; subtitle: string }>;
  pinnedQueries: PinnedQuery[];
  onPinQuery: (query: PinnedQuery) => void;
  onUnpinQuery: (id: string) => void;
  onMovePinnedQuery: (dragIndex: number, hoverIndex: number) => void;
}

const tabs = [
  { id: "my-dashboard", label: "My dashboard" },
  { id: "conversion", label: "Conversion" },
  { id: "authorization-decline", label: "Authorization and decline" },
  { id: "captures-refunds", label: "Captures and refunds" },
  { id: "chargebacks", label: "Chargebacks and settlements" },
  { id: "fraud", label: "Fraud" },
  { id: "merchants", label: "Merchants" },
];

const metricCardsData = [
  {
    title: "Total authorization count",
    category: "Authorization and decline",
    badge: "Card Processing",
    value: "308,245",
    change: "+42 bps",
    isPositive: true,
    chartData: [{ value: 280000 }, { value: 290000 }, { value: 285000 }, { value: 295000 }, { value: 300000 }, { value: 308245 }],
    chartColor: "#6B8EFF",
    details: [{ label: "Total authorization amount", value: "USD 46.5M" }],
  },
  {
    title: "Approval rate by count",
    category: "Authorization and decline",
    badge: "Card Processing",
    value: "89.68%",
    change: "+42 bps",
    isPositive: true,
    chartData: [{ value: 87 }, { value: 88 }, { value: 87.5 }, { value: 89 }, { value: 89.2 }, { value: 89.68 }],
    chartColor: "#6B8EFF",
    details: [{ label: "Total authorization count", value: "308,245" }, { label: "Successful authorization count", value: "276K" }],
  },
  {
    title: "Decline rate by count",
    category: "Authorization and decline",
    badge: "Card Processing",
    value: "10.24%",
    change: "-42 bps",
    isPositive: false,
    chartData: [{ value: 12 }, { value: 11.5 }, { value: 11 }, { value: 10.8 }, { value: 10.5 }, { value: 10.24 }],
    chartColor: "#FF9999",
    details: [{ label: "Total authorization count", value: "308,245" }, { label: "Declined authorization count", value: "32K" }],
  },
  {
    title: "Total capture count",
    category: "Captures and refunds",
    badge: "Card Processing",
    value: "268,694",
    change: "+1.5%",
    isPositive: true,
    chartData: [{ value: 250000 }, { value: 255000 }, { value: 260000 }, { value: 262000 }, { value: 265000 }, { value: 268694 }],
    chartColor: "#66BB6A",
    details: [{ label: "Total capture amount", value: "USD 40.9M" }],
  },
  {
    title: "Refund rate by count",
    category: "Captures and refunds",
    badge: "Card Processing",
    value: "2.2%",
    change: "-0.8%",
    isPositive: true,
    chartData: [{ value: 3.0 }, { value: 2.8 }, { value: 2.6 }, { value: 2.4 }, { value: 2.3 }, { value: 2.2 }],
    chartColor: "#FFB74D",
    details: [{ label: "Total capture count", value: "268K" }, { label: "Refund count", value: "6K" }],
  },
  {
    title: "Total merchants",
    category: "Merchants",
    badge: "Card Processing",
    value: "2,847",
    change: "+15",
    isPositive: true,
    chartData: [{ value: 2800 }, { value: 2815 }, { value: 2825 }, { value: 2830 }, { value: 2840 }, { value: 2847 }],
    chartColor: "#66BB6A",
    details: [{ label: "Active merchants", value: "2,801" }],
  },
];

export function Overview() {
  const { PageHeader, pinnedQueries, onPinQuery, onUnpinQuery, onMovePinnedQuery } = useOutletContext<OutletContext>();
  const [activeTab, setActiveTab] = useState("my-dashboard");
  const [isEditMode, setIsEditMode] = useState(false);
  const [metricCards, setMetricCards] = useState(metricCardsData);

  const moveMetricCard = (dragIndex: number, hoverIndex: number) => {
    const newCards = [...metricCards];
    const dragCard = newCards[dragIndex];
    newCards.splice(dragIndex, 1);
    newCards.splice(hoverIndex, 0, dragCard);
    setMetricCards(newCards);
  };

  return (
    <div className="p-[32px]">
      <PageHeader title="Payment lifecycle insights" subtitle="UTC+01:00  Last updated: 1 hour ago" />

      <FilterBar />

      <div className="border-b border-[#e0e0e0] mb-6">
        <div className="flex gap-[32px]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-[12px] font-['Visa_Dialect_UI:${activeTab === tab.id ? "medium" : "regular"}',sans-serif] text-[14px] relative ${activeTab === tab.id ? "text-[#1434CB]" : "text-[#4a4a4a]"} hover:text-[#1434CB] transition-colors`}
            >
              {tab.label}
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1434CB]" />}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "my-dashboard" && (
        <>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[24px] text-black">Overview</h2>
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className="flex items-center gap-[8px] px-[16px] py-[8px] text-[#1434CB] border border-[#1434CB] rounded-[6px] font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] hover:bg-[#f0f0f0] transition-colors"
            >
              <Settings className="w-4 h-4" />
              {isEditMode ? "Done editing" : "Edit dashboard"}
            </button>
          </div>

          <InlineNLQuery onPinQuery={onPinQuery} pinnedQueries={pinnedQueries} />

          {isEditMode && (
            <div className="bg-[#fff9e6] border border-[#ffeb99] rounded-[8px] p-[16px] mb-6">
              <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#4a4a4a]">
                Drag and drop cards to rearrange, or click the × button to remove cards from your dashboard.
              </p>
            </div>
          )}

          <DndProvider backend={HTML5Backend}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
              {metricCards.map((card, index) => (
                <MetricCard key={index} {...card} index={index} isEditMode={isEditMode} onMove={moveMetricCard} />
              ))}
            </div>
          </DndProvider>

          {pinnedQueries.length > 0 && (
            <div className="mt-6">
              <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[20px] text-black mb-4">Pinned Queries</h3>
              <DndProvider backend={HTML5Backend}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
                  {pinnedQueries.map((query, index) => (
                    <PinnedQueryCard key={query.id} query={query} onUnpin={onUnpinQuery} onMove={onMovePinnedQuery} index={index} isEditMode={isEditMode} />
                  ))}
                </div>
              </DndProvider>
            </div>
          )}
        </>
      )}

      {activeTab !== "my-dashboard" && (
        <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[48px] text-center">
          <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[16px] text-[#4a4a4a]">
            {tabs.find((t) => t.id === activeTab)?.label} content will be displayed here
          </p>
        </div>
      )}
    </div>
  );
}
