"use client";

import { CultureCarouselData } from "@/types/career/cultureCarousel";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface Props {
  data: CultureCarouselData;
}

export default function CultureCarousel({ data }: Props) {
  if (!data?.images?.length) return null;

  const images = data.images;
  const total = images.length;
  const [index, setIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);

  // Update slides per view based on screen width
  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth >= 1280) setSlidesPerView(3);
      else if (window.innerWidth >= 768) setSlidesPerView(2);
      else setSlidesPerView(1);
    };
    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto play
  useEffect(() => {
    const auto = setInterval(next, 4000);
    return () => clearInterval(auto);
  }, [next]);

  // Swipe actions for mobile
  const [touchStart, setTouchStart] = useState(0);
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  return (
    <section className="bg-gray-50 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-gray-700 pb-1 border-b-2 border-gray-400 inline-block mb-3">
            {data.preTitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {data.title} <span className="text-cyan-500">{data.highlightedWord}</span>
          </h2>
        </div>

        {/* SLIDER */}
        <div
          className="relative overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${(index * 100) / slidesPerView}%)`,
              width: `${(total * 100) / slidesPerView}%`,
            }}
          >
            {images.map((img, i) => {
              const centerIndex = (index + Math.floor(slidesPerView / 2)) % total;
              const isCenter = i === centerIndex;

              return (
                <div
                  key={img.id}
                  className="flex-shrink-0 p-2 md:p-3"
                  style={{ width: `${100 / slidesPerView}%` }}
                >
                  <div
                    className={`relative w-full h-64 sm:h-72 md:h-80 rounded-2xl overflow-hidden transition-all duration-700 ${
                      isCenter ? "scale-110 shadow-2xl z-20" : "scale-95 opacity-80 z-10"
                    }`}
                  >
                    <Image src={img.src} alt={img.alt} fill className="object-cover" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* ARROWS */}
          <div className="flex justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 bg-white rounded-full shadow-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
            >
              <span className="text-2xl text-gray-700">‹</span>
            </button>
            <button
              onClick={next}
              className="w-12 h-12 bg-white rounded-full shadow-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
            >
              <span className="text-2xl text-gray-700">›</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
