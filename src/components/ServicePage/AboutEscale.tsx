"use client";

import { Award } from "lucide-react";

interface AboutProps {
  data: any;
}

export const AboutEscaleDark = ({ data }: AboutProps) => {
  return (
    <section className="py-28 relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE CONTENT */}
          <div>

            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-semibold mb-8 border border-white/20">
              About ESCale
            </div>

            <h2 className="!text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight !text-white">
              {data?.title}
            </h2>

            <p className="text-xl text-white/80 mb-6 leading-relaxed">
              {data?.description}
            </p>

            <p className="text-lg text-white/70 leading-relaxed mb-10">
              {data?.longDescription}
            </p>

            {/* Highlights */}
            <div className="space-y-5">
              {data?.highlights?.map((highlight: string, index: number) => (
                <div key={index} className="flex items-start group">
                  <div className="flex-shrink-0 w-9 h-9 bg-accent-500 rounded-full flex items-center justify-center mr-4 mt-1 shadow-lg group-hover:scale-110 transition-transform">
                    <svg
                      className="w-5 h-5 text-primary-900"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>

                  <span className="text-white/90 font-semibold text-lg group-hover:text-white transition">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE VISUAL CARD */}
          <div className="relative">

            <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-10 border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">

              <div className="space-y-8">

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-accent-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <Award className="w-7 h-7 text-primary-900" />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold !text-white">
                        Industry Excellence
                      </h3>
                      <p className="text-sm text-white/70">
                        Digital Innovation Leaders
                      </p>
                    </div>
                  </div>

                  <div className="text-3xl font-bold text-accent-400">
                    98%
                  </div>
                </div>

                <div className="w-full bg-white/20 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-accent-400 to-accent-600 h-3 rounded-full"
                    style={{ width: "98%" }}
                  ></div>
                </div>

                {/* Small Metrics */}
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div>
                    <div className="text-2xl font-bold text-accent-400">
                      24/7
                    </div>
                    <div className="text-sm text-white/70">
                      Dedicated Support
                    </div>
                  </div>

                  <div>
                    <div className="text-2xl font-bold text-accent-400">
                      99.9%
                    </div>
                    <div className="text-sm text-white/70">
                      Uptime Guarantee
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Floating Accent */}
            <div className="absolute -top-6 -right-6 w-6 h-6 bg-accent-400 rounded-full opacity-40 animate-pulse"></div>
          </div>

        </div>
      </div>
    </section>
  );
};