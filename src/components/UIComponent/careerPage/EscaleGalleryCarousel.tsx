"use client";

import { EscaleGalleryCarouselData } from "@/types/career/escaleGalleryCarousel";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface EscaleGalleryCarouselProps {
  data: EscaleGalleryCarouselData;
}

export default function EscaleGalleryCarousel({ data }: EscaleGalleryCarouselProps) {
  const images = data?.images || [];
  const total = images.length;

  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);

  const startX = useRef(0);

  if (!total) return null;

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    const auto = setInterval(() => next(), 7000);
    return () => clearInterval(auto);
  }, [index]);

  const handleDown = (e: React.MouseEvent) => {
    setDragging(true);
    startX.current = e.clientX;
  };

  const handleMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    const delta = e.clientX - startX.current;
    setDragOffset(delta);
  };

  const handleUp = () => {
    if (!dragging) return;
    setDragging(false);

    if (dragOffset > 120) prev();
    else if (dragOffset < -120) next();

    setDragOffset(0);
  };

  return (
    <section className="relative py-24 bg-[#0f172a] overflow-hidden">

      {/* Subtle Accent Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-semibold !text-white">
            Escale <span className="text-accent">Moments</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Where innovation meets culture.
          </p>
        </div>

        {/* Slider */}
        <div
          className="relative overflow-hidden group"
          onMouseDown={handleDown}
          onMouseMove={handleMove}
          onMouseUp={handleUp}
          onMouseLeave={handleUp}
        >
          <div
            className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{
              transform: `translateX(calc(-${index * 25}% + ${dragOffset}px))`
            }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className="
          flex-shrink-0
          w-[85%] sm:w-[48%] md:w-[31%] lg:w-[23%]
        "
              >
                <div className="relative h-[300px] md:h-[350px] overflow-hidden rounded-lg shadow-lg group/card transition-all duration-500 hover:scale-[1.03]">

                  {/* Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover/card:scale-110"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />

                  {/* Caption */}
                  

                </div>
              </div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
          >
            <svg
              className="w-5 h-5 text-white mx-auto"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
          >
            <svg
              className="w-5 h-5 text-white mx-auto"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}