// src/components/DayNightShowcase.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useThemeMode } from "@/context/ThemeContext";

const dayImages = [
  { src: "/images/day1.png", label: "Day Scenario 1" },
  { src: "/images/day2.png", label: "Day Scenario 2" },
  { src: "/images/day3.png", label: "Day Scenario 3" },
];

const nightImages = [
  { src: "/images/dark1.png", label: "Night Scenario 1" },
  { src: "/images/dark2.png", label: "Night Scenario 2" },
  { src: "/images/dark3.png", label: "Night Scenario 3" },
];

const modeCopy = {
  day: {
    title: "Day-time import pulse",
    description:
      "Visualize daylight berthing, calmer seas, and typical HPCL unloading pattern during daylight shifts across ports.",
    badge: "Sunlit ops",
  },
  night: {
    title: "Night-time vigilance",
    description:
      "Track night berthings, cyclone deviations, and control tower alerts that keep crude flowing even after sundown.",
    badge: "Night ops",
  },
} as const;

export function DayNightShowcase() {
  const { theme: colorTheme, setTheme: setColorTheme } = useThemeMode();
  const theme = colorTheme === "dark" ? "night" : "day";
  const setTheme = (mode: "day" | "night") => setColorTheme(mode === "night" ? "dark" : "light");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const activeImages = theme === "day" ? dayImages : nightImages;

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % activeImages.length);
  }, [activeImages.length]);

  const goToPrev = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + activeImages.length) % activeImages.length);
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  useEffect(() => {
    if (activeImages.length <= 1 || isHovered) return;

    const timer = setInterval(goToNext, 3000);
    return () => clearInterval(timer);
  }, [currentImageIndex, activeImages.length, isHovered, goToNext]);

  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-8"
      style={{
        backgroundImage:
          theme === "day"
            ? "linear-gradient(120deg, rgba(15,23,42,0.92), rgba(14,116,144,0.7))"
            : "linear-gradient(120deg, rgba(2,6,23,0.95), rgba(76,29,149,0.65))",
      }}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Day ↔ Night intelligence</p>
          <h2 className="mt-2 text-3xl font-bold text-white">{modeCopy[theme].title}</h2>
          <p className="mt-3 max-w-2xl text-slate-200">{modeCopy[theme].description}</p>
        </div>
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-black/30 p-1">
          {(["day", "night"] as const).map((item) => (
            <button
              key={item}
              onClick={() => {
                setTheme(item);
                setCurrentImageIndex(0); // Reset to first image when changing theme
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                theme === item ? "bg-cyan-400/80 text-black" : "text-slate-200"
              }`}
              type="button"
            >
              {item === "day" ? "Day" : "Night"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
          {modeCopy[theme].badge}
        </span>
        <div 
          className="relative mt-4 aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black/70"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Current Image */}
          <div className="relative h-full w-full">
            {activeImages.map((image, index) => (
              <div
                key={image.src}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.label}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-3">
                  <p className="text-sm font-semibold text-white">{image.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {activeImages.length > 1 && (
            <>
              <button
                onClick={goToPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70"
                aria-label="Previous image"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70"
                aria-label="Next image"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Dots Navigation */}
          {activeImages.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {activeImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === currentImageIndex ? "w-6 bg-cyan-400" : "bg-white/30"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default DayNightShowcase;