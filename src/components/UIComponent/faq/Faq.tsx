"use client"
import React from 'react'
import { FAQDataItem } from '@/types/faq';
import { useState } from 'react';


type FaqProps = {
  data: FAQDataItem[];
};

export const Faq: React.FC<FaqProps> = ({ data }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    return (
        <>
            {data.map((item, i) => (
                <div key={i}>
                    <button
                        onClick={() => setOpenIndex(openIndex === i ? null : i)}
                        className="w-full cursor-pointer flex justify-between items-center py-4 text-left font-medium text-gray-800"
                    >
                        {item.title}
                        <span className="text-xl">
                            {openIndex === i ? "−" : "+"}
                        </span>
                    </button>
                    <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? "max-h-40" : "max-h-0"
                            }`}
                    >
                        <p className="text-gray-600 pb-4">{item.content}</p>
                    </div>
                </div>
            ))}
        </>
    )
}

export default Faq