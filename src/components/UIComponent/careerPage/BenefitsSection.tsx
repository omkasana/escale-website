"use client";

import { BenefitsSectionData } from "@/types/career/benefitsSection";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface BenefitsSectionProps {
  data: BenefitsSectionData;
}

export default function BenefitsSection({ data }: BenefitsSectionProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  if (!data) return null;

  const toggleDropdown = (id: string) => {
    setOpenDropdown(prev => (prev === id ? null : id)); // ✅ only one open
  };

  // 🔥 Scroll Parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-b from-white to-gray-50"
    >
      {/* 🔥 Dynamic Gradient Background */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        className="absolute -top-60 -left-60 w-[600px] h-[600px] bg-accent/20 blur-[180px] opacity-40"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* ================= LEFT IMAGE ================= */}
          <div className="lg:sticky lg:top-32">

            <motion.div
              style={{ y: yParallax }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-80 md:h-[480px]">
                <Image
                  src={data.image}
                  alt="Team collaboration"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-12"
            >
              <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
                {data.preTitle}
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight relative inline-block">
                {data.title}{" "}
                <span className="text-accent">
                  {data.highlightedWord}
                </span>

                {/* 🔥 Animated line reveal */}
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 0.8 }}
                  className="absolute -bottom-2 left-0 h-[3px] bg-accent"
                />
              </h2>

              <p className="mt-5 text-gray-600 leading-relaxed max-w-lg">
                {data.description}
              </p>
            </motion.div>

            {/* ================= ACCORDION ================= */}
            <div className="space-y-6">

              {data.dropdowns.map((dropdown, index) => {
                const isOpen = openDropdown === dropdown.id;

                return (
                  <motion.div
                    key={dropdown.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ rotateX: 3, rotateY: -3 }}
                    className="relative bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-lg transition-all duration-300 overflow-hidden"
                  >

                    {/* Ripple Effect */}
                    <button
                      onClick={() => toggleDropdown(dropdown.id)}
                      className="relative w-full flex items-center justify-between px-6 py-5 text-left overflow-hidden group"
                    >
                      <span className="absolute inset-0 bg-accent/10 scale-0 group-active:scale-100 transition-transform duration-500 rounded-2xl" />

                      <div className="flex items-center gap-3 relative z-10">
                        <CheckCircle className="w-5 h-5 text-accent" />
                        <h3 className="!text-base font-semibold text-gray-900">
                          {dropdown.title}
                        </h3>
                      </div>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="relative z-10"
                      >
                        <svg
                          className="w-5 h-5 text-gray-700"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </button>

                    {/* Content */}
                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                      className="px-6 overflow-hidden"
                    >
                      <div className="pb-6 pt-2 space-y-3">
                        {dropdown.content.map((item, i) => (
                          <div key={i} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 mr-3"></span>
                            <span className="text-sm text-gray-700 leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                  </motion.div>
                );
              })}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}