"use client";

import { CarouselSlide } from "@/types/CarouselSlide";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

interface BannerProps {
  banners: CarouselSlide[];
  bottomTab?: boolean;
  height?: "full" | "half";
  align?: "left" | "center" | "right";
}

const Banner: React.FC<BannerProps> = ({
  banners,
  bottomTab = true,
  height = "full",
  align = "left",
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const SLIDE_DURATION = 6000;
  const PROGRESS_INTERVAL = 50;

  const computedHeight =
    height === "half"
      ? "h-[65vh] sm:h-[60vh] md:h-[70vh]"
      : "min-h-screen";

  const clearIntervals = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const startAutoSlide = useCallback(() => {
    clearIntervals();
    let elapsed = 0;

    intervalRef.current = setInterval(() => {
      elapsed += PROGRESS_INTERVAL;
      setProgress((elapsed / SLIDE_DURATION) * 100);

      if (elapsed >= SLIDE_DURATION) {
        setCurrentSlide((prev) => (prev + 1) % banners.length);
        elapsed = 0;
        setProgress(0);
      }
    }, PROGRESS_INTERVAL);
  }, [banners.length]);

  useEffect(() => {
    startAutoSlide();
    return clearIntervals;
  }, [currentSlide, startAutoSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  /* ================= ALIGNMENT LOGIC ================= */

  const alignmentClasses = {
    left: {
      wrapper: "justify-start text-left lg:pl-12",
      maxWidth: "mr-auto text-left",
      buttonWrap: "justify-start",
    },
    center: {
      wrapper: "justify-center text-center",
      maxWidth: "mx-auto text-center",
      buttonWrap: "justify-center",
    },
    right: {
      wrapper: "justify-end text-right lg:pr-12",
      maxWidth: "ml-auto text-right",
      buttonWrap: "justify-end",
    },
  };

  return (
    <section className={`relative w-full overflow-hidden ${computedHeight}`}>
      {banners.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{
            backgroundImage: `url(${slide.backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark Layer */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#001f4d]/95 via-[#002b66]/85 to-[#003d99]/60" />

          {/* ================= CONTENT ================= */}
          <div
            className={`relative z-20 flex items-center h-full ${alignmentClasses[align].wrapper}`}
          >
            <div className="px-6 sm:px-8 lg:px-12 w-full">
              <div
                className={`max-w-3xl py-16 sm:py-20 md:py-0 ${alignmentClasses[align].maxWidth}`}
              >
                {/* Subtitle */}
                {slide.subtitle && (
                  <div className="mb-4 sm:mb-6">
                    <span className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent text-xs sm:text-sm font-semibold border border-accent/40 backdrop-blur-sm">
                      {slide.subtitle}
                    </span>
                  </div>
                )}

                {/* Title */}
                <h1 className="!text-white text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.15] tracking-tight mb-4 sm:mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)]">
                  {slide.title}
                </h1>

                {/* Description */}
                <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 max-w-2xl line-clamp-3">
                  {slide.description}
                </p>

                {/* Buttons */}
                <div
                  className={`flex flex-col sm:flex-row gap-4 ${alignmentClasses[align].buttonWrap}`}
                >
                  {slide.buttonLink && (
                    <Link
                      href={slide.buttonLink}
                      className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl bg-accent text-black font-semibold shadow-lg hover:bg-accent-600 hover:shadow-xl transition-all duration-300"
                    >
                      {slide.buttonText}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* ================= DESKTOP TABS ================= */}
      {bottomTab && height === "full" && (
        <div className="absolute bottom-0 left-0 right-0 z-30 hidden sm:block">
          <div className="flex bg-[#001f4d]/85 backdrop-blur-lg border-t border-white/10">
            {banners.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => goToSlide(index)}
                className={`flex-1 py-4 text-sm font-medium transition-all duration-300 ${
                  index === currentSlide
                    ? "text-accent bg-white/5"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {slide.subtitle}

                {index === currentSlide && (
                  <div
                    className="h-1 bg-accent mt-2 transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ================= MOBILE DOTS ================= */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 sm:hidden z-30">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-8 h-2 bg-accent"
                : "w-2 h-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;