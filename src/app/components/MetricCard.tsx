import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { useDrag, useDrop } from "react-dnd";
import { useRef } from "react";
import { TrendingUp, TrendingDown, GripVertical } from "lucide-react";

interface MetricCardProps {
  title: string;
  category: string;
  badge: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartData: { value: number }[];
  chartColor: string;
  details: { label: string; value: string }[];
  index: number;
  isEditMode?: boolean;
  onMove?: (dragIndex: number, hoverIndex: number) => void;
}

const ItemType = "METRIC_CARD";

export function MetricCard({
  title, category, badge, value, change, isPositive,
  chartData, chartColor, details, index, isEditMode = false, onMove,
}: MetricCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: { index },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
    canDrag: isEditMode,
  });

  const [, drop] = useDrop({
    accept: ItemType,
    hover: (item: { index: number }) => {
      if (!ref.current || !onMove) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      onMove(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
    canDrop: () => isEditMode,
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`bg-white border border-[#e0e0e0] rounded-[8px] p-[20px] hover:shadow-md transition-shadow ${isDragging ? "opacity-50" : "opacity-100"} ${isEditMode ? "cursor-move" : ""}`}
      style={{ cursor: isEditMode ? "move" : "default" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-[8px] mb-1">
            <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[14px] text-[#1434CB] cursor-pointer hover:underline">
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-[8px]">
            <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a]">{category}</span>
            <span className="bg-[#f0f0f0] px-[8px] py-[2px] rounded-[4px] font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a]">{badge}</span>
          </div>
        </div>
        {isEditMode && <GripVertical className="w-4 h-4 text-[#ccc] shrink-0 mt-0.5" />}
      </div>

      <div className="mb-4">
        <p className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[40px] text-black leading-[48px]">{value}</p>
        <div className="flex items-center gap-[4px] mt-1">
          {isPositive ? <TrendingUp className="w-4 h-4 text-green-600" /> : <TrendingDown className="w-4 h-4 text-red-600" />}
          <span className={`font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] ${isPositive ? "text-green-600" : "text-red-600"}`}>{change}</span>
          <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a]">vs. prev period</span>
        </div>
      </div>

      <div className="h-[60px] mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`gradient-${chartColor.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
                <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="value" stroke={chartColor} fill={`url(#gradient-${chartColor.replace('#', '')})`} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="border-t border-[#e0e0e0] pt-3 space-y-2">
        {details.map((detail, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a]">{detail.label}</span>
            <span className="font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-black">{detail.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
