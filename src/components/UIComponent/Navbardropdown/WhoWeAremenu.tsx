"use client";

import { useState, useEffect } from "react";
import { whoWeAreData } from "@/utils/dummy/navbar/DropdownWhoWeAre";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import BottomPartDropdown from "./BottomPartDropdown";

const ITEMS_PER_COLUMN = 2;

export const WhoWeAreMenu = ({
  activeMenu,
  onClose,
  isMobile = false,
}: {
  activeMenu: string | null;
  onClose: () => void;
  isMobile?: boolean;
}) => {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const columns = [];
  for (let i = 0; i < whoWeAreData.length; i += ITEMS_PER_COLUMN) {
    columns.push(whoWeAreData.slice(i, i + ITEMS_PER_COLUMN));
  }

  useEffect(() => {
    setIsVisible(activeMenu === "Who We Are");
  }, [activeMenu]);

  if (activeMenu !== "Who We Are") return null;

  /* ======================================================
     MOBILE VERSION (LIGHT THEME)
  ====================================================== */

  if (isMobile) {
    return (
      <div className="fixed inset-0 bg-white z-50">

        {/* Header */}
        <div className="px-4 py-4 border-b border-primary-100 flex items-center">
          <button
            onClick={onClose}
            className="mr-3 text-primary-600"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <h3 className="font-semibold text-primary-700">
            Who We Are
          </h3>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {whoWeAreData.map((item) => (
            <Link key={item.title} href={item.link ?? "#"}>
              <div className="group p-4 rounded-xl border border-primary-100 hover:border-accent hover:bg-primary-50 transition-all duration-300">
                <div className="text-base font-semibold text-primary-700 group-hover:text-primary-600 transition">
                  {item.title}
                </div>

                <div className="text-sm text-secondary-500 mt-2 leading-relaxed">
                  {item.description}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <BottomPartDropdown />
      </div>
    );
  }

  /* ======================================================
     DESKTOP VERSION (LIGHT THEME)
  ====================================================== */

  return (
    <div
      className={`fixed left-0 w-full z-40 bg-white border-t border-primary-100 shadow-xl transition-all duration-300 ${
        isVisible
          ? "top-[80px] opacity-100 visible"
          : "top-[60px] opacity-0 invisible"
      } flex flex-col`}
      onMouseLeave={onClose}
    >
      

        <div className="flex min-h-[400px]">

          <div className="w-full py-8 px-16">

            

            {/* Grid */}
            <div className="flex w-full gap-16">

              {columns.map((col, colIdx) => (
                <div className="flex flex-col flex-1 gap-10" key={colIdx}>
                  {col.map((item) => (
                    <Link key={item.title} href={item.link ?? "#"}>
                      <div
                        className={`group p-5 rounded-xl border border-transparent transition-all duration-300 cursor-pointer
                        ${
                          activeItem === item.title
                            ? "bg-primary-50 border-accent shadow-sm"
                            : "hover:bg-primary-50 hover:border-primary-100"
                        }`}
                        onMouseEnter={() => setActiveItem(item.title)}
                        onMouseLeave={() => setActiveItem(null)}
                      >
                        <div className="text-lg font-semibold text-primary-700 mb-3 group-hover:text-primary-600 transition">
                          {item.title}
                        </div>

                        <div className="text-secondary-500 text-sm leading-relaxed line-clamp-3">
                          {item.description}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}

            </div>
          </div>
        </div>

        <BottomPartDropdown />
      
    </div>
  );
};

export default WhoWeAreMenu;