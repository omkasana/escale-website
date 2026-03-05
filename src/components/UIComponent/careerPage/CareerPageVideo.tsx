"use client";

import { CareerPageVideoData } from "@/types/career/careerPageVideo";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface CareerPageVideoProps {
  data: CareerPageVideoData;
}

export default function CareerPageVideo({ data }: CareerPageVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Parallax Effect
  useEffect(() => {
    const handleScroll = () => {
      if (!videoRef.current) return;
      const offset = window.scrollY;
      videoRef.current.style.transform = `translateY(${offset * 0.2}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => {
      setLoaded(true);
      video.play().catch(() => {});
    };

    video.addEventListener("loadeddata", handleLoaded);
    video.load();

    return () => {
      video.removeEventListener("loadeddata", handleLoaded);
    };
  }, [data.videoSrc]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[90vh] min-h-[620px] overflow-hidden bg-black"
    >
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
      >
        <source src={data.videoSrc} type="video/mp4" />
      </video>

      {/* Dynamic Brightness Layer */}
      <div className="absolute inset-0 bg-black/60 backdrop-brightness-75" />

      {/* Animated Gradient Shift */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-transparent to-accent/10 animate-gradientMove" />

      {/* Blur Edge Fade */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black via-transparent to-black opacity-80" />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="particle" />
        <div className="particle delay-200" />
        <div className="particle delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">
        <div
          className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Animated Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold !text-white leading-tight mb-6 animate-fadeUp">
            {data.title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed animate-fadeUp delay-200">
            {data.subtitle}
          </p>

          {/* Glass Morphism CTA Container */}
          <div className="inline-flex flex-col sm:flex-row gap-4 p-4 rounded-xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl animate-fadeUp delay-300">
            <Link
              href={data.buttons.primary.href}
              className="px-8 py-3 rounded-lg bg-accent text-black font-semibold text-sm sm:text-base hover:opacity-90 transition-all"
            >
              {data.buttons.primary.text}
            </Link>

            
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/70 text-xs animate-bounce">
        <span>Scroll</span>
        <div className="w-5 h-8 border border-white/50 rounded-full mt-2 flex justify-center">
          <div className="w-1 h-2 bg-white mt-1 rounded-full animate-scrollDot" />
        </div>
      </div>
    </section>
  );
}