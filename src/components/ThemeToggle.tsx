import React from "react";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, onToggle }) => {
  return (
    <button 
      onClick={onToggle}
      className={`p-2.5 rounded-xl border transition-all ${
        isDark 
          ? "bg-white/5 border-white/10 text-amber-400 hover:bg-white/10" 
          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
      }`}
      aria-label="Toggle Theme"
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};