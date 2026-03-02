"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { testimonialsData } from "@/utils/dummy/testimonialsData";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);


  const {
    sectionTitle,
    sectionDescription,
    viewAllText,
    viewAllLink,
    testimonials,
  } = testimonialsData;

  const minSwipeDistance = 50;

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isAnimating) {
        handleNext();
      }
    }, 6000);

    return () => clearInterval(timer);
  }, [currentIndex, isAnimating]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (index === currentIndex || isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  /* ================= TOUCH SUPPORT ================= */
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;

    if (distance > minSwipeDistance) handleNext();
    if (distance < -minSwipeDistance) handlePrev();
  };

  /* ================= CURRENT ITEMS ================= */

  const next = testimonials[(currentIndex + 1) % testimonials.length];
  const shuffledTestimonials = [...testimonials].sort(() => 0.5 - Math.random());
  const current = shuffledTestimonials[currentIndex];

  return (
    <section className="py-12 bg-primary-900 relative overflow-hidden">

      {/* Subtle Accent Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/20 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative px-12">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold !text-white mb-5">
            {sectionTitle}
          </h2>

          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            {sectionDescription}
          </p>

          <Link
            href={viewAllLink}
            className="inline-flex items-center mt-6 text-accent font-medium hover:opacity-80 transition-all duration-300 group"
          >
            {viewAllText}
            <svg
              className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>

        {/* ================= TESTIMONIALS ================= */}
        <div
          ref={containerRef}
          className="relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >

          {/* ===== MOBILE ===== */}
          <div className="lg:hidden">
            <div className="max-w-md mx-auto">

              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white/40 transition-all duration-500 hover:shadow-xl">

                {/* Profile */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden mr-3 ring-2 ring-primary-100">
                      <Image
                        src={current.profileImage}
                        alt={current.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-800 text-base">
                        {current.name}
                      </h3>
                      <p className="text-secondary-500 text-sm">
                        {current.role}
                      </p>
                    </div>
                  </div>

                  <div className="w-20 h-10 relative opacity-80">
                    <Image
                      src={current.companyLogo}
                      alt={current.company}
                      fill
                      className="object-contain"
                      sizes="80px"
                    />
                  </div>
                </div>

                {/* Quote */}
                <h4 className="text-lg font-semibold text-primary-800 mb-3 leading-relaxed line-clamp-2">
                  "{current.testimonial.split(".")[0]}."
                </h4>

                <p className="text-secondary-600 leading-relaxed text-sm line-clamp-4">
                  {current.testimonial.split(".").slice(1).join(".").trim()}
                </p>

              </div>
            </div>
          </div>

          {/* ===== DESKTOP ===== */}
          <div className="hidden lg:grid grid-cols-3 xl:grid-cols-3 gap-8">
            {shuffledTestimonials.slice(0, 3).map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                {/* Profile */}
                <div className="flex items-center mb-6">

                  {/* Avatar */}
                  <div className="relative w-14 h-14 rounded-full bg-primary-700 text-white flex items-center justify-center font-semibold text-lg mr-3">
                    {testimonial.useInitial
                      ? testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                      : testimonial.profileImage && (
                        <Image
                          src={testimonial.profileImage}
                          alt={testimonial.name}
                          fill
                          className="object-cover rounded-full"
                        />
                      )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-primary-800 text-base">
                      {testimonial.name}
                    </h3>
                    <p className="text-secondary-500 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-secondary-600 text-sm leading-relaxed ">
                  {testimonial.testimonial}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= DOTS ================= */}
        <div className="flex justify-center mt-10 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`transition-all duration-300 rounded-full ${index === currentIndex
                  ? "bg-accent w-6 h-3"
                  : "bg-secondary-300 hover:bg-secondary-400 w-3 h-3"
                }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;