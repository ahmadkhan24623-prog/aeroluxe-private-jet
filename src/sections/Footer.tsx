import React from "react";
import { Plane } from "lucide-react";

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className={`w-full px-6 md:px-12 lg:px-20 pt-28 pb-14 relative overflow-hidden border-t transition-colors duration-700 ${
        isDark 
          ? "bg-[#060606] border-white/10 text-white" 
          : "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-50/10 via-stone-50 to-neutral-50 border-stone-200 text-stone-900"
      }`}
    >
      {/* Blueprint Technical Accent Grid with subtle pulsing aura */}
      <div 
        className="absolute inset-x-0 top-0 pointer-events-none opacity-[0.06] dark:opacity-[0.15] transition-opacity duration-700" 
        style={{
          backgroundImage: `linear-gradient(to right, #d97706 1px, transparent 1px)`,
          backgroundSize: '55px 1px',
        }}
      />

      {/* Premium Background Glow Accent */}
      <div className={`absolute -right-[20%] top-[20%] w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none opacity-20 dark:opacity-30 transition-colors duration-700 ${
        isDark ? "bg-amber-600/20" : "bg-amber-400/30"
      }`} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24 items-start">
          
          {/* Column 1: Brand / Identity */}
          <div className="md:col-span-4 flex flex-col gap-6 group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 border border-amber-500/30 flex items-center justify-center text-black shadow-xl shadow-amber-500/10 transition-all duration-500 group-hover:scale-105 group-hover:shadow-amber-500/20 group-hover:rotate-6">
                <Plane className="w-6 h-6 -rotate-45 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <span className="font-serif text-2xl tracking-tight font-light bg-clip-text">
                AeroLuxe
              </span>
            </div>
            <p className={`text-xs font-light leading-relaxed tracking-wide max-w-xs transition-colors duration-500 ${
              isDark ? "text-slate-400 group-hover:text-slate-300" : "text-stone-600 group-hover:text-stone-700"
            }`}>
              Redefining private aviation with bespoke luxury, elite safety certifications, and uncompromising passenger privacy.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-[10px] font-extrabold tracking-[0.25em] uppercase opacity-60 mb-2">Explore</h4>
            <a href="#intro" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              Home
            </a>
            <a href="#features" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              Services
            </a>
            <a href="#about" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              About Us
            </a>
            <a href="#fleet" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              Our Fleet
            </a>
          </div>

          {/* Column 3: Support */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-[10px] font-extrabold tracking-[0.25em] uppercase opacity-60 mb-2">Support</h4>
            <a href="#faq" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              FAQ
            </a>
            <a href="#contact" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              Concierge Desk
            </a>
            <a href="#terms" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              Terms of Service
            </a>
            <a href="#privacy" className={`text-xs font-light tracking-wide w-fit relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-amber-500 after:transition-all after:duration-500 hover:after:w-full transition-colors duration-300 ${
              isDark ? "hover:text-amber-400 text-slate-300" : "hover:text-amber-700 text-stone-600"
            }`}>
              Privacy Policy
            </a>
          </div>

          {/* Column 4: Concierge / Contact */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-[10px] font-extrabold tracking-[0.25em] uppercase opacity-60 mb-2">Global Concierge</h4>
            <p className={`text-xs font-light tracking-wide transition-colors duration-500 ${isDark ? "text-slate-400" : "text-stone-600"}`}>
              Available 24/7 for mission-critical requests and custom itineraries.
            </p>
            <a href="mailto:concierge@aeroluxe.com" className={`text-sm font-light tracking-tight border-b border-transparent transition-all duration-500 w-fit hover:tracking-wider ${
              isDark ? "text-white hover:border-amber-400 hover:text-amber-400" : "text-stone-900 hover:border-amber-700 hover:text-amber-700"
            }`}>
              concierge@aeroluxe.com
            </a>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6 transition-colors duration-700 ${
          isDark ? "border-white/5" : "border-stone-200"
        }`}>
          <span className={`text-[11px] font-light tracking-wide transition-colors duration-500 ${isDark ? "text-slate-500" : "text-stone-400"}`}>
            © {currentYear} AeroLuxe Aviation. All rights reserved.
          </span>
          
          {/* Premium Social Links with Magnetic/Scale Effect */}
          <div className="flex items-center gap-3">
            {/* Instagram */}
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-500 hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/60 ${
              isDark ? "border-white/10 bg-white/5 text-slate-300 hover:text-amber-400" : "border-stone-200 bg-stone-50 text-stone-600 hover:text-amber-700"
            }`}>
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-500 hover:scale-110">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.305.292 3.088.59.826.318 1.437.724 2.054 1.341.617.617 1.023 1.228 1.341 2.054.298.783.528 1.722.59 3.088.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.292 2.305-.59 3.088-.318.826-.724 1.437-1.341 2.054-.617.617-1.228 1.023-2.054 1.341-.783.298-1.722.528-3.088.59-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.305-.292-3.088-.59-.826-.318-1.437-.724-2.054-1.341-.617-.617-1.023-1.228-1.341-2.054-.298-.783-.528-1.722-.59-3.088-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.292-2.305.59-3.088.318-.826.724-1.437 1.341-2.054.617-.617 1.228-1.023 2.054-1.341.783-.298 1.722-.528 3.088-.59 1.266-.058 1.646-.07 4.85-.07zm0 2.161c-3.138 0-3.51.011-4.764.068-1.149.052-1.773.235-2.188.395-.55.213-.943.467-1.357.881-.414.414-.668.807-.881 1.357-.16.415-.343 1.039-.395 2.188-.057 1.254-.068 1.626-.068 4.764s.011 3.51.068 4.764c.052 1.149.235 1.773.395 2.188.213.55.467.943.881 1.357.414.414.807.668 1.357.881.415.16 1.039.343 2.188.395 1.254.057 1.626.068 4.764.068s3.51-.011 4.764-.068c1.149-.052 1.773-.235 2.188-.395.55-.213.943-.467 1.357-.881.414-.414.668-.807.881-1.357.16-.415.343-1.039.395-2.188.057-1.254.068-1.626.068-4.764s-.011-3.51-.068-4.764c-.052-1.149-.235-1.773-.395-2.188-.213-.55-.467-.943-.881-1.357-.414-.414-.807-.668-1.357-.881-.415-.16-1.039-.343-2.188-.395-1.254-.057-1.626-.068-4.764-.068zm0 5.838a3.999 3.999 0 1 0 0 7.998 3.999 3.999 0 0 0 0-7.998zm0 2.161a1.838 1.838 0 1 1 0 3.676 1.838 1.838 0 0 1 0-3.676zm5.835-4.34a.932.932 0 1 1 0-1.864.932.932 0 0 1 0 1.864z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-500 hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/60 ${
              isDark ? "border-white/10 bg-white/5 text-slate-300 hover:text-amber-400" : "border-stone-200 bg-stone-50 text-stone-600 hover:text-amber-700"
            }`}>
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-500 hover:scale-110">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.766c1.397-2.567 7.003-2.744 7.003 2.476v5.758z"/>
              </svg>
            </a>
            {/* Twitter/X */}
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-500 hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/60 ${
              isDark ? "border-white/10 bg-white/5 text-slate-300 hover:text-amber-400" : "border-stone-200 bg-stone-50 text-stone-600 hover:text-amber-700"
            }`}>
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-500 hover:scale-110">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-500 hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/60 ${
              isDark ? "border-white/10 bg-white/5 text-slate-300 hover:text-amber-400" : "border-stone-200 bg-stone-50 text-stone-600 hover:text-amber-700"
            }`}>
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-500 hover:scale-110">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.665c0-.956.192-1.335 1.115-1.335h2.885v-4h-3.85c-3.155 0-5.15 1.829-5.15 5.189v2.811z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};