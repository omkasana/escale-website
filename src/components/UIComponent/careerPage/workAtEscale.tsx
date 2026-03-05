"use client";

import { WorkAtEscaleData } from "@/types/career/workAtEscale";
import Image from "next/image";
import Link from "next/link";

interface WorkAtEscaleProps {
  data: WorkAtEscaleData;
}

export default function WorkAtEscale({ data }: WorkAtEscaleProps) {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">

          {/* Pre-title */}
          <p className="text-sm font-medium text-accent mb-4 tracking-wide uppercase">
            {data.preTitle}
          </p>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-primary-800 leading-tight mb-6">
            {data.sectionTitle}{" "}
            <span className="text-accent">
              {data.highlightedWord}
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {data.cards.map((card) => (
            <Link
              key={card.id}
              href={card.link}
              className="group relative rounded-lg overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70" />
              </div>

              {/* Content */}
              <div className="p-6 flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-medium text-gray-900 group-hover:text-accent transition-colors duration-300">
                  {card.title}
                </h3>

                <div className="flex items-center justify-center w-8 h-8 rounded-md bg-gray-100 group-hover:bg-accent transition-all duration-300">
                  <svg
                    className="w-4 h-4 text-gray-600 group-hover:text-black transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href={data.viewAllButton.href}
            className="inline-flex items-center px-8 py-3 rounded-lg bg-accent text-black font-semibold text-sm hover:opacity-90 transition-all duration-300"
          >
            {data.viewAllButton.text}
          </Link>
        </div>

      </div>
    </section>
  );
}