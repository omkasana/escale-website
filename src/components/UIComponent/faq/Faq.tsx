"use client";

import React, { useState } from "react";
import { FAQDataItem } from "@/types/faq";
import { ChevronDown } from "lucide-react";

type FaqProps = {
  data: FAQDataItem[];
};

const Faq: React.FC<FaqProps> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary-800">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-gray-200 border border-gray-200 rounded-lg">
          {data.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={i} className="transition-all duration-200">

                {/* Question */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <h3 className="!text-base sm:text-md !font-small !text-gray-900">
                    {item.title}
                  </h3>

                  <span
                    className={`flex items-center justify-center w-8 h-8 rounded-md transition-all duration-200 ${
                      isOpen
                        ? "bg-accent text-black"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-5 pb-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {item.content}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;