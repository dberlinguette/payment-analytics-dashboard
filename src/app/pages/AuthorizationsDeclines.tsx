import { useOutletContext } from "react-router";
import { FilterBar } from "../components/FilterBar";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from "recharts";

interface OutletContext {
  PageHeader: React.ComponentType<{ title: string; subtitle: string }>;
}

const authorizationData = [
  { date: "Mar 1", authorized: 12500, declined: 1500, rate: 89.3 },
  { date: "Mar 3", authorized: 13200, declined: 1400, rate: 90.4 },
  { date: "Mar 5", authorized: 11800, declined: 1600, rate: 88.1 },
  { date: "Mar 7", authorized: 14100, declined: 1300, rate: 91.5 },
  { date: "Mar 9", authorized: 13500, declined: 1450, rate: 90.3 },
  { date: "Mar 11", authorized: 12900, declined: 1550, rate: 89.3 },
  { date: "Mar 13", authorized: 13800, declined: 1420, rate: 90.7 },
  { date: "Mar 15", authorized: 14500, declined: 1200, rate: 92.4 },
];

const declineReasons = [
  { reason: "Insufficient funds", count: 5432, percentage: "32.5%" },
  { reason: "Invalid card", count: 3210, percentage: "19.2%" },
  { reason: "Card expired", count: 2876, percentage: "17.2%" },
  { reason: "Suspected fraud", count: 2145, percentage: "12.8%" },
  { reason: "Exceeds withdrawal limit", count: 1654, percentage: "9.9%" },
  { reason: "Other", count: 1397, percentage: "8.4%" },
];

const merchantAuthData = [
  { merchant: "Amazon Store", authorized: 45321, declined: 3210, rate: "93.4%" },
  { merchant: "Best Buy", authorized: 38765, declined: 4123, rate: "90.4%" },
  { merchant: "Target", authorized: 42109, declined: 2987, rate: "93.4%" },
  { merchant: "Walmart", authorized: 51234, declined: 5432, rate: "90.4%" },
  { merchant: "eBay", authorized: 28654, declined: 2109, rate: "93.1%" },
];

export function AuthorizationsDeclines() {
  const { PageHeader } = useOutletContext<OutletContext>();

  return (
    <div className="p-[32px]">
      <PageHeader title="Authorizations and Declines" subtitle="Detailed analysis of authorization and decline patterns" />
      <FilterBar />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-[16px] mb-6">
        {[
          { label: "Total Authorizations", value: "308,245", color: "text-black" },
          { label: "Successful", value: "276,543", color: "text-green-600" },
          { label: "Declined", value: "31,702", color: "text-red-600" },
          { label: "Success Rate", value: "89.71%", color: "text-[#1434CB]" },
        ].map((card, i) => (
          <div key={i} className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
            <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a] mb-2">{card.label}</p>
            <p className={`font-['Visa_Dialect_UI:semibold',sans-serif] text-[32px] ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px] mb-6">
        <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Authorization Trend</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={authorizationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="authorized" fill="#66BB6A" name="Authorized" />
            <Bar yAxisId="left" dataKey="declined" fill="#FF6B6B" name="Declined" />
            <Line yAxisId="right" type="monotone" dataKey="rate" stroke="#1434CB" name="Success Rate (%)" strokeWidth={2} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
        <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
          <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Top Decline Reasons</h3>
          <div className="space-y-3">
            {declineReasons.map((reason, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#4a4a4a]">{reason.reason}</span>
                  <span className="font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] text-black">{reason.count.toLocaleString()} ({reason.percentage})</span>
                </div>
                <div className="w-full bg-[#f0f0f0] rounded-full h-2">
                  <div className="bg-[#FF6B6B] h-2 rounded-full" style={{ width: reason.percentage }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
          <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Authorization by Merchant</h3>
          <table className="w-full">
            <thead className="bg-[#f9f9f9]">
              <tr>
                {["Merchant", "Authorized", "Declined", "Rate"].map((h, i) => (
                  <th key={i} className={`px-4 py-3 ${i === 0 ? "text-left" : "text-right"} font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#4a4a4a]`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {merchantAuthData.map((row, i) => (
                <tr key={i} className="border-t border-[#e0e0e0]">
                  <td className="px-4 py-3 font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">{row.merchant}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">{row.authorized.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">{row.declined.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] text-[#1434CB]">{row.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
