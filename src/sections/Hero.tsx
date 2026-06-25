import React, { useEffect, useRef, useState } from "react";
import { Plane, ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import gsap from "gsap";

interface HeroProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Hero: React.FC<HeroProps> = ({ isDark, onToggleTheme }) => {
  // GSAP Refs for executive entry animations
  const navRef = useRef<HTMLElement>(null);
  const introContentRef = useRef<HTMLDivElement>(null);
  const jetBgRef = useRef<HTMLImageElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  
  // Mobile menu refs for GSAP full-screen animation
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Navbar slide down
      gsap.fromTo(navRef.current, 
        { y: -50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
      );

      // 2. Centered hero elements graceful fade up with stagger
      if (introContentRef.current) {
        const elements = introContentRef.current.children;
        gsap.fromTo(elements, 
          { y: 40, opacity: 0 }, 
          { 
            y: 0, 
            opacity: 1, 
            duration: 1.0, 
            stagger: 0.15, 
            ease: "power2.out",
            delay: 0.2 
          }
        );
      }

      // 3. Status Chips fade in
      gsap.fromTo(statusRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power2.out", delay: 0.6 }
      );

      // 4. Ultra-smooth, continuous executive breathing zoom effect
      gsap.to(jetBgRef.current, {
        scale: 1.05,
        duration: 8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        force3D: true, 
      });
    });

    return () => ctx.revert();
  }, []);

  // GSAP timeline for gorgeous full-page mobile menu animations
  useEffect(() => {
    if (!mobileMenuRef.current || !mobileLinksRef.current) return;

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      gsap.set(mobileMenuRef.current, { display: "flex" });
      
      gsap.fromTo(mobileMenuRef.current, 
        { opacity: 0, y: -20 }, 
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );

      gsap.fromTo(mobileLinksRef.current.children, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
    } else {
      document.body.style.overflow = "auto";
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          if (mobileMenuRef.current) mobileMenuRef.current.style.display = "none";
        }
      });
    }
  }, [isMobileMenuOpen]);

  return (
    <div className={`min-h-screen transition-colors duration-500 overflow-x-hidden ${isDark ? "bg-[#0f0f0d]" : "bg-slate-50"}`}>
      {/* Navigation Bar */}
      <nav 
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-500 ${
          isDark 
            ? "bg-[#0f0f0d]/80 backdrop-blur-md border-white/5" 
            : "bg-white/80 backdrop-blur-md border-slate-100/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              isDark ? "bg-white text-[#0f0f0d]" : "bg-slate-900 text-white"
            }`}>
              <Plane className="w-5 h-5 rotate-[-45deg]" />
            </div>
            <span className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              JetsFly
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-400">
            <a href="#intro" className="relative py-2 text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white">Intro</a>
            <a href="#about" className="relative py-2 text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white">About</a>
            <a href="#rates" className="relative py-2 text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white">Rates</a>
            <a href="#features" className="relative py-2 text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white">Features</a>
            <a href="#faq" className="relative py-2 text-slate-600 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button className={`hidden md:block px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm border ${
              isDark 
                ? "bg-white text-[#0f0f0d] border-white/10 hover:bg-slate-200" 
                : "bg-slate-900 hover:bg-slate-800 text-white border-transparent shadow-slate-900/10"
            }`}>
              Let's Fly
            </button>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center border transition-colors relative z-50 ${
                isDark 
                  ? "bg-[#141412] border-white/10 text-white" 
                  : "bg-white border-slate-200 text-slate-900"
              }`}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Full-Screen Mobile Overlay Menu */}
        <div 
          ref={mobileMenuRef}
          style={{ display: "none" }}
          className={`fixed inset-0 z-40 pt-32 flex flex-col items-center justify-between pb-12 transition-colors duration-300 ${
            isDark ? "bg-[#0f0f0d]" : "bg-white"
          }`}
        >
          <div ref={mobileLinksRef} className="flex flex-col items-center gap-8 text-xl font-bold tracking-tight w-full max-w-sm px-6">
            <a href="#intro" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-200" : "text-slate-800"}`}>Intro</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`}>About</a>
            <a href="#rates" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`}></a>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`}>Features</a>
            <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`}>FAQ</a>
            
            <button onClick={() => setIsMobileMenuOpen(false)} className={`w-full py-4 rounded-2xl text-base font-semibold transition-all shadow-md border mt-4 ${
              isDark 
                ? "bg-white text-[#0f0f0d] border-white/10" 
                : "bg-slate-900 text-white border-transparent"
            }`}>
              Let's Fly
            </button>
          </div>

          <div className={`text-xs font-medium tracking-wider uppercase opacity-40 flex items-center gap-2 ${isDark ? "text-white" : "text-slate-900"}`}>
            <Plane className="w-4 h-4 rotate-[-45deg]" /> JetsFly Premium
          </div>
        </div>
      </nav>

      {/* Section 1: Hero Intro (Exterior Jet) */}
      <section id="intro" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            ref={jetBgRef}
            src="/Images/JetImage4.jpg" 
            alt="Luxury Personal Jet Background" 
            className="w-full h-full object-cover object-center scale-100 will-change-transform"
          />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none ${
            isDark ? "bg-[#0f0f0d]/95" : "bg-slate-50/95"
          }`} />
        </div>

        <div 
          ref={introContentRef} 
          className="relative z-10 w-full max-w-4xl mx-auto px-6 py-16 flex flex-col items-center text-center"
        >
          <span className={`text-xs uppercase tracking-[0.25em] font-extrabold mb-4 opacity-0 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Personal Jets
          </span>
          
          <h1 
            className={`text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-4 leading-none opacity-0 bg-clip-text text-transparent bg-gradient-to-br ${
              isDark 
                ? "from-white via-white to-slate-400" 
                : "from-slate-900 via-slate-800 to-slate-600"
            }`}
          >
            <span className="block mb-2 md:mb-4">Luxury.</span> 
            <br className="block sm:hidden" />
            Affordable.
          </h1>

          <p 
            className={`text-base md:text-lg font-medium mb-8 opacity-0 max-w-xl tracking-wide ${isDark ? "text-slate-300" : "text-slate-600"}`}
          >
            We believe loyalty should be rewarded.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12 opacity-0">
            <button className={`px-8 py-4 rounded-2xl text-base font-semibold transition-all border shadow-sm ${
              isDark 
                ? "bg-[#141412] border-white/10 text-white hover:bg-white/5" 
                : "bg-white border-slate-200 text-slate-900 hover:bg-slate-50"
            }`}>
              Learn more
            </button>
            <button className={`px-8 py-4 rounded-2xl text-base font-semibold flex items-center gap-2 transition-all shadow-lg shadow-sky-500/10 border border-transparent ${
              isDark 
                ? "bg-slate-800 hover:bg-slate-700 text-white" 
                : "bg-slate-900 hover:bg-slate-800 text-white"
            }`}>
              Let's Fly <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div 
            ref={statusRef}
            className={`opacity-0 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3 border transition-all mb-8 hover:scale-[1.02] cursor-pointer ${
              isDark 
                ? "bg-[#0f0f0d]/90 border-white/10 text-white shadow-black/40" 
                : "bg-white/90 border-slate-200/80 text-[#0f172a] shadow-slate-900/5"
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-[#0284c7] ring-4 ring-[#0284c7]/20 animate-pulse" />
            <span className="text-xs md:text-sm font-bold tracking-tight">Max Thrust Enabled</span>
          </div>

          <div className={`flex flex-col gap-2.5 max-w-2xl opacity-0 text-base md:text-lg font-medium tracking-tight ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}>
            <p className="font-bold text-lg md:text-xl text-slate-900 dark:text-white tracking-tight">One simple fly rate.</p>
            <p className="font-medium">A rebate improving continuously.</p>
            <p className="font-medium">Apply in minutes.</p>
            <p className="italic font-light mt-2 text-xs tracking-wider uppercase opacity-60 text-slate-400 dark:text-slate-600">
              Built for those who value time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};