"use client";

import { CultureCarouselData } from "@/types/career/cultureCarousel";
import Image from "next/image";
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Props {
  data: CultureCarouselData;
}

export default function CultureCarousel({ data }: Props) {
  if (!data?.images?.length) return null;

  const images = data.images;
  const total = images.length;

  /* ==============================
     Infinite Clone Logic
  =============================== */
  const clonedSlides = useMemo(() => {
    return [...images.slice(-3), ...images, ...images.slice(0, 3)];
  }, [images]);

  const [index, setIndex] = useState(3);
  const [slidesPerView, setSlidesPerView] = useState(3);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startX = useRef(0);
  const velocity = useRef(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  /* ==============================
     Responsive Slides
  =============================== */
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1280) setSlidesPerView(3);
      else if (window.innerWidth >= 768) setSlidesPerView(2);
      else setSlidesPerView(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* ==============================
     Scroll Reveal Animation
  =============================== */
  const { scrollYProgress } = useScroll({
    target: sliderRef,
    offset: ["start 90%", "end 60%"],
  });

  const revealY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const revealOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  /* ==============================
     Navigation
  =============================== */
  const next = useCallback(() => {
    setIndex((prev) => prev + 1);
  }, []);

  const prev = useCallback(() => {
    setIndex((prev) => prev - 1);
  }, []);

  /* ==============================
     Infinite Reset
  =============================== */
  useEffect(() => {
    if (index >= total + 3) {
      setTimeout(() => setIndex(3), 500);
    }
    if (index < 3) {
      setTimeout(() => setIndex(total + 2), 500);
    }
  }, [index, total]);

  /* ==============================
     Autoplay
  =============================== */
  useEffect(() => {
    const auto = setInterval(() => next(), 6000);
    return () => clearInterval(auto);
  }, [next]);

  /* ==============================
     Momentum Drag Physics
  =============================== */
  const handleDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handleMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - startX.current;
    velocity.current = delta;
    setDragOffset(delta);
  };

  const handleUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (velocity.current > 120) prev();
    else if (velocity.current < -120) next();

    setDragOffset(0);
  };

  /* ==============================
     Magnetic Glass Arrows
  =============================== */
  const handleMagnet = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const resetMagnet = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "translate(0px,0px)";
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            {data.preTitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {data.title}{" "}
            <span className="text-accent">
              {data.highlightedWord}
            </span>
          </h2>
        </div>

        {/* SLIDER */}
        <motion.div
          ref={sliderRef}
          style={{ y: revealY, opacity: revealOpacity }}
          className="relative group overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseDown={handleDown}
          onMouseMove={handleMove}
          onMouseUp={handleUp}
          onMouseLeave={handleUp}
        >
          <div
            className="flex gap-8 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{
              transform: `translateX(calc(-${index * (100 / slidesPerView)}% + ${dragOffset}px))`,
            }}
          >
            {clonedSlides.map((img, i) => {
              const isCenter =
                i === index + Math.floor(slidesPerView / 2);

              return (
                <motion.div
                  key={i}
                  animate={{
                    scale: isCenter ? 1.05 : 0.92,
                    filter: isCenter
                      ? "brightness(1)"
                      : "brightness(0.6)",
                  }}
                  transition={{ duration: 0.6 }}
                  className="flex-shrink-0"
                  style={{ width: `${100 / slidesPerView}%` }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 6,
                      ease: "easeInOut",
                    }}
                    className="relative h-72 md:h-80 rounded-3xl overflow-hidden shadow-2xl"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* GLASS ARROWS */}
          <button
            onClick={prev}
            onMouseMove={handleMagnet}
            onMouseLeave={resetMagnet}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full backdrop-blur-xl bg-white/30 border border-white/40 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 hover:shadow-2xl"
          >
            ‹
          </button>

          <button
            onClick={next}
            onMouseMove={handleMagnet}
            onMouseLeave={resetMagnet}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full backdrop-blur-xl bg-white/30 border border-white/40 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 hover:shadow-2xl"
          >
            ›
          </button>
        </motion.div>
      </div>
    </section>
  );
}