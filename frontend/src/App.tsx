import React, { useState } from "react";
import { NightSkyBackground } from "./components/NightSkyBackground";
import { HeroSection } from "./sections/HeroSection";
import { MarqueeSection } from "./sections/MarqueeSection";
import { AboutSection } from "./sections/AboutSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { CertificatesSection } from "./sections/CertificatesSection";
import { ContactSection } from "./sections/ContactSection";
import { Lang } from "./data/translations";

export function App(): React.ReactElement {
  const [lang, setLang] = useState<Lang>("en");

  return (
    <main
      className="relative min-h-screen w-full bg-gradient-to-b from-[#060913] via-[#090C15] to-[#0B0D13] text-[#F4F4F5]"
      style={{ overflowX: "clip" }}
    >
      <NightSkyBackground />
      <div className="relative z-10">
        <HeroSection lang={lang} onToggleLang={setLang} />
        <MarqueeSection lang={lang} />
        <AboutSection lang={lang} />
        <ProjectsSection lang={lang} />
        <CertificatesSection lang={lang} />
        <ContactSection lang={lang} />
      </div>
    </main>
  );
}

export default App;
