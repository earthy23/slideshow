import React from "react";
import { motion } from "framer-motion";

const kenBurnsVariants = [
  {
    initial: { scale: 1.18, x: "4%", y: "3%", rotate: 0.3 },
    animate: { scale: 1.35, x: "-4%", y: "-2%", rotate: -0.3, transition: { duration: 14, ease: "linear" } },
  },
  {
    initial: { scale: 1.28, x: "-3%", y: "-3%", rotate: -0.2 },
    animate: { scale: 1.1, x: "3%", y: "4%", rotate: 0.2, transition: { duration: 14, ease: "linear" } },
  },
  {
    initial: { scale: 1.12, x: "1%", y: "-4%", rotate: 0.4 },
    animate: { scale: 1.3, x: "-3%", y: "3%", rotate: -0.2, transition: { duration: 14, ease: "linear" } },
  },
  {
    initial: { scale: 1.35, x: "-4%", y: "2%", rotate: -0.3 },
    animate: { scale: 1.18, x: "4%", y: "-3%", rotate: 0.3, transition: { duration: 14, ease: "linear" } },
  },
  {
    initial: { scale: 1.22, x: "3%", y: "4%", rotate: 0.2 },
    animate: { scale: 1.06, x: "-2%", y: "-4%", rotate: -0.4, transition: { duration: 14, ease: "linear" } },
  },
];

export default function SlideBackground({ slide, index, isActive }) {
  const kb = kenBurnsVariants[index % kenBurnsVariants.length];

  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 1.04 }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.video
        src="/video/background.mp4"
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        draggable={false}
        initial={kb.initial}
        animate={kb.animate}
      />

      {/* Base dark tint — lighter so effects show through */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Bottom fade for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

      {/* Left edge fade */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

      {/* Vignette — softer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* CRT scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.8) 2px, rgba(0,0,0,0.8) 4px)",
        }}
      />

      {/* Pixel glitch layer with multiple moving slices + noise lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-black/5 glitch-overlay" />
        {Array.from({ length: 8 }).map((_, sliceIndex) => (
          <div
            key={sliceIndex}
            className={`glitch-strip glitch-strip-${sliceIndex + 1}`}
            style={{
              top: `${sliceIndex * 12}%`,
              height: `${Math.max(4, 10 + (sliceIndex % 3) * 2)}%`,
              opacity: 0.25,
            }}
          />
        ))}
        <div className="absolute inset-0 glitch-static" />
      </div>
    </motion.div>
  );
}