"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react";
import { CaseStudy } from "@/types/microCategory";

interface CaseStudiesCarouselProps {
  data: CaseStudy[];
  title?: string;
}

const CaseStudiesCarousel = ({
  data,
  title = "Success Stories",
}: CaseStudiesCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % data.length);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);

  const currentCase = data[currentIndex];

  return (
    <section className="relative py-12  overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white">

      {/* Accent Glow Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl text-sm font-semibold mb-6">
            Client Success
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6 !text-white">
            {title}
          </h2>

          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
            Real transformation stories delivered with measurable impact.
          </p>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* ================= LEFT CONTENT ================= */}
          <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">

            {/* Industry Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-accent-500/20 !text-accent-400 rounded-full text-sm font-semibold mb-6">
              {currentCase.industry}
            </div>

            {/* Title */}
            <h3 className="text-2xl md:text-3xl font-bold mb-4 !text-white">
              {currentCase.title}
            </h3>

            <p className="text-white/60 mb-8">
              Client:{" "}
              <span className="text-accent-400 font-semibold">
                {currentCase.client}
              </span>
            </p>

            {/* Challenge */}
            <div className="mb-8">
              <h4 className="text-lg font-bold mb-3 !text-white">Challenge</h4>
              <p className="text-white/70 leading-relaxed">
                {currentCase.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="mb-8">
              <h4 className="text-lg font-bold mb-3 !text-white">Solution</h4>
              <p className="text-white/70 leading-relaxed">
                {currentCase.solution}
              </p>
            </div>

            {/* Results */}
            <div>
              <h4 className="text-lg font-bold mb-4 flex items-center !text-white">
                <TrendingUp className="w-5 h-5 text-accent-400 mr-2" />
                Results
              </h4>

              <div className="space-y-3">
                {currentCase.results.map((result, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-5 h-5 bg-accent-500 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-2 h-2 bg-primary-900 rounded-full"></div>
                    </div>
                    <span className="text-white/80 font-medium">
                      {result}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div>

            {/* Image */}
            <div className="relative mb-8">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src={currentCase.image}
                  alt={currentCase.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">
                      {currentCase.client}
                    </div>
                    <div className="text-sm text-white/60">
                      {currentCase.industry}
                    </div>
                  </div>
                  <div className="text-accent-400 font-bold text-lg">
                    Success Delivered
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mb-8">

              <button
                onClick={prevSlide}
                className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {data.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-3 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-accent-400"
                        : "w-3 bg-white/40 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4">
              {currentCase.results.slice(0, 3).map((result, index) => {
                const number = result.match(/\d+[%x]?/)?.[0] || "✓";
                const label = result.replace(/\d+[%x]?/, "").trim();

                return (
                  <div
                    key={index}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 text-center"
                  >
                    <div className="text-xl font-bold text-accent-400 mb-1">
                      {number}
                    </div>
                    <div className="text-xs text-white/60 font-medium">
                      {label}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesCarousel;