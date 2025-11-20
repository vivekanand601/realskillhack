"use client";

import React from "react";
import SplashCursor from "@/components/SplashCursor";

interface HeroSectionProps {
  hero: any;
  onRegister: () => void;
  onPartner: () => void;
}

export default function HeroSection({ hero, onRegister, onPartner }: HeroSectionProps) {
  return (
    <section className="relative  flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 lg:py-10 overflow-hidden">
      
      {/* ---- Background: Splash Cursor ---- */}
      <div className="absolute inset-0 z-0">
        <SplashCursor
          // Remove BLOOM prop since it's not supported
          TRANSPARENT={true}
          SHADING={true}
          DYE_RESOLUTION={1024}
          SPLAT_RADIUS={0.5}
        />
      </div>

      {/* ---- Foreground: Content ---- */}
      <div className="max-w-4xl mx-auto relative z-10 text-center">

        {hero?.tagline && (
          <div className="inline-block mb-6 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
            {hero.tagline}
          </div>
        )}

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-8 leading-tight">
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            {hero?.title ?? "Hackathon 2025"}
          </span>
        </h1>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-gray-600 font-light mb-8 leading-relaxed">
          {hero?.subtitle ?? "Build. Innovate. Win."}
        </h2>

        {hero?.description && (
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
            {hero.description}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
          
          <button
            onClick={onRegister}
            className="px-8 sm:px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg font-semibold w-full sm:w-auto"
          >
            🚀 Register Now!
          </button>

          <button
            onClick={() =>
              document
                .getElementById("about-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 sm:px-12 py-4 border-2 border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300 transform hover:scale-105 font-semibold w-full sm:w-auto"
          >
            📚 Learn More
          </button>

          <button
            onClick={onPartner}
            className="px-6 sm:px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg font-semibold w-full sm:w-auto"
          >
            🤝 Become a Partner
          </button>
        </div>
      </div>
    </section>
  );
}