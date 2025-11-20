"use client";

import * as React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface ImageItem {
  id: number;
  name: string;
  path: string;
}

export function ImageGridScroll() {
  const [images, setImages] = React.useState<ImageItem[]>([]);

  React.useEffect(() => {
    fetch("/images.json")
      .then((res) => res.json())
      .then((data) => setImages(data?.images || []))
      .catch(() => setImages([]));
  }, []);

  // Smooth infinite marquee
  const marquee = [...images, ...images];

  return (
    <div className="w-full overflow-hidden py-10">
      <div className="space-y-8">

        {/* Row 1 */}
        <div className="flex gap-6 animate-row-scroll">
          {marquee.map((img) => (
            <Card
              key={img.id + "-r1-" + Math.random()}
              className="
                min-w-[300px] 
                h-56 
                p-0
                rounded-2xl 
                overflow-hidden 
                shadow-lg 
                hover:shadow-2xl 
               
                transition-all 
                duration-300
              "
            >
              <CardContent className="p-0 h-full">
                <div className="relative w-full h-full group">
                  <Image
                    src={img.path}
                    alt={img.name}
                    fill
                    className="
                      object-cover 
                      group-hover:scale-110 
                      transition-transform 
                      duration-900
                    "
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Row 2 (reverse) */}
        <div className="flex gap-6 animate-row-scroll-reverse">
          {marquee.map((img) => (
            <Card
              key={img.id + "-r2-" + Math.random()}
              className="
                min-w-[300px] 
                h-56 
                rounded-2xl 
                p-0
                overflow-hidden 
                shadow-lg 
                hover:shadow-2xl 
               
                transition-all 
                duration-300
              "
            >
              <CardContent className="p-0 h-full">
                <div className="relative w-full h-full group">
                  <Image
                    src={img.path}
                    alt={img.name}
                    fill
                    className="
                      object-cover 
                      group-hover:scale-110 
                      transition-transform 
                      duration-900
                    "
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>

      {/* Marquee Animations */}
      <style jsx>{`
        .animate-row-scroll {
          animation: scroll-left 35s linear infinite;
        }
        .animate-row-scroll-reverse {
          animation: scroll-right 35s linear infinite;
        }

        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
