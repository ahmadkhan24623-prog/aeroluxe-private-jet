import React from "react";
import { Globe, Utensils, Car, Shield, PawPrint, Plane, Sparkles, Award } from "lucide-react";

interface FeaturesProps {
  isDark: boolean;
}

export const Features: React.FC<FeaturesProps> = ({ isDark }) => {
  return (
    <section 
      id="features" 
      className={`w-full py-24 px-6 md:px-12 lg:px-20 transition-colors duration-700 relative overflow-hidden ${
        isDark 
          ? "bg-[#090908] text-white" 
          : "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-50/30 via-stone-50 to-neutral-50 text-stone-900"
      }`}
    >
      {/* Dynamic, clear, animated 3D-style structural blueprint grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08] dark:opacity-[0.16] mix-blend-overlay" 
        style={{
          backgroundImage: `linear-gradient(to right, #d97706 1px, transparent 1px), linear-gradient(to bottom, #d97706 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          animation: 'blueprint-pulse 8s ease-in-out infinite alternate'
        }}
      />
      
      {/* Blueprint grid subtle neon/glow animation */}
      <style>{`
        @keyframes blueprint-pulse {
          0% { opacity: 0.06; transform: scale(1); }
          100% { opacity: 0.15; transform: scale(1.01); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16 border-b border-stone-200/60 dark:border-white/10 pb-8">
          <div className="max-w-2xl">
            <span className={`text-[10px] font-extrabold tracking-[0.25em] uppercase mb-5 inline-block px-4 py-1.5 rounded-full border backdrop-blur-sm ${
              isDark 
                ? "bg-white/[0.03] border-white/10 text-amber-400 shadow-inner" 
                : "bg-amber-500/5 border-amber-500/20 text-amber-700 shadow-inner"
            }`}>
              01 — Elite Standards
            </span>
            <h2 className="text-4xl md:text-6xl font-serif tracking-tight mb-4 font-medium leading-[1.1]">
              Elite Standards of Service
            </h2>
            <p className={`text-sm md:text-base font-light leading-relaxed tracking-wide max-w-xl ${
              isDark ? "text-slate-400" : "text-stone-600"
            }`}>
              Every detail of your journey is orchestrated by a dedicated concierge team, ensuring the transition from ground to air is as seamless as the flight itself.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border backdrop-blur-md ${
              isDark ? "bg-white/5 border-white/10 text-amber-400 shadow-lg shadow-black/30" : "bg-stone-100/80 border-stone-200 text-amber-600 shadow-lg shadow-stone-900/5"
            }`}>
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-[9px] font-extrabold tracking-[0.25em] uppercase text-stone-500 dark:text-slate-500">
              Bespoke Private Aviation
            </span>
          </div>
        </div>

        {/* MODULAR PREMIUM BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-fr">
          
          {/* Card 1: Global Reach (Compact Horizontal Panel with Gold Texture) */}
          <div className={`md:col-span-8 rounded-[32px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden border backdrop-blur-md transition-all duration-500 group min-h-[260px] ${
            isDark 
              ? "bg-[#141412]/80 border-amber-500/30 hover:border-amber-500/50 shadow-2xl shadow-black/50" 
              : "bg-white/90 border-amber-500/40 hover:border-amber-500/60 shadow-2xl shadow-stone-900/5"
          }`} style={isDark ? { backgroundImage: "radial-gradient(circle at top right, rgba(217, 119, 6, 0.08), transparent)" } : { backgroundImage: "radial-gradient(circle at top right, rgba(251, 191, 36, 0.25), transparent)" }}>
            <div className="relative z-10 flex flex-col justify-between h-full max-w-xl">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 text-amber-600 dark:text-amber-400 backdrop-blur-sm shadow-inner group-hover:scale-105 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl md:text-4xl font-serif tracking-tight mb-3 font-medium">
                  Global Reach
                </h3>
                <p className={`text-xs md:text-sm font-light leading-relaxed tracking-wide ${
                  isDark ? "text-slate-400" : "text-stone-600"
                }`}>
                  Anywhere, anytime access to over 5,000 airports worldwide. We transcend geopolitical boundaries to meet your schedule, no matter the destination.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Michelin-Star Catering */}
          <div className={`md:col-span-4 row-span-2 rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden border backdrop-blur-md transition-all duration-500 group min-h-[400px] md:min-h-0 ${
            isDark 
              ? "bg-[#141412]/80 border-white/15 hover:border-white/30 shadow-2xl shadow-black/50" 
              : "bg-white/90 border-stone-200 hover:border-stone-300 shadow-2xl shadow-stone-900/5"
          }`}>
            <img 
              src="/Images/Dinner image.jpg"
              alt="Elite In-Flight Dining"
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700 pointer-events-none" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141412] via-[#141412]/60 to-transparent pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 backdrop-blur-md shadow-inner">
                <Utensils className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-serif tracking-tight mb-3 text-white font-medium">
                  Michelin-Star Catering
                </h3>
                <p className="text-xs font-light leading-relaxed tracking-wide text-slate-300">
                  Bespoke in-flight dining menus curated by world-renowned chefs, paired with exclusive vintage estates.
                </p>
              </div>
            </div>
          </div>

          {/* New Horizontal Row for the 3 Premium Compact Feature Cards */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Card 3: Seamless Logistics */}
            <div className={`rounded-3xl p-6 border backdrop-blur-md transition-all duration-500 hover:-translate-y-1 group min-h-[180px] flex flex-col justify-between ${
              isDark 
                ? "bg-[#141412]/80 border-white/10 hover:border-white/25 shadow-xl shadow-black/30" 
                : "bg-white/90 border-stone-200/80 hover:border-stone-300 shadow-xl shadow-stone-900/5"
            }`}>
              <div className="w-11 h-11 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-medium tracking-wide mb-2">Seamless Logistics</h3>
                <p className={`text-[11px] font-light leading-relaxed ${
                  isDark ? "text-slate-500" : "text-stone-500"
                }`}>
                  Your private chauffeur awaits on the tarmac for effortless transitions.
                </p>
              </div>
            </div>

            {/* Card 4: Ultimate Security */}
            <div className={`rounded-3xl p-6 border backdrop-blur-md transition-all duration-500 hover:-translate-y-1 group min-h-[180px] flex flex-col justify-between ${
              isDark 
                ? "bg-[#161614]/80 border-amber-500/30 hover:border-amber-500/50 shadow-xl shadow-amber-950/20" 
                : "bg-stone-50/90 border-amber-500/30 hover:border-amber-500/50 shadow-xl shadow-amber-900/5"
            }`}>
              <div className="w-11 h-11 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-medium tracking-wide mb-2">Ultimate Security</h3>
                <p className={`text-[11px] font-light leading-relaxed ${
                  isDark ? "text-slate-500" : "text-stone-500"
                }`}>
                  Encrypted communications and private terminals ensure absolute privacy.
                </p>
              </div>
            </div>

            {/* Card 5: Pet-Friendly */}
            <div className={`rounded-3xl p-6 border backdrop-blur-md transition-all duration-500 hover:-translate-y-1 group min-h-[180px] flex flex-col justify-between ${
              isDark 
                ? "bg-[#141412]/80 border-white/10 hover:border-white/25 shadow-xl shadow-black/30" 
                : "bg-white/90 border-stone-200/80 hover:border-stone-300 shadow-xl shadow-stone-900/5"
            }`}>
              <div className="w-11 h-11 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                <PawPrint className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-medium tracking-wide mb-2">Pet-Friendly</h3>
                <p className={`text-[11px] font-light leading-relaxed ${
                  isDark ? "text-slate-500" : "text-stone-500"
                }`}>
                  Luxury travel for family members with custom cabin amenities.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Banner: Fleet Versatility */}
        <div className={`mt-8 rounded-[32px] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border backdrop-blur-md relative overflow-hidden ${
          isDark 
            ? "bg-[#141412]/80 border-white/15 shadow-2xl shadow-black/50" 
            : "bg-white/90 border-stone-200/80 shadow-2xl shadow-stone-900/5"
        }`}>
          <div>
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 text-amber-600 dark:text-amber-400 backdrop-blur-sm shadow-inner">
              <Plane className="w-6 h-6" />
            </div>
            <h3 className="text-2xl md:text-4xl font-serif tracking-tight mb-4 font-medium">
              Fleet Versatility
            </h3>
            <p className={`text-xs md:text-sm font-light leading-relaxed tracking-wide mb-8 max-w-xl ${
              isDark ? "text-slate-400" : "text-stone-600"
            }`}>
              From agile light jets for regional hops to long-range heavy cruisers for transcontinental journeys, our fleet is meticulously maintained to exceed the highest global safety standards.
            </p>
            <a 
              href="#fleet" 
              className="inline-flex items-center gap-3 text-[11px] font-extrabold tracking-[0.2em] uppercase text-amber-600 dark:text-amber-500 hover:gap-5 transition-all"
            >
              Explore the fleet <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border border-white/5 group">
            <img 
              src="/Images/JetHangerImage.jpg" 
              alt="Executive jet fleet in hangar" 
              className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            
            {/* Certification Badge */}
            <div className="absolute bottom-5 right-5 backdrop-blur-md px-4 py-3 rounded-2xl flex items-center gap-3 border border-white/20 bg-black/40 shadow-2xl">
              <div className="w-8 h-8 rounded-xl bg-amber-900/80 border border-amber-700 flex items-center justify-center text-white flex-shrink-0 shadow-inner">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[9px] font-extrabold tracking-[0.15em] uppercase text-white">ARGUS Platinum</div>
                <div className="text-[8px] font-light text-stone-300">Certified Safety Standard</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};