"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const BrandShowcase = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section className="py-12 md:py-20 bg-primary-50 overflow-hidden relative">

      {/* Animation Styles */}
      <style>{`
        .brand-scroll {
          animation: infiniteScroll ${isMobile ? "6s" : "12s"} linear infinite;
        }
        @media (min-width: 768px) {
          .brand-scroll:hover { 
            animation-play-state: paused; 
          }
        }
        @keyframes infiniteScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
      `}</style>

      {/* Title Section */}
      <div className="text-center mb-10 md:mb-14 px-4">
        <h2 className="text-primary-600 text-xs md:text-sm font-semibold uppercase tracking-[0.25em]">
          Delivering Value To Clients Worldwide
        </h2>

        {/* Accent Divider */}
        <div className="mt-4 flex justify-center">
          <div className="h-[3px] w-16 bg-accent rounded-full" />
        </div>
      </div>

      {/* Brand Scroller */}
      <div className="relative overflow-hidden">

        {/* Fade Edges (Branded) */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary-50 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary-50 to-transparent z-10"></div>

        <div className="flex brand-scroll whitespace-nowrap">

          {/* Image 1 */}
          <div className="inline-block w-full flex-shrink-0">
            <div className="flex justify-center items-center px-6">
              <Image
                src={
                  isMobile
                    ? "/images/brands-mobile.webp"
                    : "/images/brands-desktop.webp"
                }
                alt="Brand logos"
                width={isMobile ? 600 : 1920}
                height={isMobile ? 400 : 200}
                className="w-full h-auto max-w-full object-contain opacity-80 hover:opacity-100 transition duration-500"
                priority
              />
            </div>
          </div>

          {/* Duplicate for seamless loop */}
          <div className="inline-block w-full flex-shrink-0">
            <div className="flex justify-center items-center px-6">
              <Image
                src={
                  isMobile
                    ? "/images/brands-mobile.webp"
                    : "/images/brands-desktop.webp"
                }
                alt="Brand logos duplicate"
                width={isMobile ? 600 : 1920}
                height={isMobile ? 400 : 200}
                className="w-full h-auto max-w-full object-contain opacity-80 hover:opacity-100 transition duration-500"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;