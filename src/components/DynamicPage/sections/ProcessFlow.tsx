"use client";

import { ChevronLeft, ChevronRight, Play, Pause, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const ProcessFlow3D = ({
  steps,
  title = "Our Process Journey",
  description = "A structured, transparent and high-performance workflow.",
}: any) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(
      () => setCurrentIndex((prev: number) => (prev + 1) % steps.length),
      5000
    );
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const nextStep = () =>
    setCurrentIndex((prev: number) => (prev + 1) % steps.length);

  const prevStep = () =>
    setCurrentIndex((prev: number) => (prev - 1 + steps.length) % steps.length);

  return (
    <section className="relative py-12 overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white">

      {/* Brand Glow Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 mb-6">
            <Sparkles className="w-5 h-5 mr-3 text-accent-400" />
            <span className="text-lg font-semibold tracking-wide">
              Interactive Process
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-6 !text-white">
            {title}
          </h2>

          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {/* ================= CAROUSEL ================= */}
        <div className="relative">

          {/* CARD */}
          <div className="relative bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 md:p-14 items-center min-h-[420px]">

              {/* TEXT SIDE */}
              <div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-accent-500 text-primary-900 rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg">
                    {currentIndex + 1}
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Step {currentIndex + 1}</p>
                    <p className="text-white font-semibold">
                      {steps[currentIndex]?.duration}
                    </p>
                  </div>
                </div>

                <h3 className="text-2xl !md:text-3xl font-bold mb-5 !text-white">
                  {steps[currentIndex]?.title}
                </h3>

                <p className="text-white/70 leading-relaxed mb-8">
                  {steps[currentIndex]?.description}
                </p>

                {/* Progress */}
                <div className="w-full bg-white/10 rounded-full h-2 mb-3">
                  <div
                    className="bg-gradient-to-r from-accent-400 to-accent-600 h-2 rounded-full transition-all duration-700"
                    style={{
                      width: `${((currentIndex + 1) / steps.length) * 100}%`,
                    }}
                  />
                </div>

                <p className="text-white/60 text-sm">
                  {Math.round(((currentIndex + 1) / steps.length) * 100)}%
                  Complete
                </p>
              </div>

              {/* ICON SIDE */}
              <div className="flex justify-center">
                <div className="w-40 h-40 md:w-64 md:h-64 bg-white/10 border border-white/10 rounded-3xl flex items-center justify-center text-6xl md:text-8xl shadow-inner">
                  {steps[currentIndex]?.icon}
                </div>
              </div>

            </div>
          </div>

          {/* ================= NAVIGATION ================= */}

          <div className="flex justify-center items-center gap-6 mt-10">

            <button
              onClick={prevStep}
              className="w-14 h-14 bg-white/10 border border-white/20 backdrop-blur-lg rounded-full flex items-center justify-center hover:bg-white/20 transition"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center px-6 py-3 bg-white/10 border border-white/20 rounded-xl backdrop-blur-lg hover:bg-white/20 transition"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 mr-2" />
              ) : (
                <Play className="w-5 h-5 mr-2" />
              )}
              {isPlaying ? "Pause" : "Play"}
            </button>

            <button
              onClick={nextStep}
              className="w-14 h-14 bg-white/10 border border-white/20 backdrop-blur-lg rounded-full flex items-center justify-center hover:bg-white/20 transition"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {steps.map((_: any, index: number) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-10 bg-accent-400"
                    : "w-3 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProcessFlow3D;