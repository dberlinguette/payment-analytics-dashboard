import { Sparkles } from "lucide-react";
import svgPaths from "../../imports/svg-my166vuqve";

function AppName() {
  return (
    <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0">
      <div className="content-stretch flex flex-col items-start relative shrink-0">
        <div className="h-[22.921px] relative shrink-0 w-[70.971px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.9714 22.9211">
            <path clipRule="evenodd" d={svgPaths.pf6f7b00} fill="var(--fill-0, #1434CB)" fillRule="evenodd" />
          </svg>
        </div>
      </div>
      <p className="font-['Visa_Dialect_UI:semibold',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#1434cb] text-[20px] whitespace-nowrap">Acceptance Services</p>
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute right-0 top-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative">
        <div className="bg-[#ad2929] content-stretch flex h-[16px] items-center justify-center min-w-[16px] pb-[2px] pt-px px-[4px] relative rounded-[48px] shrink-0">
          <div aria-hidden="true" className="absolute border border-[#ad2929] border-solid inset-0 pointer-events-none rounded-[48px]" />
          <div className="flex flex-col font-['Visa_Dialect_UI:medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
            <p className="leading-[16px]">9</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <div className="content-stretch flex items-center justify-center p-[11px] relative rounded-[48px] shrink-0">
        <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[48px]" />
        <div className="relative shrink-0 size-[24px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <path d={svgPaths.p2a815f00} fill="var(--fill-0, #1434CB)" />
          </svg>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-end relative shrink-0">
        <div className="content-stretch flex items-center justify-center p-[11px] relative rounded-[48px] shrink-0">
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[48px]" />
          <div className="relative shrink-0 size-[24px]">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
              <div className="absolute bottom-1/4 left-[4.17%] right-[4.17%] top-0">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 18">
                  <path d={svgPaths.p2839a300} fill="var(--fill-0, #1434CB)" />
                </svg>
              </div>
              <div className="absolute inset-[83.33%_37.5%_0_37.5%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 4">
                  <path d={svgPaths.p2c94de00} fill="var(--fill-0, #1434CB)" />
                </svg>
              </div>
            </div>
          </div>
          <Badge />
        </div>
      </div>
      <div className="h-full relative shrink-0 w-[80px]">
        <div className="flex flex-row justify-end size-full">
          <div className="content-stretch flex items-start justify-end pt-[16px] relative size-full">
            <div className="content-stretch flex flex-col h-full isolate items-end relative shrink-0 w-[260px]">
              <button className="content-stretch cursor-pointer flex flex-col items-center relative shrink-0 z-[2]">
                <div className="max-h-[46px] relative rounded-[6px] shrink-0">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center max-h-[inherit] px-[12px] py-[14px] relative">
                    <div className="bg-[#1434cb] content-stretch flex items-center justify-center relative rounded-[48px] shrink-0 size-[32px]">
                      <div className="flex flex-col font-['Visa_Dialect_UI:medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white tracking-[0.25px] whitespace-nowrap">
                        <p className="leading-[16px]">AC</p>
                      </div>
                    </div>
                    <div className="overflow-clip relative shrink-0 size-[16px]">
                      <div className="absolute bottom-1/4 flex items-center justify-center left-[6.25%] right-[6.25%] top-1/4">
                        <div className="-rotate-90 flex-none h-[14px] w-[8px]">
                          <div className="relative size-full">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
                              <path d={svgPaths.p111c1580} fill="var(--fill-0, black)" fillOpacity="0.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface HeaderProps {
  onOpenAI?: () => void;
}

export function Header({ onOpenAI }: HeaderProps) {
  return (
    <header className="bg-white border-b border-[#e0e0e0] h-[80px] px-[32px] flex items-center justify-between">
      <AppName />
      <div className="flex items-center gap-4">
        {onOpenAI && (
          <button
            onClick={onOpenAI}
            className="flex items-center gap-2 px-4 py-2 bg-[#1434CB] text-white rounded-[8px] font-['Visa_Dialect_UI:medium',sans-serif] text-[14px] hover:bg-[#0f2a9f] transition-colors shadow-sm shadow-[#1434CB]/20 group"
          >
            <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
            Ask AI
          </button>
        )}
        <Navigation />
      </div>
    </header>
  );
}
