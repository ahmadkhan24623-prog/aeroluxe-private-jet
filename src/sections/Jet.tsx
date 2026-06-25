import React, { useEffect, useRef, useState } from "react";
import { Plane, ChevronLeft, ChevronRight, Clock, Users, Gauge } from "lucide-react";
import gsap from "gsap";

interface JetProps {
  isDark: boolean;
}

// Detailed specs for each aircraft model
const jetFleet = [
  {
    name: "Global 8000",
    category: "Heavy Jet Flagship",
    seats: "19 Passengers",
    range: "8,000 nm Range",
    speed: "Mach 0.925 Max Speed",
    about: "The world's furthest-reaching business jet. Unmatched intercontinental performance combined with exceptionally smooth flight characteristics and absolute quiet sophistication.",
    image: "/Images/JetImage12.jpg" 
  },
  {
    name: "Gulfstream G650ER",
    category: "Heavy Jet Flagship",
    seats: "18 Passengers",
    range: "7,500 nm Range",
    speed: "Mach 0.925 Max Speed",
    about: "A legendary combination of speed and range. Exceptional payload capability, pristine cabin air management systems, and flawless long-haul intercontinental travel.",
    image: "/Images/JetImage13.jpg"
  },
  {
    name: "Challenger 350",
    category: "Super Midsize",
    seats: "10 Passengers",
    range: "3,200 nm Range",
    speed: "Mach 0.80 Max Speed",
    about: "Ultimate blend of transcontinental performance and stand-up cabin comfort. Highly reliable, productive executive travel engineered for seamless operations.",
    image: "/Images/JetImage14.jpg"
  },
  {
    name: "Praetor 600",
    category: "Super Midsize",
    seats: "12 Passengers",
    range: "4,018 nm Range",
    speed: "Mach 0.83 Max Speed",
    about: "Disruptive comfort and technology. The furthest-flying super-midsize jet featuring full fly-by-wire capability and exceptional runway performance.",
    image: "/Images/JetImage15.jpg"
  },
  {
    name: "Citation XLS+",
    category: "Light Jet",
    seats: "8 Passengers",
    range: "2,100 nm Range",
    speed: "Mach 0.75 Max Speed",
    about: "The gold standard in light business jets, offering unparalleled efficiency, agility, and premium cabin spaciousness for regional inter-city hops.",
    image: "/Images/JetImage16.jpg"
  },
  {
    name: "King Air 360",
    category: "Turboprop",
    seats: "9 Passengers",
    range: "1,806 nm Range",
    speed: "312 kts Max Speed",
    about: "Legendary turboprop versatility with state-of-the-art digital pressurization, unparalleled short-runway capability, and exceptional operating efficiency.",
    image: "/Images/JetImage.jpg"
  }
];

export const Jet: React.FC<JetProps> = ({ isDark }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" }
      );
    }

    if (imageRef.current) {
      const xOffset = direction === "right" ? 60 : -60;
      gsap.fromTo(
        imageRef.current,
        { x: xOffset, opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }
      );
    }
  }, [currentIndex, direction]);

  const handlePrev = () => {
    setDirection("left");
    setCurrentIndex((prev) => (prev === 0 ? jetFleet.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection("right");
    setCurrentIndex((prev) => (prev === jetFleet.length - 1 ? 0 : prev + 1));
  };

  const handleSelectJet = (targetIndex: number) => {
    setDirection(targetIndex > currentIndex ? "right" : "left");
    setCurrentIndex(targetIndex);
  };

  const activeJet = jetFleet[currentIndex];
  const allJetsList = [...jetFleet, ...jetFleet, ...jetFleet];

  return (
    <section
      id="rates"
      className={`w-full min-h-screen py-24 px-6 md:px-12 flex flex-col justify-center transition-colors duration-700 border-t border-zinc-200/20 dark:border-zinc-200overflow-hidden relative ${
        isDark ? "bg-[#0f0f0d]" : "bg-[neutral-50/30]"
      }`}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Text, Eyebrow, Specs */}
        <div ref={contentRef} className="lg:col-span-6 flex flex-col space-y-6">
          <span className="text-xs font-extrabold tracking-[0.25em] uppercase flex items-center text-[#412D15]">
            <Plane className="w-4 h-4 mr-2.5 rotate-[-45deg] transition-transform duration-500 group-hover:rotate-0" /> 
            {activeJet.category}
          </span>

          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight font-bold leading-[1.1] transition-colors duration-500 ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            {activeJet.name}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
            <div className={`flex items-center gap-2.5 px-4 py-3.5 rounded-2xl border text-xs font-semibold tracking-wider transition-all duration-300 hover:scale-[1.03] ${
              isDark 
                ? "bg-[#141412] text-zinc-300 border-zinc-800/40 hover:border-[#412D15] hover:shadow-amber-500/5" 
                : "bg-white text-stone-600 border-stone-200 shadow-sm hover:border-[#412D15] hover:shadow-indigo-500/10"
            }`}>
              <Users className="w-4 h-4 text-[#412D15] flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span>{activeJet.seats}</span>
            </div>
            <div className={`flex items-center gap-2.5 px-4 py-3.5 rounded-2xl border text-xs font-semibold tracking-wider transition-all duration-300 hover:scale-[1.03] ${
              isDark 
                ? "bg-[#141412] text-zinc-300 border-zinc-800/40 hover:border-[#412D15] hover:shadow-amber-500/5" 
                : "bg-white text-stone-600 border-stone-200 shadow-sm hover:border-[#412D15] hover:shadow-indigo-500/10"
            }`}>
              <Clock className="w-4 h-4 text-[#412D15] flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span>{activeJet.range}</span>
            </div>
            <div className={`flex items-center gap-2.5 px-4 py-3.5 rounded-2xl border text-xs font-semibold tracking-wider transition-all duration-300 hover:scale-[1.03] ${
              isDark 
                ? "bg-[#141412] text-zinc-300 border-zinc-800/40 hover:border-[#412D15] hover:shadow-amber-500/5" 
                : "bg-white text-stone-600 border-stone-200 shadow-sm hover:border-[#412D15] hover:shadow-indigo-500/10"
            }`}>
              <Gauge className="w-4 h-4 text-[#412D15] flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span>{activeJet.speed}</span>
            </div>
          </div>

          <p className={`text-base md:text-lg font-light leading-relaxed tracking-wide max-w-xl transition-colors duration-500 ${
            isDark ? "text-slate-300" : "text-stone-600"
          }`}>
            {activeJet.about}
          </p>
        </div>

        {/* Right Side: Premium Presentation Card */}
        <div className="lg:col-span-6 w-full relative flex items-center justify-center group">
          <div className={`w-full aspect-[4/3] rounded-[32px] transition-all duration-500 flex items-center justify-center overflow-hidden relative border group-hover:shadow-2xl ${
            isDark 
              ? "bg-[#141412]/60 border-zinc-800/80 shadow-2xl shadow-black/40 group-hover:border-zinc-700/60" 
              : "bg-white/40 border-white shadow-xl shadow-stone-200/50 group-hover:border-stone-300/80"
          }`}>

            <button 
              onClick={handlePrev}
              className={`absolute left-6 z-30 w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 shadow-lg cursor-pointer backdrop-blur-md opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 ${
                isDark 
                  ? "bg-[#0f0f0d]/90 border-zinc-800 text-white hover:bg-white/20 hover:border-white/30 active:scale-95" 
                  : "bg-white/95 border-stone-200 text-stone-800 hover:bg-stone-50 hover:border-stone-300 active:scale-95"
              }`}
              aria-label="Previous Aircraft"
            >
              <ChevronLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>

            <div className="w-full h-full relative overflow-hidden rounded-[28px]">
              <img
                ref={imageRef}
                key={activeJet.image}
                src={activeJet.image}
                alt={`${activeJet.name} premium profile view`}
                className="w-full h-full object-cover object-center select-none transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            <button 
              onClick={handleNext}
              className={`absolute right-6 z-30 w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 shadow-lg cursor-pointer backdrop-blur-md opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 ${
                isDark 
                  ? "bg-[#0f0f0d]/90 border-zinc-800 text-white hover:bg-white/20 hover:border-white/30 active:scale-95" 
                  : "bg-white/95 border-stone-200 text-stone-800 hover:bg-stone-50 hover:border-stone-300 active:scale-95"
              }`}
              aria-label="Next Aircraft"
            >
              <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-black/30 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 pointer-events-none transition-all duration-500 group-hover:bg-black/40 group-hover:border-white/20">
              {jetFleet.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === currentIndex 
                      ? "w-6 bg-[#412D15]" 
                      : "w-1.5 bg-white/40"
                  }`} 
                />
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Moving Small Fleet Ticker Cards (Premium Bottom Slider) */}
      <div className="w-full mt-16 pt-8 border-t border-zinc-200/20 dark:border-zinc-200 overflow-hidden relative mask-gradient">
        <div className="flex w-max items-center gap-6 animate-marquee py-3">
          {allJetsList.map((jetItem, idx) => {
            const isSelected = jetItem.name === activeJet.name;

            return (
              <div
                key={idx}
                className={`relative flex items-center gap-4 px-6 py-4 rounded-xl border flex-shrink-0 transition-all duration-500 cursor-pointer select-none overflow-hidden group/card backdrop-blur-sm ${
                  isSelected
                    ? "bg-[#2c1f13] border-[#412D15] text-[#E1DCC9] scale-105"
                    : isDark
                      ? "bg-transparent border-zinc-800/60 text-[#E1DCC9]/70 hover:border-[#412D15] hover:scale-[1.03] hover:text-[#E1DCC9]"
                      : "bg-transparent border-zinc-200/80 text-[#1F150C]/80 hover:border-[#412D15] hover:scale-[1.03] hover:text-[#1F150C]"
                }`}
                onClick={() => {
                  const foundIndex = jetFleet.findIndex(j => j.name === jetItem.name);
                  if (foundIndex !== -1) handleSelectJet(foundIndex);
                }}
              >
                {/* Active indicator line at the bottom of the card */}
                <div className={`absolute bottom-0 left-0 h-1 w-full transition-all duration-500 ${
                  isSelected 
                    ? "bg-[#412D15]" 
                    : "bg-transparent"
                }`} />

                <Plane className={`w-4 h-4 rotate-[-45deg] flex-shrink-0 stroke-[2.5] transition-all duration-500 ${
                  isSelected 
                    ? "rotate-0  scale-110" 
                    : "text-[#412D15] group-hover/card:rotate-0 group-hover/card:scale-110 group-hover/card:text-[#412D15]"
                }`} />
                
                <div className="flex flex-col whitespace-nowrap pr-2">
                  <span className={`text-xs font-extrabold tracking-widest uppercase transition-colors duration-300 ${
                    isSelected ? "text-[#E1DCC9]" : ""
                  }`}>
                    {jetItem.name}
                  </span>
                  <span className={`text-[10px] font-medium mt-0.5 transition-opacity duration-300 group-hover/card:opacity-100 ${
                    isSelected ? "text-[#E1DCC9]/70" : "opacity-70"
                  }`}>
                    {jetItem.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          animation: marquee 45s linear infinite;
        }
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
        .mask-gradient:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};