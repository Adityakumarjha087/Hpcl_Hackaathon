"use client";

import { useEffect, useRef } from "react";

type VideoBackgroundProps = {
  src: string;
  poster: string;
  /** Extra classes for the overlay that keeps text readable */
  overlayClassName?: string;
};

/**
 * Muted, looping background video.
 * - Plays only while on screen (saves battery and bandwidth).
 * - Stays on the poster frame when the visitor prefers reduced motion.
 */
export function VideoBackground({ src, poster, overlayClassName = "" }: VideoBackgroundProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay blocked: the poster frame stays visible
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
