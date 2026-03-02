"use client";

import { TechnologyItem } from "@/types/microCategory";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TechnologyGridProps {
  data: TechnologyItem[];
  title?: string;
  description?: string;
  theme?: "light" | "dark";
}

const TechnologyGrid = ({
  data,
  title = "Technology Stack",
  description = "Modern tools and frameworks we excel at",
  theme = "light",
}: TechnologyGridProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const isDark = theme === "dark";

  const allCategories = data.map((tech) => tech.category).filter(Boolean);
  const uniqueCategories = Array.from(new Set(allCategories));
  const categories = ["all", ...uniqueCategories];

  const filteredData =
    selectedCategory === "all"
      ? data
      : data.filter((tech) => tech.category === selectedCategory);

  /* ================= THEME CLASSES ================= */

  const sectionClass = isDark
    ? "py-12 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white relative overflow-hidden"
    : "py-12 bg-bg-secondary relative overflow-hidden";

  const headingClass = isDark
    ? "!text-white"
    : "text-primary-900";

  const descriptionClass = isDark
    ? "text-white/70"
    : "text-text-secondary";

  const filterActive = isDark
    ? "bg-primary-600 text-white shadow-md"
    : "bg-primary-600 text-white shadow-md";

  const filterInactive = isDark
    ? "bg-white/10 border border-white/20 text-white hover:bg-white/20"
    : "bg-white border border-primary-200 text-primary-700 hover:bg-primary-50";

  const cardClass = isDark
    ? "group bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-accent-400/40 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
    : "group bg-white rounded-3xl p-8 shadow-md border border-primary-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300";

  const progressBg = isDark ? "bg-white/20" : "bg-primary-100";

  const categoryBadge = isDark
    ? "capitalize bg-white/10 !text-white px-3 py-1 rounded-full"
    : "capitalize bg-primary-50 text-primary-700 px-3 py-1 rounded-full";

  const expertText = isDark
    ? "!text-accent-400 font-semibold"
    : "text-accent-600 font-semibold";

  return (
    <section className={sectionClass}>

      {/* Glow Only in Light Mode */}
      {!isDark && (
        <>
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-40"></div>
        </>
      )}

      <div className=" px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${headingClass}`}>
            {title}
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${descriptionClass}`}>
            {description}
          </p>
        </div>

        {/* ================= CATEGORY FILTER ================= */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium capitalize transition-all duration-300 ${
                selectedCategory === category
                  ? filterActive
                  : filterInactive
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* ================= GRID ================= */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
        >
          <AnimatePresence>
            {filteredData.map((tech, index) => (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className={cardClass}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                </div>

                {/* Content */}
                <h3
                  className={`font-bold text-lg mb-2 ${
                    isDark ? "!text-white group-hover:text-accent-400" : "text-primary-900 group-hover:text-accent-600"
                  } transition-colors`}
                >
                  {tech.name}
                </h3>

                <p
                  className={`text-sm mb-6 ${
                    isDark ? "text-white/70" : "text-text-secondary"
                  } line-clamp-2`}
                >
                  {tech.description}
                </p>

                {/* Progress */}
                <div className={`w-full ${progressBg} rounded-full h-2 mb-4`}>
                  <div
                    className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(index % 5 + 1) * 20}%` }}
                  ></div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center text-xs">
                  <span className={categoryBadge}>
                    {tech.category}
                  </span>
                  <span className={expertText}>Expert</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default TechnologyGrid;