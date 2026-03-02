"use client";

import { LifeAtEscaleData } from "@/types/career/lifeAtEscale";
import Image from "next/image";
import { useState } from "react";

interface LifeAtEscaleProps {
  data: LifeAtEscaleData;
}

export default function LifeAtEscale({ data }: LifeAtEscaleProps) {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setActiveCard(prev => (prev === id ? null : id));
  };

  return (
    <section className="relative py-24 bg-[#0f172a] overflow-hidden">
      
      {/* Subtle Accent Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent uppercase tracking-wide mb-4">
            {data.preTitle}
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold !text-white mb-6">
            {data.sectionTitle}{" "}
            <span className="text-accent">
              {data.highlightedText}
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.cards.map((card) => {
            const isActive = activeCard === card.id;

            return (
              <div key={card.id} className="relative h-[360px] perspective">
                <div
                  className={`relative w-full h-full transition-transform duration-700 transform-style ${
                    isActive ? "rotate-y-180" : ""
                  }`}
                >

                  {/* FRONT */}
                  <div className="absolute inset-0 backface-hidden rounded-lg overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-lg group">

                    <div className="relative h-full">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                        <h3 className="text-lg font-semibold !text-white">
                          {card.title}
                        </h3>

                        <button
                          onClick={() => toggleCard(card.id)}
                          className="w-9 h-9 rounded-md bg-white/90 text-black flex items-center justify-center hover:bg-accent transition"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-lg border border-white/10 bg-white/10 backdrop-blur-xl p-6 shadow-2xl flex flex-col">

                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">
                        {card.title}
                      </h3>

                      <button
                        onClick={() => toggleCard(card.id)}
                        className="w-9 h-9 rounded-md bg-white/20 text-white hover:bg-accent hover:text-black transition flex items-center justify-center"
                      >
                        ✕
                      </button>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      {card.content}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}