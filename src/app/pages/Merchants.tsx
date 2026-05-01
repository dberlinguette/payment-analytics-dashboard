import { useState } from "react";
import { useOutletContext } from "react-router";
import { FilterBar } from "../components/FilterBar";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface OutletContext {
  PageHeader: React.ComponentType<{ title: string; subtitle: string }>;
}

const merchantsData = [
  { id: 1, name: "Amazon Store", status: "Active", totalTransactions: 48531, totalVolume: "7.28M", approvalRate: "93.4%", avgTicket: "150", growth: "+12.5%", isPositive: true },
  { id: 2, name: "Best Buy", status: "Active", totalTransactions: 42888, totalVolume: "6.43M", approvalRate: "90.4%", avgTicket: "150", growth: "+8.2%", isPositive: true },
  { id: 3, name: "Target", status: "Active", totalTransactions: 45096, totalVolume: "6.76M", approvalRate: "93.4%", avgTicket: "150", growth: "+15.3%", isPositive: true },
  { id: 4, name: "Walmart", status: "Active", totalTransactions: 57086, totalVolume: "8.56M", approvalRate: "90.4%", avgTicket: "150", growth: "+6.7%", isPositive: true },
  { id: 5, name: "eBay", status: "Active", totalTransactions: 31233, totalVolume: "4.68M", approvalRate: "93.1%", avgTicket: "150", growth: "-2.3%", isPositive: false },
  { id: 6, name: "Etsy", status: "Active", totalTransactions: 18765, totalVolume: "2.81M", approvalRate: "94.2%", avgTicket: "150", growth: "+18.9%", isPositive: true },
  { id: 7, name: "Shopify Store #1", status: "Active", totalTransactions: 23456, totalVolume: "3.52M", approvalRate: "91.8%", avgTicket: "150", growth: "+9.4%", isPositive: true },
  { id: 8, name: "WooCommerce Store", status: "Inactive", totalTransactions: 8932, totalVolume: "1.34M", approvalRate: "88.5%", avgTicket: "150", growth: "-5.6%", isPositive: false },
];

const merchantVolumeChart = [
  { name: "Amazon", volume: 7280 },
  { name: "Walmart", volume: 8560 },
  { name: "Target", volume: 6760 },
  { name: "Best Buy", volume: 6430 },
  { name: "eBay", volume: 4680 },
  { name: "Etsy", volume: 2810 },
];

const COLORS = ["#1434CB", "#66BB6A", "#FFB74D", "#FF6B6B", "#9C27B0", "#00BCD4"];

export function Merchants() {
  const { PageHeader } = useOutletContext<OutletContext>();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const filteredMerchants = merchantsData.filter((merchant) => {
    const matchesSearch = merchant.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "all" || merchant.status.toLowerCase() === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-[32px]">
      <PageHeader title="Merchants" subtitle="Monitor merchant performance and activity" />
      <FilterBar />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-[16px] mb-6">
        {[
          { label: "Total Merchants", value: "2,847", color: "text-black" },
          { label: "Active Merchants", value: "2,801", color: "text-[#66BB6A]" },
          { label: "New This Month", value: "46", color: "text-[#1434CB]" },
          { label: "Total Volume", value: "$40.9M", color: "text-black" },
        ].map((card, i) => (
          <div key={i} className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
            <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[12px] text-[#4a4a4a] mb-2">{card.label}</p>
            <p className={`font-['Visa_Dialect_UI:semibold',sans-serif] text-[32px] ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px] mb-6">
        <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black mb-4">Top Merchants by Volume</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={merchantVolumeChart} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={100} />
            <Tooltip formatter={(value) => `$${value}K`} />
            <Bar dataKey="volume" name="Volume (USD)">
              {merchantVolumeChart.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white border border-[#e0e0e0] rounded-[8px] p-[24px]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-['Visa_Dialect_UI:semibold',sans-serif] text-[18px] text-black">Merchant Directory</h3>
          <div className="flex gap-[12px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#4a4a4a]" />
              <input
                type="text"
                placeholder="Search merchants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-[#e0e0e0] rounded-[6px] font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] focus:outline-none focus:border-[#1434CB]"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-[#e0e0e0] rounded-[6px] font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] focus:outline-none focus:border-[#1434CB]"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9f9f9]">
              <tr>
                {["Merchant Name", "Status", "Transactions", "Total Volume", "Approval Rate", "Avg Ticket", "Growth"].map((h, i) => (
                  <th key={i} className={`px-4 py-3 ${i === 0 ? "text-left" : i === 1 ? "text-center" : "text-right"} font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] text-[#4a4a4a]`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredMerchants.map((merchant) => (
                <tr key={merchant.id} className="border-t border-[#e0e0e0] hover:bg-[#f9f9f9]">
                  <td className="px-4 py-3 font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] text-[#1434CB] cursor-pointer hover:underline">{merchant.name}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-block px-[8px] py-[4px] rounded-[4px] font-['Visa_Dialect_UI:medium',sans-serif] text-[12px] ${merchant.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}`}>
                      {merchant.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">{merchant.totalTransactions.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">${merchant.totalVolume}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] text-[#1434CB]">{merchant.approvalRate}</td>
                  <td className="px-4 py-3 text-right font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-black">${merchant.avgTicket}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-[4px]">
                      {merchant.isPositive ? <TrendingUp className="w-4 h-4 text-green-600" /> : <TrendingDown className="w-4 h-4 text-red-600" />}
                      <span className={`font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] ${merchant.isPositive ? "text-green-600" : "text-red-600"}`}>{merchant.growth}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredMerchants.length === 0 && (
            <div className="text-center py-12">
              <p className="font-['Visa_Dialect_UI:regular',sans-serif] text-[14px] text-[#4a4a4a]">No merchants found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
