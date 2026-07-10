import React, { useEffect, useState } from "react";
import "./App.css";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import ExtrasSection from "./components/ExtrasSection";
import ContactSection from "./components/ContactSection";
import ScrubberNav from "./components/ScrubberNav";
import { SECTIONS } from "./components/PortfolioData";

export default function App() {
  const [active, setActive] = useState("hero");
  const [skillTab, setSkillTab] = useState("dev");
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="reel-root" data-theme={theme}>
      <ScrubberNav active={active} onNavigate={scrollTo} theme={theme} onToggleTheme={toggleTheme} />
      <HeroSection />
      <AboutSection />
      <SkillsSection skillTab={skillTab} onTabChange={setSkillTab} />
      <ProjectsSection />
      <EducationSection />
      <ExtrasSection />
      <ContactSection />
    </div>
  );
}
