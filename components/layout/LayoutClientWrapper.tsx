"use client";

import Header from "./Header";
import Footer from "./Footer";
import { useState, useEffect } from "react";

export default function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Track if scrolled
      setIsScrolled(window.scrollY > 10);

      // Find the active section based on scroll position
      const sections = [
        "about-section",
        "timeline-section",
        "prizes-section",
        "sponsors-section",
        "problems-section",
        "mentors-section",
        "media-section",
        "faqs-section"
      ];

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            const cleanId = sectionId.replace("-section", "");
            setActiveSection(cleanId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Header height
      const top = element.offsetTop - offset;
      window.scrollTo({
        top,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <Header
        isLoading={false}
        activeSection={activeSection}
        isScrolled={isScrolled}
        onScrollToSection={handleScrollToSection}
      />
      {children}
      <Footer
        onPartner={() => {}}
        onScrollToSection={handleScrollToSection}
      />
    </>
  );
}
