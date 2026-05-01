import { Link, useLocation } from "react-router";

interface NavItem {
  label: string;
  path: string | null;
  submenu?: Array<{ label: string; path: string }>;
}

const navItems: NavItem[] = [
  { label: "Payments", path: null },
  { label: "Dashboard", path: "/" },
  { label: "Users", path: null },
  { label: "Homepage", path: null },
  { label: "Transactions", path: null, submenu: [
    { label: "Authorizations & Declines", path: "/authorizations-declines" },
    { label: "Captures & Refunds", path: "/captures-refunds" },
  ]},
  { label: "Merchants", path: "/merchants" },
  { label: "Revenue & risk", path: null },
  { label: "Finance", path: null },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="bg-white w-[170px] border-r border-[#e0e0e0] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.05)] pt-[10px]">
      <div className="flex flex-col gap-[8px] pr-[14px]">
        {navItems.map((item, index) => {
          const isActive = item.path === "/" ? location.pathname === "/" : item.path && location.pathname.startsWith(item.path);
          const isClickable = item.path !== null;

          return (
            <div key={index}>
              <div className="content-stretch flex gap-[14px] items-start relative shrink-0 w-full">
                <div className="relative self-stretch shrink-0 w-0">
                  {isActive && (
                    <div className="absolute inset-[0_-2px_0_0]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 40">
                        <line stroke="var(--stroke-0, #173BE8)" strokeLinecap="round" strokeWidth="2" x1="1" x2="1" y1="1" y2="39" />
                      </svg>
                    </div>
                  )}
                </div>
                {isClickable ? (
                  <Link
                    to={item.path!}
                    className={`flex-[1_0_0] min-h-px min-w-px relative rounded-[6px] ${isActive ? "bg-[#f0f0f0]" : ""}`}
                  >
                    <div className="content-stretch flex gap-[8px] items-start pl-[10px] pr-[14px] py-[11px] relative w-full">
                      <div className={`flex flex-[1_0_0] flex-col font-['Visa_Dialect_UI:${isActive ? "medium" : "regular"}',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] ${isActive ? "text-black" : "text-[#4a4a4a]"}`}>
                        <p className="leading-[18px]">{item.label}</p>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[6px]">
                    <div className="content-stretch flex gap-[8px] items-start pl-[10px] pr-[14px] py-[11px] relative w-full">
                      <div className="flex flex-[1_0_0] flex-col font-['Visa_Dialect_UI:regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#4a4a4a] text-[14px]">
                        <p className="leading-[18px]">{item.label}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {item.submenu && (
                <div className="ml-[24px] mt-[4px] space-y-[4px]">
                  {item.submenu.map((subitem, subindex) => {
                    const isSubActive = location.pathname === subitem.path;
                    return (
                      <Link
                        key={subindex}
                        to={subitem.path}
                        className={`block pl-[10px] pr-[14px] py-[8px] rounded-[6px] ${isSubActive ? "bg-[#f0f0f0]" : ""}`}
                      >
                        <div className={`font-['Visa_Dialect_UI:${isSubActive ? "medium" : "regular"}',sans-serif] text-[12px] ${isSubActive ? "text-black" : "text-[#4a4a4a]"}`}>
                          {subitem.label}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
