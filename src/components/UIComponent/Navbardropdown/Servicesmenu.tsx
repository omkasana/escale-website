"use client";

import { JSX, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Code,
  Cloud,
  Shield,
  Cpu,
  Database,
  Users
} from "lucide-react";
import BottomPartDropdown from "./BottomPartDropdown";

/* ---------------------------------- */
/* ICON MAP */
/* ---------------------------------- */

const iconMap: Record<string, JSX.Element> = {
  "Build & Secure": <Shield size={18} />,
  "Top 1% Talent": <Users size={18} />,
  "Industry Compliances": <Shield size={18} />,
  "Digital Transformation": <Cpu size={18} />,
  "Product Engineering": <Code size={18} />,
  "Cloud & Devops": <Cloud size={18} />,
  "Data & AI": <Database size={18} />
};

const getIcon = (title: string) =>
  iconMap[title] || <Code size={18} />;

/* ---------------------------------- */
/* TYPES */
/* ---------------------------------- */

export interface ServiceNode {
  _id: string;
  title: string;
  description?: string;
  slug?: string;
  children?: ServiceNode[];
}

/* ---------------------------------- */
/* COMPONENT */
/* ---------------------------------- */

const ServiceMenu = ({
  data,
  activeMenu,
  onClose,
  isMobile = false
}: {
  data: ServiceNode[] | null;
  activeMenu: string | null;
  onClose: () => void;
  isMobile?: boolean;
}) => {

  /* ---------- SAFETY ---------- */
  const serviceData: ServiceNode[] = Array.isArray(data) ? data : [];

  /* ---------- STATE ---------- */
  const [activeMainId, setActiveMainId] = useState<string | null>(null);
  const [activeSubTitle, setActiveSubTitle] = useState<string | null>(null);

  const [mobileView, setMobileView] =
    useState<"main" | "sub" | "micro">("main");

  const menuRef = useRef<HTMLDivElement>(null);

  /* ---------- INIT ---------- */

  useEffect(() => {

    console.log("Service Data in Menu:", serviceData);
    if (serviceData.length && !activeMainId) {
      setActiveMainId(serviceData[0]._id);
    }
  }, [serviceData]);

  const activeMain =
    serviceData.find(c => c._id === activeMainId) || null;

  const activeSub =
    activeMain?.children?.find(
      s => s.title === activeSubTitle
    ) || null;

  /* ---------- CLOSE ON OUTSIDE ---------- */

  useEffect(() => {
    if (isMobile) return;

    const handler = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isMobile, onClose]);

  if (activeMenu !== "Services") return null;

  /* ======================================================
     MOBILE
  ====================================================== */

  if (isMobile) {
    return (
      <div className="fixed inset-0 bg-white z-50">

        {/* Header */}
        <div className="flex items-center p-4 border-b">
          {mobileView !== "main" && (
            <button
              onClick={() =>
                setMobileView(
                  mobileView === "micro" ? "sub" : "main"
                )
              }
            >
              <ChevronLeft />
            </button>
          )}

          <h3 className="ml-3 font-semibold">Services</h3>

          <button className="ml-auto" onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Main */}
        {mobileView === "main" && (
          <div>
            {serviceData.map(cat => (
              <div
                key={cat._id}
                className="p-4 border-b flex justify-between"
                onClick={() => {
                  setActiveMainId(cat._id);
                  setMobileView("sub");
                }}
              >
                {cat.title}
                <ChevronRight />
              </div>
            ))}
          </div>
        )}

        {/* Sub */}
        {mobileView === "sub" && (
          <div>
            {activeMain?.children?.map(sub => (
              <div
                key={sub._id}
                className="p-4 border-b flex justify-between"
                onClick={() => {
                  setActiveSubTitle(sub.title);
                  setMobileView("micro");
                }}
              >
                {sub.title}
                <ChevronRight />
              </div>
            ))}
          </div>
        )}

        {/* Micro */}
        {mobileView === "micro" && (
          <div>
            {activeSub?.children?.map(micro => (
              <Link
                key={micro._id}
                href={`/services/${micro.slug}`}
                onClick={onClose}
                className="block p-4 border-b"
              >
                {micro.title}
              </Link>
            ))}
          </div>
        )}

      </div>
    );
  }

  /* ======================================================
     DESKTOP
  ====================================================== */

  return (
    <div
      ref={menuRef}
      className="fixed left-0 top-[80px] w-full z-40 bg-white border-t border-gray-200 shadow-lg"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
    >
      <div className="max-w-[1336px] w-full mx-auto flex flex-col">
        <div className="flex min-h-[400px]">

          {/* LEFT – MAIN CATEGORIES */}
          <div className="relative max-w-[313px] w-full bg-[#fbf9f9] border-r border-gray-200 py-[34px] pr-[30px] pl-[59px]">
            {/* background stretch */}
            <div className="before:content-[''] before:absolute before:right-full before:top-0 before:w-screen before:h-full before:bg-[#fbf9f9]" />

            <p className="text-black/50 text-[16px] font-medium uppercase mb-4">
              Services
            </p>

            <div className="space-y-3.5">
              {serviceData.map(cat => (
                <div
                  key={cat._id}
                  onMouseEnter={() => {
                    setActiveMainId(cat._id);
                    setActiveSubTitle(null);
                  }}
                  className={`flex items-center gap-3 rounded-lg cursor-pointer
                py-[16px] pr-[14px] pl-[21px] text-[16px] font-medium transition-all
                ${activeMainId === cat._id
                      ? "bg-white text-[#e02424] shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-red-200"
                      : "bg-white/50 text-[#667085] hover:bg-white"
                    }`}
                >
                  <span className="text-[16px]">{getIcon(cat.title)}</span>
                  {cat.title}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex bg-white w-[calc(100%-313px)]">

            {/* SUB CATEGORIES */}
            <div className="max-w-[302px] w-full py-[34px] pt-4 border-r border-gray-200 bg-white">
              <p className="text-black/50 text-[16px] font-medium uppercase mb-4 pl-[21px]">
                {activeMain?.title}
              </p>

              {activeMain?.children?.map(sub => (
                <div
                  key={sub._id}
                  onMouseEnter={() => setActiveSubTitle(sub.title)}
                  className={`cursor-pointer border-b border-gray-200
                ${activeSubTitle === sub.title
                      ? "bg-gray-50 border-l-2 border-[#e02424]"
                      : ""
                    }`}
                >
                  <div
                    className={`px-[21px] pt-3 pb-4 text-[16px] font-medium transition-colors
                  ${activeSubTitle === sub.title
                        ? "text-[#e7313d] font-semibold"
                        : "text-[#667085] hover:text-[#e7313d]"
                      }`}
                  >
                    {sub.title}
                  </div>
                </div>
              ))}
            </div>

            {/* MICRO CATEGORIES */}
            <div className="bg-white w-[calc(100%-302px)] py-4 px-4 min-h-[292px]">
              {activeSub?.children ? (
                <>
                  <p className="text-black/50 text-[12px] font-medium uppercase mb-4">
                    {activeSubTitle}
                  </p>

                  <div className="grid grid-cols-3 gap-4">
                    {activeSub.children.map(micro => (
                      <Link
                        key={micro._id}
                        href={`/services/${micro.slug}`}
                        className="block rounded-lg p-3 transition-all hover:bg-[#f3f3f3]"
                      >
                        <p className="text-[#101828] text-[18px] font-medium">
                          {micro.title}
                        </p>
                         <p className="text-[#667085] text-[16px] leading-[1.43] mt-2 mb-0 font-['Inter',_sans-serif]">
                                {micro.description}
                              </p>

                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-400 text-lg">
                    Select a service category to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <BottomPartDropdown />
      </div>
    </div>

  );
};

export default ServiceMenu;
