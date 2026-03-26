import React, { useMemo } from "react";
import { motion } from "framer-motion";

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

// Floating data-like particles (binary bits, tiny dots)
function DataParticle({ delay, duration, x, y, size, opacity }) {
  const texts = ["01", "10", "1", "0", "//", ">>", "##", "::"];
  const text = texts[Math.floor(Math.random() * texts.length)];
  const isText = Math.random() > 0.5;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, y: 0 }}
      animate={{
        opacity: [0, opacity, opacity * 0.6, 0],
        y: [0, -randomBetween(80, 200)],
        x: [0, randomBetween(-30, 30)],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: randomBetween(1, 4),
        ease: "easeOut",
      }}
    >
      {isText ? (
        <span
          style={{ fontSize: `${size * 0.55}px` }}
          className="font-mono text-green-400/40 select-none"
        >
          {text}
        </span>
      ) : (
        <div
          style={{ width: size, height: size }}
          className="rounded-full bg-cyan-400/70"
        />
      )}
    </motion.div>
  );
}

// Smoke blob
function SmokeBlob({ delay, duration, x, startY, width, height, color }) {
  return (
    <motion.div
      className="absolute pointer-events-none rounded-full"
      style={{
        left: `${x}%`,
        top: `${startY}%`,
        width,
        height,
        background: color,
        filter: "blur(60px)",
      }}
      initial={{ opacity: 0, scale: 0.6, x: 0 }}
      animate={{
        opacity: [0, 0.45, 0.55, 0.25, 0],
        scale: [0.6, 1.1, 1.4, 1.6],
        x: [0, randomBetween(-60, 60)],
        y: [0, randomBetween(-120, -40)],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: randomBetween(0, 3),
        ease: "easeInOut",
      }}
    />
  );
}

// Glowing orb that drifts slowly
function GlowOrb({ delay, duration, x, y, size, color }) {
  return (
    <motion.div
      className="absolute pointer-events-none rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: color,
        filter: `blur(${size * 0.4}px)`,
      }}
      animate={{
        x: [0, randomBetween(-40, 40), randomBetween(-20, 20), 0],
        y: [0, randomBetween(-30, 30), randomBetween(-40, 10), 0],
        opacity: [0.3, 0.7, 0.45, 0.6, 0.3],
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Thin scan line that sweeps across
function ScanLine({ delay }) {
  return (
    <motion.div
      className="absolute left-0 right-0 pointer-events-none"
      style={{
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(0,255,150,0.5), rgba(0,200,255,0.6), rgba(0,255,150,0.5), transparent)",
      }}
      initial={{ top: "-2%", opacity: 0 }}
      animate={{
        top: ["0%", "105%"],
        opacity: [0, 0.8, 0.8, 0],
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        repeatDelay: randomBetween(8, 14),
        ease: "linear",
      }}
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
      {/* Glow orbs */}
      {orbs.map((o) => <GlowOrb key={o.id} {...o} />)}

      {/* Smoke blobs */}
      {smokes.map((s) => <SmokeBlob key={s.id} {...s} />)}

      {/* Data particles */}
      {particles.map((p) => <DataParticle key={p.id} {...p} />)}

      {/* Scan lines */}
      <ScanLine delay={2} />
      <ScanLine delay={11} />
    </div>
  );
}