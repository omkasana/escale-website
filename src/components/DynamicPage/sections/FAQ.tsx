"use client"

import { useState } from 'react';
import { FAQItem } from '@/types/microCategory';

interface FAQProps {
  data: FAQItem[];
  title?: string;
}

const FAQ = ({ data, title = "Frequently Asked Questions" }: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {title}
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl">
            Get answers to common questions about our services and processes
          </p>
        </div>
        
        {/* FAQ Container with border and styling like your first component */}
        <div className="w-full px-4 md:px-10 mb-10">
          <div className="border border-gray-300 bg-white shadow-lg rounded-2xl p-6 divide-y divide-gray-200">
            {data.map((item, i) => (
              <div key={item.id}>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full cursor-pointer flex justify-between items-center py-4 text-left font-medium text-gray-800"
                >
                  {item.question}
                  <span className="text-xl">
                    {openIndex === i ? "−" : "+"}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === i ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <p className="text-gray-600 pb-4">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
