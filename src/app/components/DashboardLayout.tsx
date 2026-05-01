import { useState } from "react";
import { Outlet } from "react-router";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { NLQSidePanel, type PanelMode } from "./NLQSidePanel";

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export interface PinnedQuery {
  id: string;
  query: string;
  timestamp: Date;
  showChart: boolean;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full mb-6">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
          <p className="font-['Visa_Dialect_UI:semibold',sans-serif] leading-[42px] not-italic relative shrink-0 text-[32px] text-black tracking-[0.5px] whitespace-nowrap">
            {title}
          </p>
        </div>
        <p className="font-['Visa_Dialect_UI:regular',sans-serif] leading-[24px] min-w-full not-italic relative shrink-0 text-[#4a4a4a] text-[16px] w-[min-content] whitespace-pre-wrap">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function DashboardLayout() {
  const [pinnedQueries, setPinnedQueries] = useState<PinnedQuery[]>([]);
  const [panelMode, setPanelMode] = useState<PanelMode>("closed");

  const handlePinQuery = (query: PinnedQuery) => {
    setPinnedQueries(prev => {
      if (prev.find(q => q.id === query.id)) return prev;
      return [...prev, query];
    });
  };

  const handleUnpinQuery = (id: string) => {
    setPinnedQueries(prev => prev.filter(q => q.id !== id));
  };

  const handleMovePinnedQuery = (dragIndex: number, hoverIndex: number) => {
    setPinnedQueries(prev => {
      const newQueries = [...prev];
      const dragQuery = newQueries[dragIndex];
      newQueries.splice(dragIndex, 1);
      newQueries.splice(hoverIndex, 0, dragQuery);
      return newQueries;
    });
  };

  const handleOpenPanel = () => setPanelMode("panel");
  const handleClosePanel = () => setPanelMode("closed");
  const handleToggleFullscreen = () =>
    setPanelMode(prev => (prev === "fullscreen" ? "panel" : "fullscreen"));

  return (
    <div className="flex flex-col h-screen bg-[#fafafa]">
      <Header onOpenAI={handleOpenPanel} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Outlet context={{
            PageHeader,
            pinnedQueries,
            onPinQuery: handlePinQuery,
            onUnpinQuery: handleUnpinQuery,
            onMovePinnedQuery: handleMovePinnedQuery,
            onOpenAIPanel: handleOpenPanel,
          }} />
        </main>
      </div>

      <NLQSidePanel
        mode={panelMode}
        onClose={handleClosePanel}
        onToggleFullscreen={handleToggleFullscreen}
        onPinQuery={handlePinQuery}
      />
    </div>
  );
}
