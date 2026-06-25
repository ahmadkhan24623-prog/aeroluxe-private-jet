// src/routes/AppRouter.tsx
import React, { useState } from "react";
import { Hero } from "../sections/Hero";
import { InfoBlock } from "../sections/InfoBlock";
import { Jet } from "../sections/Jet";
import { Features } from "../sections/Features";
import { FAQ } from "../sections/FAQ";
import { Footer } from "../sections/Footer";

export const AppRouter: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  
  const toggleTheme = () => setIsDark(!isDark);

  return (
    <>
      {/* Assign matching IDs for your navigation anchors to target */}
      <div id="intro">
        <Hero isDark={isDark} onToggleTheme={toggleTheme} />
      </div>
      <div id="about">
        <InfoBlock isDark={isDark} onToggleTheme={toggleTheme} />
      </div>
      <div id="rates">
        <Jet isDark={isDark} />
      </div>
      <div id="features">
        <Features isDark={isDark} />
      </div>
      <div id="faq">
        <FAQ isDark={isDark} />
      </div>
      <div>
        <Footer isDark={isDark} />
      </div>
    </>
  );
};