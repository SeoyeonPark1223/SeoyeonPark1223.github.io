"use client";

import { useEffect, useRef } from "react";

import type { Video } from "@/content";

/**
 * A silent demo recording. Plays muted and looped while at least half of it is on
 * screen and pauses when scrolled away. With reduced motion requested it never
 * starts on its own; the controls are always there.
 */
export function DemoVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.play().catch(() => {});
        } else {
          element.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      aria-label={video.label}
      poster={video.poster}
      width={video.width}
      height={video.height}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      className="block h-auto w-full"
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
