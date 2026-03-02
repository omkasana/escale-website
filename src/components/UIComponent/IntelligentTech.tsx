"use client";

import { useRef } from "react";
import Link from "next/link";
import { intelligentTechData } from "@/utils/dummy/intelligentTechData";

const IntelligentTech = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const { sectionTitle, sectionSubtitle, ctaText, ctaLink, services } =
    intelligentTechData;

  return (
    <section className="relative min-h-[100svh] overflow-hidden">

      {/* ================= VIDEO BACKGROUND ================= */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/video01.mp4" type="video/mp4" />
        </video>

        {/* AI Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-primary-800/85 to-primary-700/75" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 flex items-center min-h-[100svh] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 w-full">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* ================= LEFT ================= */}
            <div className="text-center md:text-left">

              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold !text-white mb-5 leading-tight max-w-xl mx-auto md:mx-0">
                {sectionTitle}
              </h2>

              <p className="text-base sm:text-lg text-white/80 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
                {sectionSubtitle}
              </p>

              <Link
                href={ctaLink}
                className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-primary text-white font-semibold rounded-xl shadow-lg hover:bg-primary-700 transition-all duration-300 group"
              >
                {ctaText}
                <svg
                  className="ml-3 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300"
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

            {/* ================= RIGHT (CARDS) ================= */}
            <div className="space-y-4 sm:space-y-5 mt-6 md:mt-0">

              {services.slice(0, 3).map((service) => (
                <Link key={service.id} href={service.link} className="group block">
                  <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5 sm:p-6 transition-all duration-300 hover:bg-white/10 hover:border-accent/50">

                    {/* Accent bar */}
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-xl" />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">

                        <h3 className="text-base sm:text-lg font-semibold !text-white mb-2 group-hover:text-accent transition-colors duration-300">
                          {service.title}
                        </h3>

                        <p className="text-sm sm:text-base text-white/70 leading-relaxed line-clamp-2">
                          {service.description}
                        </p>

                      </div>

                      <div className="flex-shrink-0 text-white/70 group-hover:text-accent transition">
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>

                    </div>

                  </div>
                </Link>
              ))}

            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default IntelligentTech;