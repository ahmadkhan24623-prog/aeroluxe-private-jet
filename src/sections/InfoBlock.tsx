import React, { useEffect, useRef, useState } from "react";
import { Plane, ArrowRight, Menu, X, CheckCircle2 } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin for on-scroll reveal animations
gsap.registerPlugin(ScrollTrigger);

interface InfoBlockProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const InfoBlock: React.FC<InfoBlockProps> = ({ isDark, onToggleTheme }) => {
  // GSAP Refs for executive entry animations
  const navRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  
  // Mobile menu refs for GSAP full-screen animation
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Navbar slide down on load
      gsap.fromTo(navRef.current, 
        { y: -50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
      );

      // 2. Split-screen left-hand text entry: triggers when scrolling to the info block
      if (contentRef.current) {
        const elements = contentRef.current.children;
        gsap.fromTo(elements, 
          { y: 40, opacity: 0 }, 
          { 
            y: 0, 
            opacity: 1, 
            duration: 1.0, 
            stagger: 0.15, 
            ease: "power2.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 75%", // Triggers animation when 75% of the section is visible
            }
          }
        );
      }

      // 3. Status Chip fade in linked to scroll trigger
      gsap.fromTo(statusRef.current,
        { y: 20, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.0, 
          ease: "power2.out", 
          scrollTrigger: {
            trigger: statusRef.current,
            start: "top 80%",
          }
        }
      );

      // 4. Elegant, slow continuous Ken-Burns style scale effect on the video frame container
      gsap.fromTo(videoWrapperRef.current, 
        { scale: 1.0 },
        {
          scale: 1.03,
          duration: 14,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          force3D: true, 
        }
      );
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
        { opacity: 0, scale: 0.95 }, 
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
      );

      gsap.fromTo(mobileLinksRef.current.children, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
    } else {
      document.body.style.overflow = "auto";
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          if (mobileMenuRef.current) mobileMenuRef.current.style.display = "none";
        }
      });
    }
  }, [isMobileMenuOpen]);

  return (
    <div className={`min-h-screen transition-colors duration-500 overflow-x-hidden ${
      isDark 
        ? "bg-[#0f0f0d]" 
        : "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-50/40 via-stone-50 to-neutral-50"
    }`}>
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
          <div className="flex items-center gap-2.5 cursor-pointer">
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
            <a 
              href="#intro" 
              className={`relative py-2 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                isDark 
                  ? "text-slate-400 hover:text-white after:bg-white" 
                  : "text-stone-600 hover:text-stone-900 after:bg-stone-900"
              }`}
            >
              Intro
            </a>
            <a 
              href="#about" 
              className={`relative py-2 transition-colors ${
                isDark ? "text-slate-500" : "text-stone-800"
              }`}
            >
              About
            </a>
            <a 
              href="#rates" 
              className={`relative py-2 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                isDark 
                  ? "text-slate-400 hover:text-white after:bg-white" 
                  : "text-stone-600 hover:text-stone-900 after:bg-stone-900"
              }`}
            >
              Flight
            </a>
            {/* FIXED: Href pointing directly to the Features Section */}
            <a 
              href="#features" 
              className={`relative py-2 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                isDark 
                  ? "text-slate-400 hover:text-white after:bg-white" 
                  : "text-stone-600 hover:text-stone-900 after:bg-stone-900"
              }`}
            >
              Features
            </a>
            <a 
              href="#faq" 
              className={`relative py-2 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                isDark 
                  ? "text-slate-400 hover:text-white after:bg-white" 
                  : "text-stone-600 hover:text-stone-900 after:bg-stone-900"
              }`}
            >
              FAQ
            </a>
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
          <div className="w-full flex justify-end px-6 absolute top-4 right-2" />

          <div ref={mobileLinksRef} className="flex flex-col items-center gap-6 text-xl font-bold tracking-tight w-full max-w-sm px-6">
            <a href="#intro" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-200" : "text-slate-800"}`}>Intro</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`}>About</a>
            <a href="#rates" onClick={() => setIsMobileMenuOpen(false)} className={`py-2 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`}>Flight</a>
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

      {/* Redesigned Editorial About Section (Matches Reference Image) */}
      <section id="about" className="relative min-h-screen w-full pt-32 pb-16 flex items-center border-t border-slate-200/20 dark:border-white/5">
        <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Premium Editorial Details */}
          <div 
            ref={contentRef} 
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <span className={`text-xs uppercase tracking-[0.25em] font-extrabold mb-5 opacity-0 ${
              isDark ? "text-slate-400" : "text-stone-500"
            }`}>
              THE JETSFLY DISTINCTION | BESPOKE PRIVATE AVIATION
            </span>
            
            <h2 
              className={`text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight mb-6 leading-[1.1] opacity-0 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Executive Travel, <br className="hidden sm:block" /> Perfectly Redefined.
            </h2>

            <p 
              className={`text-base md:text-lg font-light mb-8 opacity-0 max-w-xl leading-relaxed tracking-wide ${
                isDark ? "text-slate-300" : "text-stone-600"
              }`}
            >
              Experience an unparalleled level of luxury, personalized service, and privacy in the skies, customized exactly to your standards.
            </p>

            {/* Premium Action Buttons - Made larger & more luxurious */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 mb-10 opacity-0">
              <button className={`px-9 py-4.5 rounded-2xl text-base font-medium transition-all border shadow-sm tracking-wide ${
                isDark 
                  ? "bg-[#141412] border-white/10 text-white hover:bg-white/5" 
                  : "bg-stone-50 border-stone-200 text-stone-800 hover:bg-stone-100"
              }`}>
                Discover More
              </button>
              <button className={`px-9 py-4.5 rounded-2xl text-base font-semibold flex items-center gap-3 transition-all shadow-lg border border-transparent tracking-wide ${
                isDark 
                  ? "bg-slate-800 hover:bg-slate-700 text-white" 
                  : "bg-[#0f172a] hover:bg-slate-900 text-white shadow-slate-900/15"
              }`}>
                Book a Flight <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Dashboard Status Indicator */}
            <div 
              ref={statusRef}
              className={`opacity-0 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 border transition-all mb-10 cursor-pointer w-fit ${
                isDark 
                  ? "bg-[#0f0f0d]/90 border-white/10 text-white shadow-black/40" 
                  : "bg-white/90 border-stone-200/80 text-stone-900 shadow-stone-900/5"
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-indigo-500/20 animate-pulse" />
              <span className="text-xs md:text-sm font-bold tracking-[0.1em] uppercase">Fleet Status: Optimized | [Pulse]</span>
            </div>

            {/* Redesigned Features List (Pill Containers with Gold Checkmarks) */}
            <div className={`flex flex-col gap-4 w-full max-w-xl opacity-100 mb-6 font-medium tracking-tight ${isDark ? "text-slate-200" : "text-stone-800"}`}>
              <div className={`flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all ${
                isDark ? "bg-white/5 border-white/10" : "bg-white border-stone-200/80 shadow-sm shadow-stone-900/5"
              }`}>
                <div className={`w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 ring-4 ring-amber-500/5 ${isDark ? "text-amber-400" : "text-amber-600"}`}>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className={`text-[11px] font-extrabold tracking-[0.12em] ${isDark ? "text-white" : "text-stone-900"}`}>EXECUTIVE FLEET OF LARGE-CABIN GLOBAL JETS</span>
              </div>
              
              <div className={`flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all ${
                isDark ? "bg-white/5 border-white/10" : "bg-white border-stone-200/80 shadow-sm shadow-stone-900/5"
              }`}>
                <div className={`w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 ring-4 ring-amber-500/5 ${isDark ? "text-amber-400" : "text-amber-600"}`}>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className={`text-[11px] font-extrabold tracking-[0.12em] ${isDark ? "text-white" : "text-stone-900"}`}>COMPREHENSIVE LOYALTY & REBATE PROGRAMS</span>
              </div>

              <div className={`flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all ${
                isDark ? "bg-white/5 border-white/10" : "bg-white border-stone-200/80 shadow-sm shadow-stone-900/5"
              }`}>
                <div className={`w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 ring-4 ring-amber-500/5 ${isDark ? "text-amber-400" : "text-amber-600"}`}>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className={`text-[11px] font-extrabold tracking-[0.12em] ${isDark ? "text-white" : "text-stone-900"}`}>STREAMLINED & CONCIERGE-LEVEL ONBOARDING</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Cinematic Video Container */}
          <div className="relative w-full flex justify-center lg:justify-end">
            {/* Outer Frame with a subtle metallic/stone gradient border & deep shadow */}
            <div 
              ref={videoWrapperRef}
              className="relative w-full max-w-[440px] aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl p-4 bg-gradient-to-br from-stone-200 via-stone-300 to-stone-400 dark:from-stone-800 dark:via-stone-900 dark:to-black border border-white/10"
            >
              {/* Inner container keeping video cropped cleanly */}
              <div className="w-full h-full rounded-[32px] overflow-hidden relative isolate">
                <video 
                  src="/Videos/FlightVideo2.mp4" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover object-center scale-[1.01]"
                />
                
                {/* Premium Glassmorphic Vignette / Gradient Overlay for Editorial Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />

                {/* Live Video Indicator (Ultra-Premium Detailing) */}
                <div className="absolute top-6 left-6 backdrop-blur-md px-4 py-2.5 rounded-full flex items-center gap-2.5 text-[10px] font-extrabold tracking-[0.15em] text-white bg-black/40 border border-white/20 shadow-xl uppercase">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.9)]" /> Live Streaming
                </div>

                {/* Soft Inner Glow Border for Glass Effect */}
                <div className="absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/10 pointer-events-none" />
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};