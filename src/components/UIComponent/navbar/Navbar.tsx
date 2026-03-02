"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { navItems } from "@/utils/config/navigation";
import {
  ChevronDown,
  ChevronLeft,
  MenuIcon,
  X
} from "lucide-react";

import ServicesMenu from "@/components/UIComponent/Navbardropdown/Servicesmenu";
import IndustriesMenu from "@/components/UIComponent/Navbardropdown/Industriesmenu";
import WhoWeAreMenu from "@/components/UIComponent/Navbardropdown/WhoWeAremenu";

import { whoWeAreData } from "@/utils/dummy/navbar/DropdownWhoWeAre";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { NAVBAR } from "@/utils/constant/route";

interface NavBarData {
  services?: any;
  industries?: any;
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [navBarData, setNavbarData] = useState<NavBarData | null>(null);

  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileView, setMobileView] = useState<
    "main" | "services" | "industries" | "who"
  >("main");

  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [openSub, setOpenSub] = useState<string | null>(null);

  /* ================= SCROLL ================= */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= BODY LOCK ================= */
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "auto";
  }, [isMobileOpen]);

  /* ================= FETCH ================= */
  useEffect(() => {
    const fetchNavbar = async () => {
      try {
        const res = await getRequest(NAVBAR.GET);
        setNavbarData(res.data);
      } catch {}
    };
    fetchNavbar();
  }, []);

  const closeAll = () => {
    setIsMobileOpen(false);
    setMobileView("main");
    setHoveredItem(null);
    setOpenCategory(null);
    setOpenSub(null);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#001f4d]/90 backdrop-blur-xl border-b border-white/10 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* LOGO */}
            <Link href="/" onClick={closeAll} className="flex items-center">
              <Image
                src="/images/escale-logo.webp"
                width={150}
                height={50}
                alt="logo"
                className="brightness-0 invert"
              />
            </Link>

            {/* DESKTOP CENTER MENU */}
            <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 space-x-10">
              {navItems.map(item => (
                <div
                  key={item.label}
                  onMouseEnter={() =>
                    item.hasDropdown && setHoveredItem(item.label)
                  }
                  className="relative"
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="text-white/80 hover:text-accent transition text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button className="flex items-center text-white/80 hover:text-accent text-sm font-medium whitespace-nowrap">
                      {item.label}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* CONTACT (DESKTOP) */}
            <div className="hidden lg:block">
              <Link href="/contact">
                <button className="px-6 py-2 rounded-lg bg-accent text-black font-semibold shadow-lg hover:bg-accent-600 transition">
                  Contact
                </button>
              </Link>
            </div>

            {/* MOBILE ICON RIGHT */}
            <button
              className="lg:hidden text-white ml-auto"
              onClick={() => setIsMobileOpen(true)}
            >
              <MenuIcon size={26} />
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE DRAWER ================= */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-md z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeAll}
            />

            <motion.div
              className="fixed inset-y-0 left-0 w-[88%] max-w-sm bg-white z-50 shadow-2xl flex flex-col"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
            >
              {/* HEADER */}
              <div className="flex items-center px-6 py-5 border-b border-gray-200">
                {mobileView !== "main" && (
                  <button
                    onClick={() => setMobileView("main")}
                    className="mr-3"
                  >
                    <ChevronLeft />
                  </button>
                )}
                <span className="font-semibold text-lg">
                  {mobileView === "main"
                    ? "Menu"
                    : mobileView === "services"
                    ? "Services"
                    : mobileView === "industries"
                    ? "Industries"
                    : "Who We Are"}
                </span>
                <button className="ml-auto" onClick={closeAll}>
                  <X />
                </button>
              </div>

              {/* CONTENT */}
              <div className="flex-1 overflow-y-auto py-4">

                {/* MAIN */}
                {mobileView === "main" &&
                  navItems.map(item =>
                    item.href ? (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeAll}
                        className="block px-6 py-4 text-gray-800 font-medium hover:bg-gray-50 transition"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        key={item.label}
                        onClick={() =>
                          setMobileView(
                            item.label === "Services"
                              ? "services"
                              : item.label === "Industries"
                              ? "industries"
                              : "who"
                          )
                        }
                        className="w-full text-left px-6 py-4 font-medium hover:bg-gray-50 transition"
                      >
                        {item.label}
                      </button>
                    )
                  )}

                {/* SERVICES ACCORDION */}
                {mobileView === "services" &&
                  navBarData?.services?.map((cat: any) => (
                    <div key={cat._id} className="border-b border-gray-100">

                      <button
                        onClick={() =>
                          setOpenCategory(
                            openCategory === cat._id ? null : cat._id
                          )
                        }
                        className="w-full flex justify-between items-center px-6 py-4 font-semibold text-primary-700"
                      >
                        {cat.title}
                        <ChevronDown
                          className={`transition-transform ${
                            openCategory === cat._id
                              ? "rotate-180"
                              : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {openCategory === cat._id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            {cat.children?.map((sub: any) => (
                              <div key={sub._id}>

                                <button
                                  onClick={() =>
                                    setOpenSub(
                                      openSub === sub._id
                                        ? null
                                        : sub._id
                                    )
                                  }
                                  className="w-full flex justify-between items-center pl-10 pr-6 py-3 text-gray-700 font-medium"
                                >
                                  {sub.title}
                                  <ChevronDown
                                    className={`transition-transform ${
                                      openSub === sub._id
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  />
                                </button>

                                <AnimatePresence>
                                  {openSub === sub._id && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{
                                        height: "auto",
                                        opacity: 1
                                      }}
                                      exit={{ height: 0, opacity: 0 }}
                                    >
                                      {sub.children?.map(
                                        (micro: any) => (
                                          <Link
                                            key={micro._id}
                                            href={`/service/${micro.slug}`}
                                            onClick={closeAll}
                                            className="block pl-16 pr-6 py-2 text-sm text-gray-600 hover:text-primary-600"
                                          >
                                            {micro.title}
                                          </Link>
                                        )
                                      )}
                                    </motion.div>
                                  )}
                                </AnimatePresence>

                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  ))}

                {/* INDUSTRIES */}
                {mobileView === "industries" &&
                  navBarData?.industries?.map((item: any) => (
                    <Link
                      key={item.name}
                      href={`/industries/${item.seoInfo?.slug}`}
                      onClick={closeAll}
                      className="block px-6 py-4 hover:bg-gray-50"
                    >
                      {item.name}
                    </Link>
                  ))}

                {/* WHO */}
                {mobileView === "who" &&
                  whoWeAreData.map(item => (
                    <Link
                      key={item.title}
                      href={item.link ?? "#"}
                      onClick={closeAll}
                      className="block px-6 py-4 hover:bg-gray-50"
                    >
                      {item.title}
                    </Link>
                  ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* DESKTOP DROPDOWNS */}
      {hoveredItem === "Services" && (
        <ServicesMenu
          data={navBarData?.services}
          activeMenu="Services"
          onClose={() => setHoveredItem(null)}
        />
      )}

      {hoveredItem === "Industries" && (
        <IndustriesMenu
          data={navBarData?.industries}
          activeMenu="Industries"
          onClose={() => setHoveredItem(null)}
        />
      )}

      {hoveredItem === "Who We Are" && (
        <WhoWeAreMenu
          activeMenu="Who We Are"
          onClose={() => setHoveredItem(null)}
        />
      )}
    </>
  );
}