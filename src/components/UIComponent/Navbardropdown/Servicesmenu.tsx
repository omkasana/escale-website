"use client";

import { JSX, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import BottomPartDropdown from "./BottomPartDropdown";
import CustomImage from "../CustomImage";

/* ---------------- TYPES ---------------- */

export interface ServiceNode {
  icon: string;
  _id: string;
  title: string;
  description?: string;
  slug?: string;
  children?: ServiceNode[];
}

/* ---------------- COMPONENT ---------------- */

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

  const serviceData: ServiceNode[] = Array.isArray(data) ? data : [];

  const [activeMainId, setActiveMainId] = useState<string | null>(null);
  const [activeSubTitle, setActiveSubTitle] = useState<string | null>(null);
  const [mobileView, setMobileView] =
    useState<"main" | "sub" | "micro">("main");

  const menuRef = useRef<HTMLDivElement>(null);

  /* ---------------- INITIAL ACTIVE ---------------- */

  useEffect(() => {
    if (serviceData.length && !activeMainId) {
      setActiveMainId(serviceData[0]._id);
    }
  }, [serviceData, activeMainId]);

  const activeMain =
    serviceData.find(c => c._id === activeMainId) || null;

  const activeSub =
    activeMain?.children?.find(
      s => s.title === activeSubTitle
    ) || null;

  /* ---------------- CLOSE OUTSIDE (DESKTOP) ---------------- */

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

  /* ---------------- ESC CLOSE ---------------- */

  useEffect(() => {
    if (isMobile) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isMobile, onClose]);

  /* ---------------- LOCK BODY SCROLL ---------------- */

  useEffect(() => {
    if (activeMenu === "Services" && !isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeMenu, isMobile]);

  if (activeMenu !== "Services") return null;

  /* ======================================================
     MOBILE
  ====================================================== */

  /* ======================================================
   MOBILE (IMPROVED UX)
====================================================== */

  /* ======================================================
   MOBILE APP-LIKE DRAWER (FRAMER MOTION)
====================================================== */

  if (isMobile) {
    const handleClose = () => {
      setMobileView("main");
      setActiveSubTitle(null);
      onClose();
    };

    return (
      <AnimatePresence>
        {activeMenu === "Services" && (
          <>
            {/* BACKDROP */}
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
            />

            {/* DRAWER */}
            <motion.div
              className="fixed inset-y-0 right-0 w-full bg-white z-50 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(event, info) => {
                if (info.offset.x > 120) {
                  handleClose();
                }
              }}
            >
              {/* HEADER */}
              <div className="flex items-center p-4 border-b border-primary-100">
                {mobileView !== "main" && (
                  <button
                    onClick={() =>
                      setMobileView(
                        mobileView === "micro" ? "sub" : "main"
                      )
                    }
                    className="p-2"
                  >
                    <ChevronLeft className="text-primary-600" />
                  </button>
                )}

                <h3 className="ml-3 font-semibold text-primary-700">
                  Services
                </h3>

                <button
                  className="ml-auto p-2"
                  onClick={handleClose}
                >
                  <X className="text-primary-600" />
                </button>
              </div>

              {/* CONTENT */}
              <div className="overflow-y-auto h-[calc(100vh-64px)]">

                {mobileView === "main" &&
                  serviceData.map(cat => (
                    <div
                      key={cat._id}
                      className="p-4 border-b border-primary-50 flex justify-between items-center hover:bg-primary-50 transition"
                      onClick={() => {
                        setActiveMainId(cat._id);
                        setMobileView("sub");
                      }}
                    >
                      {cat.title}
                      <ChevronRight className="text-primary-500" />
                    </div>
                  ))}

                {mobileView === "sub" &&
                  activeMain?.children?.map(sub => (
                    <div
                      key={sub._id}
                      className="p-4 border-b border-primary-50 flex justify-between items-center hover:bg-primary-50 transition"
                      onClick={() => {
                        setActiveSubTitle(sub.title);
                        setMobileView("micro");
                      }}
                    >
                      {sub.title}
                      <ChevronRight className="text-primary-500" />
                    </div>
                  ))}

                {mobileView === "micro" &&
                  activeSub?.children?.map(micro => (
                    <Link
                      key={micro._id}
                      href={`/service/${micro.slug}`}
                      onClick={handleClose}
                      className="block p-4 border-b border-primary-50 hover:bg-primary-50 transition"
                    >
                      {micro.title}
                    </Link>
                  ))}

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }
  /* ======================================================
     DESKTOP (IMPROVED UX)
  ====================================================== */

  return (
    <>
      {/* BACKDROP */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30"
        onClick={onClose}
      />

      <div
        ref={menuRef}
        className="fixed left-0 top-[80px] w-full z-40 
        bg-white border-t border-primary-100 shadow-2xl 
        animate-in fade-in slide-in-from-top-2 duration-200 flex flex-col"

      >


        <div className="flex h-[600px] overflow-hidden">

          {/* LEFT COLUMN */}
          <div className="w-[300px] bg-primary-50 border-r border-primary-100 overflow-y-auto">

            <p className="text-primary-600 uppercase text-sm font-semibold px-6 py-4 tracking-wide">
              Services
            </p>

            {serviceData.map(cat => (
              <div
                key={cat._id}
                onMouseEnter={() => {
                  setActiveMainId(cat._id);
                  setActiveSubTitle(null);
                }}
                className={`flex items-center gap-3 px-6 py-4 cursor-pointer transition-all
                  ${activeMainId === cat._id
                    ? "bg-white text-primary-700 border-l-4 border-primary-600 shadow-sm"
                    : "text-gray-600 hover:text-primary-600 hover:bg-white"
                  }`}
              >
                <CustomImage
                  src={cat.icon}
                  alt={cat.title}
                  width={20}
                  height={20}
                  fill={false}
                />
                {cat.title}
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-1">

            {/* SUB COLUMN */}
            <div className="w-[300px] border-r border-primary-100 overflow-y-auto bg-white">

              <p className="text-primary-600 uppercase text-sm px-6 py-4">
                {activeMain?.title}
              </p>

              {activeMain?.children?.map(sub => (
                <div
                  key={sub._id}
                  onMouseEnter={() => setActiveSubTitle(sub.title)}
                  className={`px-6 py-4 cursor-pointer transition-all
                    ${activeSubTitle === sub.title
                      ? "text-primary-700 bg-primary-50 border-l-4 border-primary-600"
                      : "text-gray-600 hover:text-primary-600 hover:bg-primary-50"
                    }`}
                >
                  {sub.title}
                </div>
              ))}
            </div>

            {/* MICRO COLUMN */}
            <div className="flex-1 px-8 py-6 overflow-y-auto bg-white">

              {activeSub?.children ? (
                <>
                  <p className="text-primary-600 uppercase text-sm mb-6">
                    {activeSubTitle}
                  </p>

                  <div className="grid grid-cols-2 gap-6">
                    {activeSub.children.map(micro => (
                      <Link
                        key={micro._id}
                        href={`/service/${micro.slug}`}
                        onClick={onClose}
                        className="group p-5 rounded-xl border border-primary-100 bg-white hover:border-primary-400 hover:shadow-md transition-all duration-300"
                      >
                        <p className="text-gray-800 font-semibold group-hover:text-primary-600 transition">
                          {micro.title}
                        </p>

                        <p className="text-gray-500 text-sm mt-2 leading-relaxed 
              line-clamp-3 
              group-hover:line-clamp-none 
              transition-all duration-300">
  {micro.description}
</p>
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  Select a category
                </div>
              )}
            </div>

          </div>
        </div>

        <BottomPartDropdown />

      </div>
    </>
  );
};

export default ServiceMenu;