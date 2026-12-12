import React, { useState } from "react";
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
      className="min-h-screen w-full bg-[#FFF9E8] text-[#0F172A]"
      style={{ overflowX: "clip" }}
    >
      <HeroSection lang={lang} onToggleLang={setLang} />
      <MarqueeSection lang={lang} />
      <AboutSection lang={lang} />
      <ProjectsSection lang={lang} />
      <CertificatesSection lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}

export default App;
