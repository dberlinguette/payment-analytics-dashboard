import svgPaths from "../../imports/svg-my166vuqve";

interface FilterSelectProps {
  label: string;
  value: string;
}

function FilterSelect({ label, value }: FilterSelectProps) {
  return (
    <div className="flex flex-col gap-[3px] relative shrink-0">
      <div className="font-['Visa_Dialect_UI:regular',sans-serif] text-[11px] text-[#888] leading-[14px] tracking-[0.2px] uppercase">
        {label}
      </div>
      <div className="bg-white min-h-[32px] relative rounded-[4px] shrink-0 w-[148px]">
        <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="flex flex-row items-center justify-between size-full px-[10px] py-[6px]">
          <span className="font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] text-[#1a1a1a]">{value}</span>
          <div className="relative shrink-0 size-[12px] opacity-40">
            <div className="-rotate-90 flex items-center justify-center size-full">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
                <path d={svgPaths.p111c1580} fill="#333" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FilterBar() {
  return (
    <div className="flex gap-[12px] items-end mb-5">
      <FilterSelect label="Processor" value="All" />
      <FilterSelect label="Merchant" value="All" />
      <FilterSelect label="Currency" value="USD" />
      <FilterSelect label="Time period" value="Month to date" />
      <div className="flex items-center gap-[2px] pb-[1px]">
        <button className="flex items-center gap-[5px] text-[#1434CB] px-[10px] py-[6px] font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] rounded-[4px] hover:bg-[#f0f3ff] transition-colors opacity-80 hover:opacity-100">
          <div className="relative shrink-0 size-[14px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={svgPaths.p19f2adc0} fill="#1434CB" />
            </svg>
          </div>
          Advanced filters
        </button>
        <button className="text-[#999] px-[8px] py-[6px] font-['Visa_Dialect_UI:regular',sans-serif] text-[13px] hover:text-[#555] transition-colors">
          Clear
        </button>
      </div>
    </div>
  );
}
