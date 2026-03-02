"use client";

import { ApplyNowCtaData } from "@/types/career/applyNowCta";
import Link from "next/link";
import { motion } from "framer-motion";

interface ApplyNowCtaProps {
  data: ApplyNowCtaData;
}

export default function ApplyNowCta({ data }: ApplyNowCtaProps) {
  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-white to-gray-50 overflow-hidden">

      {/* Background Image Layer */}
      {data.backgroundImage && (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${data.backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}

      {/* Soft Accent Glow */}
      <div className="absolute -top-32 -right-32 w-[400px] h-[400px] bg-accent/10 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-cyan-400/10 blur-[140px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Glass Container */}
        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-2xl px-8 py-12 md:px-12 md:py-16">

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {data.title}
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8">
            {data.subtitle}
          </p>

          {/* CTA Button */}
          <Link
            href={data.buttonLink}
            className="inline-flex items-center px-8 py-3 rounded-full bg-accent text-white font-semibold text-sm md:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:scale-105"
          >
            {data.buttonText}
            <svg
              className="ml-2 w-4 h-4 md:w-5 md:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>

        </div>
      </motion.div>
    </section>
  );
}