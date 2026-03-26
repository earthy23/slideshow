import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import SlideBackground from "./SlideBackground";
import SlideContent from "./SlideContent";
import SlideControls from "./SlideControls";
import ParticleField from "./ParticleField";

const DEFAULT_SLIDES = [
  {
    tag: "Introduction",
    title: "What Is the Dark Web?",
    description: "A hidden layer of the internet not indexed by search engines, accessible only through specialized software like Tor — existing beneath the surface web most people use every day.",
    pictures: [
      "/images/darkweb-intro-1.jpg",
      "/images/darkweb-intro-2.jpg"
    ],
  },
  {
    tag: "Who Uses It",
    title: "Organizations on the Dark Web",
    description: "From drug cartels coordinating shipments to terrorist groups planning attacks, the dark web serves various organizations seeking anonymity. Journalists, activists, and whistleblowers also use it for protection in oppressive regimes.",
    pictures: [
      "/images/organizations-cartels.jpg",
      "/images/organizations-journalists.jpg"
    ],
  },
  {
    tag: "Cartel Recruitment trap",
    title: "Cartel Recruitment trap",
    description: "Illegal marketplaces trade drugs, weapons, and stolen data. Cartels coordinate logistics, terrorists recruit members and share propaganda, while cybercriminals sell hacking tools and exploit kits.",
    pictures: [
      "/images/criminal-marketplace.jpg",
      "/images/criminal-activities.jpg"
    ],
  },
  {
    tag: "Government actions",
    title: "Goverment actions",
    description: "Law enforcement agencies like the FBI and Europol conduct undercover operations and use advanced tracing techniques. They've shut down major platforms like Silk Road and AlphaBay, but new ones constantly emerge.",
    pictures: [
      "/images/law-enforcement-fbi.jpg",
      "/images/law-enforcement-operation.jpg"
    ],
  },
  {
    tag: "Digital Underworld",
    title: "Information sellers",
    description: "Billions of stolen credentials, credit card numbers, and personal records are bought and sold. Cartels and terrorists purchase tools for money laundering, identity theft, and coordinated attacks.",
    pictures: [
      "/images/data-stolen-records.jpg",
      "/images/data-cybercrime.jpg"
    ],
  },
  {
    tag: "Stay Safe",
    title: "How to stay safe",
    description: "Use strong passwords, enable two-factor authentication, and monitor for data breaches. Avoid suspicious links, keep software updated, and be cautious about sharing personal information online.",
    pictures: [
      "/images/security-password.jpg",
      "/images/safety-protection.jpg"
    ],
  },
];

const SLIDE_DURATION = 27429; // 3 minutes 12 seconds total (192 seconds / 7 slides = ~27.43 seconds per slide)

export default function Slideshow({ slides = DEFAULT_SLIDES }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef(Date.now());
  const animFrameRef = useRef(null);

  const goTo = useCallback(
    (index) => {
      setCurrentIndex((index + slides.length) % slides.length);
      setProgress(0);
      startTimeRef.current = Date.now();
    },
    [slides.length]
  );

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  // Progress & auto-advance
  useEffect(() => {
    if (!isPlaying) {
      cancelAnimationFrame(animFrameRef.current);
      return;
    }

    startTimeRef.current = Date.now() - (progress / 100) * SLIDE_DURATION;

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);

      if (pct >= 100) {
        next();
      } else {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isPlaying, currentIndex, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none">
      {/* Backgrounds */}
      {slides.map((slide, i) => (
        <SlideBackground
          key={i}
          slide={slide}
          index={i}
          isActive={i === currentIndex}
        />
      ))}

      {/* Particles & smoke — always on top of backgrounds */}
      <ParticleField />

      {/* Content */}
      <AnimatePresence mode="wait">
        <SlideContent
          key={currentIndex}
          slide={slides[currentIndex]}
          isActive={true}
        />
      </AnimatePresence>

      {/* Controls */}
      <SlideControls
        currentIndex={currentIndex}
        totalSlides={slides.length}
        progress={progress}
        isPlaying={isPlaying}
        onPrev={prev}
        onNext={next}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onGoTo={goTo}
      />
    </div>
  );
}