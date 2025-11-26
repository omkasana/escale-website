"use client";

import { EscaleGalleryCarouselData } from "@/types/career/escaleGalleryCarousel";
import Image from "next/image";
import { useEffect, useState } from "react";

interface EscaleGalleryCarouselProps {
  data: EscaleGalleryCarouselData;
}

export default function EscaleGalleryCarousel({ data }: EscaleGalleryCarouselProps) {
  const images = data?.images || [];
  const total = images.length;
  const [index, setIndex] = useState(0);

  if (!total) return null;

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    const auto = setInterval(next, 4000);
    return () => clearInterval(auto);
  }, []);

  const [touchStart, setTouchStart] = useState(0);
  const swipeStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const swipeEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  return (
    <section className="bg-gray-50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        
        <div
          className="relative w-full overflow-hidden"
          onTouchStart={swipeStart}
          onTouchEnd={swipeEnd}
        >
          <div className="flex justify-center items-center gap-3 md:gap-6 transition-all duration-700">

            {images.map((img, i) => {
              const isCenter = i === index;
              const left = (index - 1 + total) % total;
              const right = (index + 1) % total;

              let state = "other";
              if (isCenter) state = "center";
              else if (i === left || i === right) state = "side";

              return (
                <div
                  key={i}
                  className={`
                    relative rounded-2xl overflow-hidden transition-all duration-700 
                    ${state === "center"
                      ? "w-72 h-56 md:w-96 md:h-72 lg:w-[420px] lg:h-[320px] scale-110 z-20"
                      : state === "side"
                      ? "w-40 h-40 md:w-60 md:h-56 opacity-70 scale-90 z-10 hidden md:block"
                      : "hidden"
                    }
                  `}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              );
            })}

          </div>

          {/* arrows */}
          <div className="flex justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 bg-white shadow-xl border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100"
            >
              <span className="text-2xl">‹</span>
            </button>

            <button
              onClick={next}
              className="w-12 h-12 bg-white shadow-xl border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100"
            >
              <span className="text-2xl">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
