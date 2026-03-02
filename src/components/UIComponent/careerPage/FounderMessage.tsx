"use client";

import { FounderMessageData } from "@/types/career/founderMessage";
import Image from "next/image";
import { motion } from "framer-motion";

interface FounderMessageProps {
  data: FounderMessageData;
}

export default function FounderMessage({ data }: FounderMessageProps) {
  return (
    <section className="relative py-24 bg-[#0f172a] overflow-hidden">
      
      {/* Subtle Accent Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">

          {/* ================= IMAGE ================= */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">

              {/* Glow behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-cyan-500/20 opacity-30" />

              <div className="relative h-72 sm:h-80 md:h-[360px] lg:h-[420px]">
                <Image
                  src={data.founderImage}
                  alt={data.founderName}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* ================= CONTENT ================= */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >

            {/* Glass Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">

              {/* Title */}
              <h2 className="!text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold !text-white mb-6 leading-tight">
                {data.title}{" "}
                <span className="text-accent">
                  {data.highlightedWord}
                </span>
              </h2>

              {/* Message */}
              <p className="!text-gray-300 !text-sm sm:text-base md:text-lg leading-relaxed mb-8">
                {data.message}
              </p>

              {/* Divider */}
              <div className="w-16 h-[2px] bg-accent mb-6" />

              {/* Founder Details */}
              <div>
                <h3 className="!text-lg md:text-xl font-semibold !text-white">
                  {data.founderName}
                </h3>
                <p className="!text-sm md:text-base text-gray-400 mt-1">
                  {data.founderTitle}
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}