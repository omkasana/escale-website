"use client";

import { TechnologyItem } from "@/types/microCategory";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TechnologyGridProps {
  data: TechnologyItem[];
  title?: string;
  description?: string;
}

const TechnologyGrid = ({
  data,
  title = "Technology Stack",
  description = "Modern tools and frameworks we excel at",
}: TechnologyGridProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const allCategories = data.map((tech) => tech.category).filter(Boolean);
  const uniqueCategories = Array.from(new Set(allCategories));
  const categories = ["all", ...uniqueCategories];

  const filteredData =
    selectedCategory === "all"
      ? data
      : data.filter((tech) => tech.category === selectedCategory);

  return (
    <section className="py-24 bg-bg-secondary relative overflow-hidden">

      {/* Soft Brand Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-900">
            {title}
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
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
                  ? "bg-primary-600 text-white shadow-md"
                  : "bg-white border border-primary-200 text-primary-700 hover:bg-primary-50"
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
              transition: {
                staggerChildren: 0.08,
              },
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
                className="group bg-white rounded-3xl p-8 shadow-md border border-primary-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-bold text-lg mb-2 text-primary-900 group-hover:text-accent-600 transition-colors">
                  {tech.name}
                </h3>

                <p className="text-text-secondary text-sm mb-6 line-clamp-2">
                  {tech.description}
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-primary-100 rounded-full h-2 mb-4">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(index % 5 + 1) * 20}%` }}
                  ></div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center text-xs text-secondary-500">
                  <span className="capitalize bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
                    {tech.category}
                  </span>
                  <span className="text-accent-600 font-semibold">
                    Expert
                  </span>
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