import { X } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { useDrag, useDrop } from "react-dnd";
import { useRef } from "react";
import { PinnedQuery } from "./DashboardLayout";

interface PinnedQueryCardProps {
  query: PinnedQuery;
  onUnpin: (id: string) => void;
  index: number;
  isEditMode?: boolean;
  onMove?: (dragIndex: number, hoverIndex: number) => void;
}

const ItemType = "PINNED_CARD";

const sampleChartData = [
  { value: 4000 }, { value: 3000 }, { value: 2000 },
  { value: 2780 }, { value: 1890 }, { value: 2390 },
];

const sampleTableData = [
  { merchant: "Amazon Store", approvalRate: "92.5%", totalCount: 15432 },
  { merchant: "Best Buy", approvalRate: "89.2%", totalCount: 12890 },
  { merchant: "Target", approvalRate: "91.8%", totalCount: 14221 },
];

export function PinnedQueryCard({ query, onUnpin, index, isEditMode, onMove }: PinnedQueryCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: { index },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: ItemType,
    hover(item: { index: number }) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      if (onMove) onMove(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
    collect: (monitor) => ({ isOver: monitor.isOver() }),
  });

  drag(drop(ref) as any);

  return (
    <div
      ref={ref}
      className={`bg-gradient-to-br from-[#f0f5ff] to-white border-2 border-[#1434CB]/20 rounded-[8px] p-[20px] hover:shadow-lg transition-shadow relative ${isDragging ? "opacity-50" : ""} ${isOver ? "border-[#1434CB]" : ""}`}
    >
      <div className="absolute top-3 right-3">
        <button onClick={() => onUnpin(query.id)} className="p-1.5 bg-white hover:bg-red-50 rounded-full transition-colors group" title="Remove from dashboard">
          <X className="w-4 h-4 text-[#4a4a4a] group-hover:text-[#ad2929]" />
        </button>
      </div>

      <div className="mb-3 pr-8">
        <div className="flex items-center gap-[8px] mb-2">
          <div className="bg-[#1434CB] px-[8px] py-[3px] rounded-[4px]">
            <span className="font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-white tracking-wide">CUSTOM QUERY</span>
          </div>
        </div>
        <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[14px] text-[#1434CB] leading-[18px] line-clamp-2">{query.query}</h3>
      </div>

      {query.showChart ? (
        <div className="h-[140px] mb-3">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sampleChartData}>
              <defs>
                <linearGradient id={`gradient-pinned-${query.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1434CB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1434CB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke="#1434CB" fill={`url(#gradient-pinned-${query.id})`} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="mb-3 max-h-[140px] overflow-hidden">
          <table className="w-full text-[11px]">
            <thead className="bg-white/50">
              <tr>
                <th className="px-2 py-1 text-left font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#4a4a4a]">Merchant</th>
                <th className="px-2 py-1 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#4a4a4a]">Approval</th>
                <th className="px-2 py-1 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[10px] text-[#4a4a4a]">Count</th>
              </tr>
            </thead>
            <tbody>
              {sampleTableData.map((row, i) => (
                <tr key={i}>
                  <td className="px-2 py-1 font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-black">{row.merchant}</td>
                  <td className="px-2 py-1 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-black">{row.approvalRate}</td>
                  <td className="px-2 py-1 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-black">{row.totalCount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="border-t border-[#1434CB]/10 pt-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[#4a4a4a]">{query.showChart ? "Chart View" : "Table View"}</span>
          <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[#4a4a4a]">
            {new Date(query.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        </div>
      </div>
    </div>
  );
}
