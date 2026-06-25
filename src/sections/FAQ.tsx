import React, { useState } from "react";
import { Plane } from "lucide-react";

interface FAQProps {
  isDark: boolean;
}

const faqData = [
  {
    question: "How far in advance do I need to book a flight?",
    answer: "For maximum aircraft availability, we recommend booking at least 24 to 48 hours in advance. However, our dedicated concierge team can frequently accommodate short-notice requests in as little as 2 to 4 hours depending on your departure location.",
  },
  {
    question: "Are pets allowed inside the private cabin?",
    answer: "Yes, our private flights are entirely pet-friendly. Your pets are welcome to travel inside the main cabin with you without the need for crating, ensuring a stress-free journey for the entire family.",
  },
  {
    question: "Which safety certifications does the fleet maintain?",
    answer: "Our network strictly adheres to global safety standards, including ARGUS Platinum and Wyvern Wingman ratings. Every aircraft undergoes rigorous maintenance schedules and is operated by highly experienced, type-rated flight crews.",
  },
  {
    question: "Can you accommodate custom in-flight catering requests?",
    answer: "Absolutely. Prior to departure, our concierge team will coordinate directly with you or your personal assistant to curate bespoke in-flight menus sourced from premium local partners or Michelin-starred establishments.",
  },
  {
    question: "How do you ensure absolute passenger privacy?",
    answer: "We operate through private FBOs (Fixed-Base Operators) rather than crowded public terminals. This allows for discreet boarding, secure tarmac access, and fully encrypted communication channels throughout your entire travel experience.",
  },
];

export const FAQ: React.FC<FAQProps> = ({ isDark }) => {
const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      className={`w-full py-32 px-6 md:px-12 lg:px-20 transition-colors duration-700 relative overflow-hidden ${
        isDark 
          ? "bg-[#090908] text-white" 
          : "bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-50/20 via-stone-50 to-neutral-50 text-stone-900"
      }`}
    >
      {/* Animated 3D Blueprint Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] dark:opacity-[0.14] mix-blend-overlay" 
        style={{
          backgroundImage: `linear-gradient(to right, #d97706 1px, transparent 1px), linear-gradient(to bottom, #d97706 1px, transparent 1px)`,
          backgroundSize: '90px 90px',
          animation: 'blueprint-pulse 10s ease-in-out infinite alternate'
        }}
      />
      
      <style>{`
        @keyframes blueprint-pulse {
          0% { opacity: 0.05; transform: scale(1); }
          100% { opacity: 0.12; transform: scale(1.01); }
        }
      `}</style>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Centered Premium Header */}
        <div className="flex flex-col items-center text-center mb-16">
          
          <h2 className="text-4xl md:text-6xl font-serif tracking-tight mb-6 font-medium leading-[1.1]">
            Frequently Asked Questions
          </h2>
          <p className={`text-sm md:text-base font-light leading-relaxed tracking-wide max-w-xl ${
            isDark ? "text-slate-400" : "text-stone-600"
          }`}>
            Clear answers regarding luxury travel operations, elite standards, and bespoke services.
          </p>
        </div>

        {/* Full-Width Attractive Animated Accordion */}
        <div className="flex flex-col gap-6 w-full">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className={`rounded-[32px] border border-transparent backdrop-blur-md overflow-hidden transition-all duration-300 relative w-full ${
                  isDark 
                    ? isOpen 
                      ? "bg-[#161614]/90 border-amber-500/40 shadow-2xl shadow-black/50" 
                      : "bg-[#141412]/40 hover:border-white/15"
                    : isOpen 
                      ? "bg-white/95 border-amber-500/50 shadow-2xl shadow-stone-900/5" 
                      : "bg-white/50 hover:border-stone-300"
                }`}
              >
                {/* Active Card Glowing Indicator Line */}
                {isOpen && (
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-full" />
                )}

                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-8 md:p-10 flex items-center justify-between gap-8 cursor-pointer group"
                >
                  <span className={`text-base md:text-xl font-serif tracking-tight transition-colors font-medium leading-[1.2] pr-4 ${
                    isDark 
                      ? isOpen ? "text-amber-white" : "text-white"
                      : isOpen ? "text-[#2b1f13]" : "text-stone-900"
                  }`}>
                    {item.question}
                  </span>
                  {/* Plane Icon Button that rotates -45deg (pointing upward/taking off) when open */}
                  <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-105 ${
                    isDark 
                      ? "border-white/10 bg-white/5 text-white" 
                      : "border-stone-200 bg-stone-50 text-stone-900"
                  } ${isOpen ? "-rotate-45 bg-amber-500 border-amber-500 text-black  shadow-lg shadow-amber-500/20" : "rotate-0"}`}>
                    <Plane className="w-5 h-5" />
                  </div>
                </button>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className={`p-8 pt-0 md:p-10 md:pt-0 text-xs md:text-sm font-light leading-relaxed tracking-wide max-w-3xl border-t border-transparent dark:border-white/5 ${
                      isDark ? "text-slate-400" : "text-stone-600"
                    }`}>
                      {item.answer}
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
};