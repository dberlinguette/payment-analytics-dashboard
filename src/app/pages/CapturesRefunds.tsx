import { useOutletContext } from "react-router";
import { FilterBar } from "../components/FilterBar";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface OutletContext {
  PageHeader: React.ComponentType<{ title: string; subtitle: string }>;
}

const captureRefundData = [
  { date: "Mar 1", captures: 11200, refunds: 250 },
  { date: "Mar 3", captures: 11800, refunds: 280 },
  { date: "Mar 5", captures: 10900, refunds: 240 },
  { date: "Mar 7", captures: 12500, refunds: 300 },
  { date: "Mar 9", captures: 12100, refunds: 265 },
  { date: "Mar 11", captures: 11600, refunds: 275 },
  { date: "Mar 13", captures: 12300, refunds: 290 },
  { date: "Mar 15", captures: 13100, refunds: 310 },
];

const refundReasons = [
  { reason: "Customer request", count: 1234, percentage: "42.8%" },
  { reason: "Product defect", count: 876, percentage: "30.4%" },
  { reason: "Duplicate charge", count: 432, percentage: "15.0%" },
  { reason: "Service issue", count: 234, percentage: "8.1%" },
  { reason: "Other", count: 107, percentage: "3.7%" },
];

const timingAnalysis = [
  { period: "0-24 hours", count: 892, percentage: "31.0%" },
  { period: "1-3 days", count: 765, percentage: "26.6%" },
  { period: "3-7 days", count: 543, percentage: "18.9%" },
  { period: "7-14 days", count: 421, percentage: "14.6%" },
  { period: "14-30 days", count: 256, percentage: "8.9%" },
];

const merchantCaptureData = [
  { merchant: "Amazon Store", captures: 42100, refunds: 920, captureAmount: "6.32M", refundAmount: "138K", refundRate: "2.2%" },
  { merchant: "Best Buy", captures: 35432, refunds: 1065, captureAmount: "5.31M", refundAmount: "160K", refundRate: "3.0%" },
  { merchant: "Target", captures: 38765, refunds: 852, captureAmount: "5.81M", refundAmount: "128K", refundRate: "2.2%" },
  { merchant: "Walmart", captures: 47892, refunds: 1150, captureAmount: "7.18M", refundAmount: "173K", refundRate: "2.4%" },
  { merchant: "eBay", captures: 26543, refunds: 690, captureAmount: "3.98M", refundAmount: "104K", refundRate: "2.6%" },
];

export function CapturesRefunds() {
  const { PageHeader } = useOutletContext<OutletContext>();

  return (
    <div className="p-[32px]">
      <PageHeader title="Captures and Refunds" subtitle="Monitor capture and refund transactions" />
      <FilterBar />

      <div className="grid grid-cols-1 md:grid-cols-5 gap-[16px] mb-6">
        {[
          { label: "Total Captures", value: "268,694", color: "text-black" },
          { label: "Capture Amount", value: "$40.9M", color: "text-[#1434CB]" },
          { label: "Total Refunds", value: "6,012", color: "text-[#FF6B6B]" },
          { label: "Refund Amount", value: "$902K", color: "text-[#FF6B6B]" },
          { label: "Refund Rate", value: "2.24%", color: "text-[#FFB74D]" },
        ].map((card, i) => (
          <div key={i} className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
            <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a] mb-2">{card.label}</p>
            <p className={`font-['Visa_Dialect_UI:semibold',sans-serif] text-[32px] ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px] mb-6">
        <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Capture and Refund Trends</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={captureRefundData}>
            <defs>
              <linearGradient id="colorCaptures" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#66BB6A" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#66BB6A" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorRefunds" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="captures" stroke="#66BB6A" fill="url(#colorCaptures)" name="Captures" />
            <Area type="monotone" dataKey="refunds" stroke="#FF6B6B" fill="url(#colorRefunds)" name="Refunds" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] mb-6">
        <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
          <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Top Refund Reasons</h3>
          <div className="space-y-3">
            {refundReasons.map((reason, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#4a4a4a]">{reason.reason}</span>
                  <span className="font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] text-black">{reason.count.toLocaleString()} ({reason.percentage})</span>
                </div>
                <div className="w-full bg-[#f0f0f0] rounded-full h-2">
                  <div className="bg-[#FFB74D] h-2 rounded-full" style={{ width: reason.percentage }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
          <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Refund Timing Analysis</h3>
          <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a] mb-4">Time between capture and refund</p>
          <div className="space-y-3">
            {timingAnalysis.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#4a4a4a]">{item.period}</span>
                  <span className="font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] text-black">{item.count.toLocaleString()} ({item.percentage})</span>
                </div>
                <div className="w-full bg-[#f0f0f0] rounded-full h-2">
                  <div className="bg-[#1434CB] h-2 rounded-full" style={{ width: item.percentage }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
        <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Captures and Refunds by Merchant</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9f9f9]">
              <tr>
                {["Merchant", "Captures", "Refunds", "Capture Amount", "Refund Amount", "Refund Rate"].map((h, i) => (
                  <th key={i} className={`px-4 py-3 ${i === 0 ? "text-left" : "text-right"} font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#4a4a4a]`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {merchantCaptureData.map((row, i) => (
                <tr key={i} className="border-t border-[#e0e0e0]">
                  <td className="px-4 py-3 font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">{row.merchant}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">{row.captures.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">{row.refunds.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">${row.captureAmount}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">${row.refundAmount}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] text-[#FFB74D]">{row.refundRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
