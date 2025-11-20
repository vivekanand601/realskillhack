// components/sections/GallerySection.tsx
"use client";

// import { ImageCarousel } from "../image-gallery";
// import { ImageGrid } from "../image-gallery";
import { ImageGridScroll } from "../image-gallery";

export default function GallerySection() {
  return (
    <section id="media-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          RealSkill Hackathon <span className="text-indigo-600">Gallery</span>
        </h2>

        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Captured memories of Hackathon 2025
        </p>

        <div className="">
        <ImageGridScroll />


        </div>

      </div>
    </section>
  );
}
