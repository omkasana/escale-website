"use client";

import Link from "next/link";
import { awardsData } from "@/utils/dummy/AawardsData";

const cardStyles = [
  "bg-gradient-to-br from-[#7F1D1D] to-[#B91C1C]",   // deep red
  "bg-gradient-to-br from-[#065F46] to-[#10B981]",   // emerald green
  "bg-gradient-to-br from-[#4C1D95] to-[#7C3AED]",   // royal purple
  "bg-gradient-to-br from-[#9A3412] to-[#F97316]",   // burnt orange
  "bg-gradient-to-br from-[#92400E] to-[#F59E0B]"    // golden amber
];
const Awards = () => {
  const { sectionTitle, sectionDescription, awards } = awardsData;

  return (
    <section className="min-h-screen flex items-center py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-6 w-full">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary-800 mb-5">
            {sectionTitle}
          </h2>

          <p className="text-base text-secondary-600 max-w-2xl mx-auto leading-relaxed">
            {sectionDescription}
          </p>

          <div className="mt-6 flex justify-center">
            <div className="h-[2px] w-14 bg-accent rounded-full" />
          </div>
        </div>

        {/* ================= CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {awards.map((award, index) => (
            <Link key={award.id} href={award.link} className="group">
              <div
                className={`relative rounded-2xl p-8 h-[340px] flex flex-col justify-between text-white transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl ${cardStyles[index % cardStyles.length]}`}
              >
                {/* Soft radial glow */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* LOGO */}
                <div className="flex-1 flex items-center justify-center">
                  <div className="opacity-90 group-hover:scale-105 transition duration-300">
                    {award.logoComponent}
                  </div>
                </div>

                {/* CONTENT */}
                <div>

                  <div className="flex items-start gap-2 mb-4">
                    <span className="text-lg">🏆</span>

                    {/* TITLE – STRICT 2 LINES */}
                    <h3 className="text-lg !text-white font-medium leading-snug line-clamp-2 min-h-[48px]">
                      {award.title}
                    </h3>
                  </div>

                  {/* YEARS */}
                  <div className="flex flex-wrap gap-2 items-center align-middle center">
                    {award.years.map((year, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-medium bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm"
                      >
                        {year}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Awards;