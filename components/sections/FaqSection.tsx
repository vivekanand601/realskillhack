// components/sections/FaqSection.tsx
"use client";

import { useState } from "react";

export default function FaqSection({ faqItems }: any) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faqs-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          Frequently Asked <span className="text-indigo-600">Questions</span>
        </h2>

        <div className="space-y-4">
          {faqItems.map((faq: any, index: number) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all 
              duration-300 border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 lg:p-8 flex items-center justify-between"
              >
                <span className="font-semibold text-lg lg:text-xl text-gray-900">
                  {faq.question}
                </span>

                <svg
                  className={`w-6 h-6 text-gray-400 transform transition-transform duration-200 ${
                    openIndex === index ? "rotate-45 text-indigo-600" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>

              <div
                className={`px-6 lg:px-8 transition-all duration-300 ${
                  openIndex === index ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
                } overflow-hidden`}
              >
                <p className="text-gray-600 text-lg leading-relaxed">{faq.answer}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
