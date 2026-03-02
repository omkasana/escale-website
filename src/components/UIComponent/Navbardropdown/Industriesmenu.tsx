"use client";

import { useState } from "react";
import BottomPartDropdown from "./BottomPartDropdown";
import { IndustryNode } from "@/types/industry/industries";

const ITEMS_PER_COLUMN = 5;

export const IndustriesMenu = ({
  data,
  activeMenu,
  onClose,
  isMobile
}: {
  data: IndustryNode[] | null;
  activeMenu: string | null;
  onClose: () => void;
  isMobile?: boolean;
}) => {
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);

  const columns: IndustryNode[][] = [];

  if (data && data.length > 0) {
    for (let i = 0; i < data.length; i += ITEMS_PER_COLUMN) {
      columns.push(data.slice(i, i + ITEMS_PER_COLUMN));
    }
  }

  if (activeMenu !== "Industries") return null;

  return (
    <div
      className="fixed left-0 top-[80px] w-full z-40 
      bg-white border-t border-primary-100 shadow-xl flex flex-col"
      onMouseLeave={onClose}
    >
      

        

          <div className="w-full pb-4 px-6 sm:px-8 lg:px-12min-h-[450px] max-h-[600px] overflow-y-auto">

            {/* Header */}
           

            {/* Grid */}
            <div className="flex w-full gap-12 mt-8">

              {columns.map((col, colIdx) => (
                <div className="flex flex-col flex-1 gap-6" key={colIdx}>
                  {col?.map((item) => (
                    <div
                      key={item.name}
                      className={`group p-4 rounded-xl border border-transparent transition-all duration-300 cursor-pointer
                        ${
                          activeIndustry === item.name
                            ? "bg-primary-50 border-accent shadow-sm"
                            : "hover:bg-primary-50 hover:border-primary-100"
                        }`}
                      onMouseEnter={() => setActiveIndustry(item.name)}
                      onMouseLeave={() => setActiveIndustry(null)}
                    >
                      <a
                        href={`/industries/${item.seoInfo?.slug ?? "#"}`}
                        className="block no-underline"
                      >
                        <div className="text-primary-700 text-lg font-semibold mb-2 group-hover:text-primary-600 transition">
                          {item.name}
                        </div>

                        <div className="text-secondary-500 text-sm leading-relaxed group-hover:text-secondary-600 transition">
                          {item.description}
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              ))}

            </div>
          </div>
        

        <BottomPartDropdown />
      
    </div>
  );
};

export default IndustriesMenu;