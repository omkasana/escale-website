'use client'

import { ChevronLeft, ChevronRight, Play, Pause, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const ProcessFlow3D = ({
  steps,
  title = "Our Process Journey",
  description = "Immersive experience through our development workflow",
}: any) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(
      () => setCurrentIndex((prev: number) => (prev + 1) % steps.length),
      4000
    );
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const nextStep = () => setCurrentIndex((prev: number) => (prev + 1) % steps.length);
  const prevStep = () => setCurrentIndex((prev: number) => (prev - 1 + steps.length) % steps.length);

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-10 w-52 h-52 bg-purple-500/20 blur-3xl rounded-full animate-float"></div>
        <div className="absolute bottom-24 right-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full animate-float-delayed"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2.5 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 mb-6">
            <Sparkles className="w-5 h-5 mr-2 text-yellow-300" />
            <span className="text-base md:text-lg font-semibold text-white tracking-wide">
              Interactive Journey
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent leading-tight mb-4">
            {title}
          </h2>
          <p className="text-lg sm:text-xl text-blue-200/80 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Carousel */}
        {/* Carousel */}
        <div className="relative h-[520px] sm:h-[600px] perspective">
          <div className="relative w-full h-full preserve-3d">
            {steps.map((step: any, index: number) => {
              const position = (index - currentIndex + steps.length) % steps.length;
              const active = position === 0;

              return (
                <div
                  key={step.id}
                  className={`absolute inset-0 transition-all duration-700 ease-out transform ${active
                      ? "translate-x-0 translate-z-0 opacity-100 scale-100"
                      : position === 1
                        ? "translate-x-full -translate-z-40 opacity-40 scale-95"
                        : position === steps.length - 1
                          ? "-translate-x-full -translate-z-40 opacity-40 scale-95"
                          : "opacity-0 scale-75"
                    }`}
                >
                  <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 p-6 sm:p-10 shadow-2xl h-full flex flex-col justify-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center h-full">

                      {/* Text Content */}
                      <div className="order-2 md:order-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl flex items-center justify-center text-xl sm:text-2xl font-bold shadow-lg">
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-blue-300 text-sm sm:text-base">Step {index + 1}</p>
                            <p className="text-white text-lg sm:text-xl font-semibold">{step.duration}</p>
                          </div>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                          {step.title}
                        </h3>

                        <p className="text-blue-100/90 text-base sm:text-lg leading-relaxed mb-6">
                          {step.description}
                        </p>

                        <div className="w-full bg-white/20 rounded-full h-2 mb-3">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all"
                            style={{ width: `${((index + 1) / steps.length) * 100}%` }}
                          />
                        </div>
                        <p className="text-blue-200 text-sm sm:text-base">
                          {Math.round(((index + 1) / steps.length) * 100)}% Complete
                        </p>
                      </div>

                      {/* Icon Box */}
                      <div className="order-1 md:order-2 flex justify-center">
                        <div className="w-28 h-28 sm:w-40 sm:h-40 md:w-full md:h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-white/10 p-8 sm:p-10 flex items-center justify-center text-5xl sm:text-8xl text-white">
                          {step.icon}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Arrows moved below on mobile */}
         {/* NAVIGATION ARROWS */}
{/* Desktop */}
<div className="hidden md:flex justify-between items-center absolute inset-y-1/2 -translate-y-1/2 w-full pointer-events-none">
  <button
    onClick={prevStep}
    className="pointer-events-auto ml-[-60px] w-14 h-14 bg-white/10 rounded-full border border-white/20 backdrop-blur-lg flex items-center justify-center hover:bg-white/20 transition-all"
  >
    <ChevronLeft className="text-white w-6 h-6" />
  </button>

  <button
    onClick={nextStep}
    className="pointer-events-auto mr-[-60px] w-14 h-14 bg-white/10 rounded-full border border-white/20 backdrop-blur-lg flex items-center justify-center hover:bg-white/20 transition-all"
  >
    <ChevronRight className="text-white w-6 h-6" />
  </button>
</div>

{/* Mobile */}
<div className="flex md:hidden justify-center gap-6 mt-6 mb-3">
  <button
    onClick={prevStep}
    className="w-12 h-12 bg-white/10 rounded-full border border-white/20 backdrop-blur-lg flex items-center justify-center hover:bg-white/20 transition-all"
  >
    <ChevronLeft className="text-white w-6 h-6" />
  </button>
  <button
    onClick={nextStep}
    className="w-12 h-12 bg-white/10 rounded-full border border-white/20 backdrop-blur-lg flex items-center justify-center hover:bg-white/20 transition-all"
  >
    <ChevronRight className="text-white w-6 h-6" />
  </button>
</div>

        </div>

        {/* Bottom Controls */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center px-6 py-3 bg-white/10 rounded-xl border border-white/20 backdrop-blur-lg hover:bg-white/20 transition-all"
          >
            {isPlaying ? <Pause className="w-5 h-5 text-white mr-3" /> : <Play className="w-5 h-5 text-white mr-3" />}
            <span className="text-white">{isPlaying ? "Pause" : "Play"}</span>
          </button>

          <div className="flex gap-2 bg-white/10 px-5 py-3 rounded-xl border border-white/20 backdrop-blur-lg">
            {steps.map((_: any, index: number) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? "bg-white scale-125" : "bg-white/40 hover:bg-white/60"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        .perspective { perspective: 1200px; }
        .preserve-3d { transform-style: preserve-3d; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(20px); }
        }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 10s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default ProcessFlow3D;
