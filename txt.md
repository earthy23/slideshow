import React, { useState } from "react";
import { Copy, Check, Download } from "lucide-react";

// Each file as an exact string
const FILES = [
  {
    path: "pages/Home.jsx",
    content: `import React from "react";
import Slideshow from "../components/slideshow/Slideshow";

export default function Home() {
  return <Slideshow />;
}`,
  },
  {
    path: "pages/Backup.jsx",
    content: `/**
 * BACKUP PAGE — Full self-contained copy of the Dark Web slideshow.
 * All components are inlined here so nothing external is required.
 */

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const BG = "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&q=80";

const SLIDES = [
  { image: BG, tag: "Introduction",    title: "What Is the Dark Web?",              description: "A hidden layer of the internet not indexed by search engines, accessible only through specialized software like Tor — existing beneath the surface web most people use every day." },
  { image: BG, tag: "How It Works",    title: "Layers of Anonymity",                description: "The dark web uses onion routing — encrypting data through multiple servers worldwide so that no single node knows both the sender and destination, making users nearly untraceable." },
  { image: BG, tag: "Legitimate Uses", title: "Privacy, Journalism & Free Speech",  description: "Activists, whistleblowers, and journalists in oppressive regimes rely on the dark web to communicate safely. Tools like Tor were originally developed by the U.S. Navy for secure communications." },
  { image: BG, tag: "The Dark Side",   title: "Illegal Markets & Criminal Activity",description: "Beyond its legitimate uses, the dark web hosts illegal marketplaces trading in drugs, stolen data, counterfeit documents, and other criminal enterprises — often transacted in cryptocurrency." },
  { image: BG, tag: "Cybersecurity",   title: "Data Breaches & Stolen Information", description: "Billions of stolen credentials, credit card numbers, and personal records are bought and sold on dark web forums — making cybersecurity hygiene more critical than ever." },
  { image: BG, tag: "Law Enforcement", title: "Fighting Back in the Shadows",       description: "Agencies like the FBI and Europol have successfully shut down major dark web operations — including Silk Road and AlphaBay — using advanced tracing techniques and undercover operations." },
  { image: BG, tag: "Stay Safe",       title: "What You Need to Know",              description: "Understanding the dark web is the first step to protecting yourself. Use strong passwords, enable two-factor authentication, and monitor for data breaches to stay ahead of threats." },
];

const SLIDE_DURATION = 8000;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

const kenBurnsVariants = [
  { initial: { scale: 1.18, x: "4%",  y: "3%",  rotate:  0.3 }, animate: { scale: 1.35, x: "-4%", y: "-2%", rotate: -0.3, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.28, x: "-3%", y: "-3%", rotate: -0.2 }, animate: { scale: 1.1,  x: "3%",  y: "4%",  rotate:  0.2, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.12, x: "1%",  y: "-4%", rotate:  0.4 }, animate: { scale: 1.3,  x: "-3%", y: "3%",  rotate: -0.2, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.35, x: "-4%", y: "2%",  rotate: -0.3 }, animate: { scale: 1.18, x: "4%",  y: "-3%", rotate:  0.3, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.22, x: "3%",  y: "4%",  rotate:  0.2 }, animate: { scale: 1.06, x: "-2%", y: "-4%", rotate: -0.4, transition: { duration: 14, ease: "linear" } } },
];

function SlideBackground({ slide, index, isActive }) {
  const kb = kenBurnsVariants[index % kenBurnsVariants.length];
  return (
    <motion.div className="absolute inset-0"
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 1.04 }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {isActive && (
        <motion.div className="absolute inset-0" initial={kb.initial} animate={kb.animate} key={\`bg-\${index}\`}>
          <img src={slide.image} alt="" className="w-full h-full object-cover" draggable={false} />
        </motion.div>
      )}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)" }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.8) 2px, rgba(0,0,0,0.8) 4px)" }} />
    </motion.div>
  );
}

function AnimatedTitle({ text }) {
  const words = text.split(" ");
  return (
    <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-[1.1] tracking-tight overflow-hidden">
      {words.map((word, i) => (
        <motion.span key={i} className="inline-block mr-[0.25em]"
          variants={{
            hidden:  { opacity: 0, y: 60,  rotateX: -40, filter: "blur(8px)" },
            visible: { opacity: 1, y: 0,   rotateX: 0,   filter: "blur(0px)", transition: { delay: 0.6 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
            exit:    { opacity: 0, y: -40, rotateX: 30,  filter: "blur(6px)", transition: { delay: i * 0.04, duration: 0.4 } },
          }}
        >{word}</motion.span>
      ))}
    </h2>
  );
}

function SlideContent({ slide }) {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
    exit:    { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
  };
  return (
    <motion.div className="absolute inset-0 z-20 flex items-end pb-16 md:pb-24 px-6 md:px-16 lg:px-24"
      variants={containerVariants} initial="hidden" animate="visible" exit="exit"
    >
      <motion.div className="absolute top-8 right-8 md:top-12 md:right-12 pointer-events-none"
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-green-400/40 font-mono text-xs md:text-sm tracking-widest"
        >
          <div>[ ENCRYPTED ]</div>
          <motion.div className="h-[1px] bg-green-400/20 mt-1" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.8, duration: 0.6 }} />
        </motion.div>
      </motion.div>
      <div className="max-w-2xl" style={{ perspective: "800px" }}>
        {slide.tag && (
          <motion.div variants={{ hidden: { opacity: 0, x: -20, filter: "blur(6px)" }, visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } }, exit: { opacity: 0, x: 20, filter: "blur(4px)", transition: { duration: 0.35 } } }}
            className="flex items-center gap-3 mb-3 md:mb-4"
          >
            <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.4, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_8px_2px_rgba(0,255,100,0.6)]" />
            <span className="text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-green-400/80">{slide.tag}</span>
          </motion.div>
        )}
        <AnimatedTitle text={slide.title} />
        <motion.div variants={{ hidden: { scaleX: 0, opacity: 0 }, visible: { scaleX: 1, opacity: 1, transition: { delay: 1.2, duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] } }, exit: { scaleX: 0, opacity: 0, transition: { duration: 0.25 } } }}
          className="my-4 md:my-6 origin-left flex items-center gap-3"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-green-400/60 to-cyan-400/40" />
          <div className="h-[1px] w-4 bg-white/15" />
        </motion.div>
        <motion.p variants={{ hidden: { opacity: 0, y: 24, filter: "blur(6px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { delay: 1.3, duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] } }, exit: { opacity: 0, y: -16, filter: "blur(4px)", transition: { duration: 0.3 } } }}
          className="text-sm md:text-base text-white/55 font-light leading-relaxed max-w-md"
        >{slide.description}</motion.p>
      </div>
    </motion.div>
  );
}

function SlideControls({ currentIndex, totalSlides, progress, isPlaying, onPrev, onNext, onTogglePlay, onGoTo }) {
  return (
    <>
      <div className="absolute inset-y-0 left-0 z-30 flex items-center pl-3 md:pl-6">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onPrev}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300">
          <ChevronLeft className="w-5 h-5" />
        </motion.button>
      </div>
      <div className="absolute inset-y-0 right-0 z-30 flex items-center pr-3 md:pr-6">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onNext}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300">
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-30 px-6 md:px-16 lg:px-24 pb-5 md:pb-8">
        <div className="flex items-center gap-4">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onTogglePlay}
            className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition-colors">
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </motion.button>
          <div className="flex-1 flex items-center gap-2">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button key={i} onClick={() => onGoTo(i)} className="flex-1 h-6 flex items-center group cursor-pointer">
                <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden group-hover:h-[3px] transition-all">
                  <motion.div className="h-full bg-white rounded-full origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: i < currentIndex ? 1 : i === currentIndex ? progress / 100 : 0 }}
                    transition={{ duration: i === currentIndex ? 0.1 : 0.4, ease: "linear" }}
                  />
                </div>
              </button>
            ))}
          </div>
          <div className="text-white/40 text-xs font-light tracking-wider tabular-nums min-w-[40px] text-right">
            <span className="text-white/80">{String(currentIndex + 1).padStart(2, "0")}</span>
            <span className="mx-1">/</span>
            <span>{String(totalSlides).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </>
  );
}

function DataParticle({ delay, duration, x, y, size, opacity }) {
  const texts = ["01", "10", "1", "0", "//", ">>", "##", "::"];
  const text = texts[Math.floor(Math.random() * texts.length)];
  const isText = Math.random() > 0.5;
  return (
    <motion.div className="absolute pointer-events-none" style={{ left: \`\${x}%\`, top: \`\${y}%\` }}
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: [0, opacity, opacity * 0.6, 0], y: [0, -randomBetween(80, 200)], x: [0, randomBetween(-30, 30)] }}
      transition={{ duration, delay, repeat: Infinity, repeatDelay: randomBetween(1, 4), ease: "easeOut" }}
    >
      {isText
        ? <span style={{ fontSize: \`\${size * 0.55}px\` }} className="font-mono text-green-400/75 select-none">{text}</span>
        : <div style={{ width: size, height: size }} className="rounded-full bg-cyan-400/70" />
      }
    </motion.div>
  );
}

function SmokeBlob({ delay, duration, x, startY, width, height, color }) {
  return (
    <motion.div className="absolute pointer-events-none rounded-full"
      style={{ left: \`\${x}%\`, top: \`\${startY}%\`, width, height, background: color, filter: "blur(60px)" }}
      initial={{ opacity: 0, scale: 0.6, x: 0 }}
      animate={{ opacity: [0, 0.45, 0.55, 0.25, 0], scale: [0.6, 1.1, 1.4, 1.6], x: [0, randomBetween(-60, 60)], y: [0, randomBetween(-120, -40)] }}
      transition={{ duration, delay, repeat: Infinity, repeatDelay: randomBetween(0, 3), ease: "easeInOut" }}
    />
  );
}

function GlowOrb({ delay, duration, x, y, size, color }) {
  return (
    <motion.div className="absolute pointer-events-none rounded-full"
      style={{ left: \`\${x}%\`, top: \`\${y}%\`, width: size, height: size, background: color, filter: \`blur(\${size * 0.4}px)\` }}
      animate={{ x: [0, randomBetween(-40, 40), randomBetween(-20, 20), 0], y: [0, randomBetween(-30, 30), randomBetween(-40, 10), 0], opacity: [0.3, 0.7, 0.45, 0.6, 0.3], scale: [1, 1.2, 0.9, 1.1, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function ScanLine({ delay }) {
  return (
    <motion.div className="absolute left-0 right-0 pointer-events-none"
      style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,255,150,0.5), rgba(0,200,255,0.6), rgba(0,255,150,0.5), transparent)" }}
      initial={{ top: "-2%", opacity: 0 }}
      animate={{ top: ["0%", "105%"], opacity: [0, 0.8, 0.8, 0] }}
      transition={{ duration: 6, delay, repeat: Infinity, repeatDelay: randomBetween(8, 14), ease: "linear" }}
    />
  );
}

function ParticleField() {
  const particles = useMemo(() => Array.from({ length: 28 }, (_, i) => ({ id: i, delay: randomBetween(0, 8), duration: randomBetween(5, 12), x: randomBetween(0, 100), y: randomBetween(20, 100), size: randomBetween(3, 10), opacity: randomBetween(0.3, 0.7) })), []);
  const smokes = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ id: i, delay: randomBetween(0, 6), duration: randomBetween(10, 18), x: randomBetween(-5, 80), startY: randomBetween(40, 95), width: randomBetween(200, 500), height: randomBetween(150, 350), color: i % 3 === 0 ? "radial-gradient(circle, rgba(0,255,150,0.35), transparent)" : i % 3 === 1 ? "radial-gradient(circle, rgba(0,150,255,0.30), transparent)" : "radial-gradient(circle, rgba(100,0,200,0.28), transparent)" })), []);
  const orbs = useMemo(() => [
    { id: 0, delay: 0, duration: 18, x: 10, y: 20, size: 300, color: "radial-gradient(circle, rgba(0,200,100,0.22), transparent)" },
    { id: 1, delay: 4, duration: 22, x: 70, y: 60, size: 400, color: "radial-gradient(circle, rgba(0,100,255,0.18), transparent)" },
    { id: 2, delay: 8, duration: 15, x: 40, y: 10, size: 250, color: "radial-gradient(circle, rgba(150,0,255,0.16), transparent)" },
    { id: 3, delay: 2, duration: 20, x: 85, y: 15, size: 200, color: "radial-gradient(circle, rgba(0,255,200,0.18), transparent)" },
  ], []);
  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      {orbs.map((o) => <GlowOrb key={o.id} {...o} />)}
      {smokes.map((s) => <SmokeBlob key={s.id} {...s} />)}
      {particles.map((p) => <DataParticle key={p.id} {...p} />)}
      <ScanLine delay={2} />
      <ScanLine delay={11} />
    </div>
  );
}

function BackupSlideshow() {
  const slides = SLIDES;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef(Date.now());
  const animFrameRef = useRef(null);

  const goTo = useCallback((index) => {
    setCurrentIndex((index + slides.length) % slides.length);
    setProgress(0);
    startTimeRef.current = Date.now();
  }, [slides.length]);

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  useEffect(() => {
    if (!isPlaying) { cancelAnimationFrame(animFrameRef.current); return; }
    startTimeRef.current = Date.now() - (progress / 100) * SLIDE_DURATION;
    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);
      if (pct >= 100) next();
      else animFrameRef.current = requestAnimationFrame(tick);
    };
    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isPlaying, currentIndex, next]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === " ") { e.preventDefault(); setIsPlaying((p) => !p); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none">
      {slides.map((slide, i) => <SlideBackground key={i} slide={slide} index={i} isActive={i === currentIndex} />)}
      <ParticleField />
      <AnimatePresence mode="wait">
        <SlideContent key={currentIndex} slide={slides[currentIndex]} />
      </AnimatePresence>
      <SlideControls currentIndex={currentIndex} totalSlides={slides.length} progress={progress} isPlaying={isPlaying} onPrev={prev} onNext={next} onTogglePlay={() => setIsPlaying((p) => !p)} onGoTo={goTo} />
    </div>
  );
}

export default function Backup() {
  return <BackupSlideshow />;
}`,
  },
  {
    path: "components/slideshow/Slideshow.jsx",
    content: `import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import SlideBackground from "./SlideBackground";
import SlideContent from "./SlideContent";
import SlideControls from "./SlideControls";
import ParticleField from "./ParticleField";

const BG = "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&q=80";

const DEFAULT_SLIDES = [
  { image: BG, tag: "Introduction",    title: "What Is the Dark Web?",              description: "A hidden layer of the internet not indexed by search engines, accessible only through specialized software like Tor — existing beneath the surface web most people use every day." },
  { image: BG, tag: "How It Works",    title: "Layers of Anonymity",                description: "The dark web uses onion routing — encrypting data through multiple servers worldwide so that no single node knows both the sender and destination, making users nearly untraceable." },
  { image: BG, tag: "Legitimate Uses", title: "Privacy, Journalism & Free Speech",  description: "Activists, whistleblowers, and journalists in oppressive regimes rely on the dark web to communicate safely. Tools like Tor were originally developed by the U.S. Navy for secure communications." },
  { image: BG, tag: "The Dark Side",   title: "Illegal Markets & Criminal Activity",description: "Beyond its legitimate uses, the dark web hosts illegal marketplaces trading in drugs, stolen data, counterfeit documents, and other criminal enterprises — often transacted in cryptocurrency." },
  { image: BG, tag: "Cybersecurity",   title: "Data Breaches & Stolen Information", description: "Billions of stolen credentials, credit card numbers, and personal records are bought and sold on dark web forums — making cybersecurity hygiene more critical than ever." },
  { image: BG, tag: "Law Enforcement", title: "Fighting Back in the Shadows",       description: "Agencies like the FBI and Europol have successfully shut down major dark web operations — including Silk Road and AlphaBay — using advanced tracing techniques and undercover operations." },
  { image: BG, tag: "Stay Safe",       title: "What You Need to Know",              description: "Understanding the dark web is the first step to protecting yourself. Use strong passwords, enable two-factor authentication, and monitor for data breaches to stay ahead of threats." },
];

const SLIDE_DURATION = 8000;

export default function Slideshow({ slides = DEFAULT_SLIDES }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef(Date.now());
  const animFrameRef = useRef(null);

  const goTo = useCallback((index) => {
    setCurrentIndex((index + slides.length) % slides.length);
    setProgress(0);
    startTimeRef.current = Date.now();
  }, [slides.length]);

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  useEffect(() => {
    if (!isPlaying) { cancelAnimationFrame(animFrameRef.current); return; }
    startTimeRef.current = Date.now() - (progress / 100) * SLIDE_DURATION;
    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);
      if (pct >= 100) next();
      else animFrameRef.current = requestAnimationFrame(tick);
    };
    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isPlaying, currentIndex, next]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === " ") { e.preventDefault(); setIsPlaying((p) => !p); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none">
      {slides.map((slide, i) => (
        <SlideBackground key={i} slide={slide} index={i} isActive={i === currentIndex} />
      ))}
      <ParticleField />
      <AnimatePresence mode="wait">
        <SlideContent key={currentIndex} slide={slides[currentIndex]} isActive={true} />
      </AnimatePresence>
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
}`,
  },
  {
    path: "components/slideshow/SlideBackground.jsx",
    content: `import React from "react";
import { motion } from "framer-motion";

const kenBurnsVariants = [
  { initial: { scale: 1.18, x: "4%",  y: "3%",  rotate:  0.3 }, animate: { scale: 1.35, x: "-4%", y: "-2%", rotate: -0.3, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.28, x: "-3%", y: "-3%", rotate: -0.2 }, animate: { scale: 1.1,  x: "3%",  y: "4%",  rotate:  0.2, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.12, x: "1%",  y: "-4%", rotate:  0.4 }, animate: { scale: 1.3,  x: "-3%", y: "3%",  rotate: -0.2, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.35, x: "-4%", y: "2%",  rotate: -0.3 }, animate: { scale: 1.18, x: "4%",  y: "-3%", rotate:  0.3, transition: { duration: 14, ease: "linear" } } },
  { initial: { scale: 1.22, x: "3%",  y: "4%",  rotate:  0.2 }, animate: { scale: 1.06, x: "-2%", y: "-4%", rotate: -0.4, transition: { duration: 14, ease: "linear" } } },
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
      {isActive && (
        <motion.div
          className="absolute inset-0"
          initial={kb.initial}
          animate={kb.animate}
          key={\`bg-\${index}\`}
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
            draggable={false}
          />
        </motion.div>
      )}

      {/* Base dark tint */}
      <div className="absolute inset-0 bg-black/45" />
      {/* Bottom fade for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
      {/* Left edge fade */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)" }}
      />
      {/* CRT scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.8) 2px, rgba(0,0,0,0.8) 4px)" }}
      />
    </motion.div>
  );
}`,
  },
  {
    path: "components/slideshow/SlideContent.jsx",
    content: `import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
  exit: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
};

const tagVariants = {
  hidden:  { opacity: 0, x: -20, filter: "blur(6px)" },
  visible: { opacity: 1, x: 0,   filter: "blur(0px)", transition: { duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, x: 20,  filter: "blur(4px)", transition: { duration: 0.35 } },
};

const lineVariants = {
  hidden:  { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { delay: 1.2, duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { scaleX: 0, opacity: 0, transition: { duration: 0.25 } },
};

const descVariants = {
  hidden:  { opacity: 0, y: 24,  filter: "blur(6px)" },
  visible: { opacity: 1, y: 0,   filter: "blur(0px)", transition: { delay: 1.3, duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, y: -16, filter: "blur(4px)", transition: { duration: 0.3 } },
};

function AnimatedTitle({ text }) {
  const words = text.split(" ");
  return (
    <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-[1.1] tracking-tight overflow-hidden">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          variants={{
            hidden:  { opacity: 0, y: 60,  rotateX: -40, filter: "blur(8px)" },
            visible: { opacity: 1, y: 0,   rotateX: 0,   filter: "blur(0px)", transition: { delay: 0.6 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
            exit:    { opacity: 0, y: -40, rotateX: 30,  filter: "blur(6px)", transition: { delay: i * 0.04, duration: 0.4 } },
          }}
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
}

function GlowBracket() {
  return (
    <motion.div
      className="absolute top-8 right-8 md:top-12 md:right-12 pointer-events-none"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: 1.5, duration: 0.8 }}
    >
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="text-green-400/40 font-mono text-xs md:text-sm tracking-widest"
      >
        <div>[ ENCRYPTED ]</div>
        <motion.div
          className="h-[1px] bg-green-400/20 mt-1"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function SlideContent({ slide }) {
  return (
    <motion.div
      className="absolute inset-0 z-20 flex items-end pb-16 md:pb-24 px-6 md:px-16 lg:px-24"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <GlowBracket />
      <div className="max-w-2xl" style={{ perspective: "800px" }}>
        {slide.tag && (
          <motion.div variants={tagVariants} className="flex items-center gap-3 mb-3 md:mb-4">
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_8px_2px_rgba(0,255,100,0.6)]"
            />
            <span className="text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-green-400/80">
              {slide.tag}
            </span>
          </motion.div>
        )}
        <AnimatedTitle text={slide.title} />
        <motion.div
          variants={lineVariants}
          className="my-4 md:my-6 origin-left flex items-center gap-3"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-green-400/60 to-cyan-400/40" />
          <div className="h-[1px] w-4 bg-white/15" />
        </motion.div>
        <motion.p
          variants={descVariants}
          className="text-sm md:text-base text-white/55 font-light leading-relaxed max-w-md"
        >
          {slide.description}
        </motion.p>
      </div>
    </motion.div>
  );
}`,
  },
  {
    path: "components/slideshow/SlideControls.jsx",
    content: `import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export default function SlideControls({
  currentIndex,
  totalSlides,
  progress,
  isPlaying,
  onPrev,
  onNext,
  onTogglePlay,
  onGoTo,
}) {
  return (
    <>
      {/* Side navigation arrows */}
      <div className="absolute inset-y-0 left-0 z-30 flex items-center pl-3 md:pl-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onPrev}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>
      </div>
      <div className="absolute inset-y-0 right-0 z-30 flex items-center pr-3 md:pr-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNext}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 z-30 px-6 md:px-16 lg:px-24 pb-5 md:pb-8">
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onTogglePlay}
            className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </motion.button>

          <div className="flex-1 flex items-center gap-2">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => onGoTo(i)}
                className="flex-1 h-6 flex items-center group cursor-pointer"
              >
                <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden group-hover:h-[3px] transition-all">
                  <motion.div
                    className="h-full bg-white rounded-full origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: i < currentIndex ? 1 : i === currentIndex ? progress / 100 : 0,
                    }}
                    transition={{ duration: i === currentIndex ? 0.1 : 0.4, ease: "linear" }}
                  />
                </div>
              </button>
            ))}
          </div>

          <div className="text-white/40 text-xs font-light tracking-wider tabular-nums min-w-[40px] text-right">
            <span className="text-white/80">{String(currentIndex + 1).padStart(2, "0")}</span>
            <span className="mx-1">/</span>
            <span>{String(totalSlides).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </>
  );
}`,
  },
  {
    path: "components/slideshow/ParticleField.jsx",
    content: `import React, { useMemo } from "react";
import { motion } from "framer-motion";

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function DataParticle({ delay, duration, x, y, size, opacity }) {
  const texts = ["01", "10", "1", "0", "//", ">>", "##", "::"];
  const text = texts[Math.floor(Math.random() * texts.length)];
  const isText = Math.random() > 0.5;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: \`\${x}%\`, top: \`\${y}%\` }}
      initial={{ opacity: 0, y: 0 }}
      animate={{
        opacity: [0, opacity, opacity * 0.6, 0],
        y: [0, -randomBetween(80, 200)],
        x: [0, randomBetween(-30, 30)],
      }}
      transition={{ duration, delay, repeat: Infinity, repeatDelay: randomBetween(1, 4), ease: "easeOut" }}
    >
      {isText ? (
        <span style={{ fontSize: \`\${size * 0.55}px\` }} className="font-mono text-green-400/40 select-none">
          {text}
        </span>
      ) : (
        <div style={{ width: size, height: size }} className="rounded-full bg-cyan-400/70" />
      )}
    </motion.div>
  );
}

function SmokeBlob({ delay, duration, x, startY, width, height, color }) {
  return (
    <motion.div
      className="absolute pointer-events-none rounded-full"
      style={{ left: \`\${x}%\`, top: \`\${startY}%\`, width, height, background: color, filter: "blur(60px)" }}
      initial={{ opacity: 0, scale: 0.6, x: 0 }}
      animate={{ opacity: [0, 0.45, 0.55, 0.25, 0], scale: [0.6, 1.1, 1.4, 1.6], x: [0, randomBetween(-60, 60)], y: [0, randomBetween(-120, -40)] }}
      transition={{ duration, delay, repeat: Infinity, repeatDelay: randomBetween(0, 3), ease: "easeInOut" }}
    />
  );
}

function GlowOrb({ delay, duration, x, y, size, color }) {
  return (
    <motion.div
      className="absolute pointer-events-none rounded-full"
      style={{ left: \`\${x}%\`, top: \`\${y}%\`, width: size, height: size, background: color, filter: \`blur(\${size * 0.4}px)\` }}
      animate={{
        x: [0, randomBetween(-40, 40), randomBetween(-20, 20), 0],
        y: [0, randomBetween(-30, 30), randomBetween(-40, 10), 0],
        opacity: [0.3, 0.7, 0.45, 0.6, 0.3],
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function ScanLine({ delay }) {
  return (
    <motion.div
      className="absolute left-0 right-0 pointer-events-none"
      style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,255,150,0.5), rgba(0,200,255,0.6), rgba(0,255,150,0.5), transparent)" }}
      initial={{ top: "-2%", opacity: 0 }}
      animate={{ top: ["0%", "105%"], opacity: [0, 0.8, 0.8, 0] }}
      transition={{ duration: 6, delay, repeat: Infinity, repeatDelay: randomBetween(8, 14), ease: "linear" }}
    />
  );
}

export default function ParticleField() {
  const particles = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    id: i,
    delay: randomBetween(0, 8),
    duration: randomBetween(5, 12),
    x: randomBetween(0, 100),
    y: randomBetween(20, 100),
    size: randomBetween(3, 10),
    opacity: randomBetween(0.3, 0.7),
  })), []);

  const smokes = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: randomBetween(0, 6),
    duration: randomBetween(10, 18),
    x: randomBetween(-5, 80),
    startY: randomBetween(40, 95),
    width: randomBetween(200, 500),
    height: randomBetween(150, 350),
    color: i % 3 === 0
      ? "radial-gradient(circle, rgba(0,255,150,0.35), transparent)"
      : i % 3 === 1
      ? "radial-gradient(circle, rgba(0,150,255,0.30), transparent)"
      : "radial-gradient(circle, rgba(100,0,200,0.28), transparent)",
  })), []);

  const orbs = useMemo(() => [
    { id: 0, delay: 0, duration: 18, x: 10, y: 20, size: 300, color: "radial-gradient(circle, rgba(0,200,100,0.22), transparent)" },
    { id: 1, delay: 4, duration: 22, x: 70, y: 60, size: 400, color: "radial-gradient(circle, rgba(0,100,255,0.18), transparent)" },
    { id: 2, delay: 8, duration: 15, x: 40, y: 10, size: 250, color: "radial-gradient(circle, rgba(150,0,255,0.16), transparent)" },
    { id: 3, delay: 2, duration: 20, x: 85, y: 15, size: 200, color: "radial-gradient(circle, rgba(0,255,200,0.18), transparent)" },
  ], []);

  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      {orbs.map((o) => <GlowOrb key={o.id} {...o} />)}
      {smokes.map((s) => <SmokeBlob key={s.id} {...s} />)}
      {particles.map((p) => <DataParticle key={p.id} {...p} />)}
      <ScanLine delay={2} />
      <ScanLine delay={11} />
    </div>
  );
}`,
  },
];

// Build Node.js restore script from FILES array
function buildScript(files) {
  const header = `// ============================================================
// DARK WEB SLIDESHOW — FULL RESTORE SCRIPT
// Run with: node restore.js
// Recreates every project file from scratch.
// ============================================================

const fs = require("fs");
const path = require("path");

function write(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  console.log("  wrote:", filePath);
}

`;

  const writes = files
    .map((f) => {
      // Escape backticks and ${} in content for template literal embedding
      const escaped = f.content
        .replace(/\\/g, "\\\\")
        .replace(/`/g, "\\`")
        .replace(/\$\{/g, "\\${");
      return `// ─── ${f.path} ${"─".repeat(Math.max(0, 50 - f.path.length))}\nwrite(${JSON.stringify(f.path)}, \`${escaped}\`);\n`;
    })
    .join("\n");

  const footer = `
console.log("\\n✅ All files restored successfully!");
console.log("   Files written:");
${files.map((f) => `console.log("   - ${f.path}");`).join("\n")}
`;

  return header + writes + footer;
}

export default function RestoreScript() {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [scriptCopied, setScriptCopied] = useState(false);

  const script = buildScript(FILES);

  const handleCopyScript = () => {
    navigator.clipboard.writeText(script);
    setScriptCopied(true);
    setTimeout(() => setScriptCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([script], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "restore.js";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyFile = (index) => {
    navigator.clipboard.writeText(FILES[index].content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-green-400 font-mono p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="text-green-400/40 text-xs tracking-widest uppercase mb-1">[ RESTORE SCRIPT ]</div>
          <h1 className="text-2xl font-bold text-white mb-2">Dark Web Slideshow — Full Restore</h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            Download or copy <span className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">restore.js</span>, place it in your project root, then run{" "}
            <span className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">node restore.js</span>. All {FILES.length} files will be recreated with exact content.
          </p>
        </div>

        {/* File list pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {FILES.map((f) => (
            <span key={f.path} className="text-xs bg-gray-800 border border-green-400/20 text-green-300 px-2 py-1 rounded">
              {f.path}
            </span>
          ))}
        </div>

        {/* Main action buttons */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded text-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            Download restore.js
          </button>
          <button
            onClick={handleCopyScript}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-800 hover:bg-gray-700 border border-green-400/30 text-green-400 rounded text-sm transition-colors"
          >
            {scriptCopied ? <Check className="w-4 h-4 text-green-300" /> : <Copy className="w-4 h-4" />}
            {scriptCopied ? "Copied!" : "Copy full script"}
          </button>
        </div>

        {/* Per-file viewers */}
        <div className="space-y-4">
          {FILES.map((f, i) => (
            <div key={f.path} className="bg-gray-900 border border-green-400/15 rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-green-400/10">
                <span className="text-xs text-green-300">{f.path}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">{f.content.split("\n").length} lines</span>
                  <button
                    onClick={() => handleCopyFile(i)}
                    className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-green-400 transition-colors"
                  >
                    {copiedIndex === i ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedIndex === i ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
              <pre className="p-4 text-xs text-green-300/70 overflow-auto max-h-64 leading-relaxed whitespace-pre-wrap break-words">
                {f.content}
              </pre>
            </div>
          ))}
        </div>

        <p className="mt-6 text-gray-600 text-xs">
          Tip: Run <span className="text-gray-400">node restore.js</span> from the root of your Vite/React project. Node.js 14+ required.
        </p>
      </div>
    </div>
  );
}