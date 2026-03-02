"use client"

import { useState } from 'react';
import { FAQItem } from '@/types/microCategory';
import { CheckCircle } from 'lucide-react';

interface FAQProps {
  data: FAQItem[];
  title?: string;
}

const FAQ = ({ data, title = "Frequently Asked Questions" }: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 text-center">
          
         <div className="inline-flex items-center px-6 py-3 bg-primary-50 border border-primary-200 rounded-full text-primary-700 font-semibold text-sm mb-8">
            <CheckCircle className="w-5 h-5 mr-2" />
            {title}
          </div>
          
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Find answers to the most common questions about our services and processes.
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
