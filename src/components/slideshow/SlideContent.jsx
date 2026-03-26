import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
  exit: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
};

// Each word of the title animates individually
function AnimatedTitle({ text }) {
  const words = text.split(" ");
  return (
    <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-[1.1] tracking-tight overflow-hidden">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          variants={{
            hidden: { opacity: 0, y: 60, rotateX: -40, filter: "blur(8px)" },
            visible: {
              opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)",
              transition: {
                delay: 0.6 + i * 0.08,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              },
            },
            exit: {
              opacity: 0, y: -40, rotateX: 30, filter: "blur(6px)",
              transition: { delay: i * 0.04, duration: 0.4 },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
}

const lineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1, opacity: 1,
    transition: { delay: 1.2, duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: { scaleX: 0, opacity: 0, transition: { duration: 0.25 } },
};

// Glowing bracket decorations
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
        <AnimatedTitle text={slide.title} />

        <motion.div
          variants={lineVariants}
          className="my-4 md:my-6 origin-left flex items-center gap-3"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-green-400/60 to-cyan-400/40" />
          <div className="h-[1px] w-4 bg-white/15" />
        </motion.div>
      </div>

      {/* Pictures positioned to middle-right */}
      {slide.pictures && slide.pictures.length > 0 && (
        <motion.div
          className="absolute right-1/4 top-1/2 -translate-y-1/2 flex flex-row gap-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          {slide.pictures.map((src, idx) => (
            <motion.img
              key={idx}
              src={src}
              alt="slide pic"
              className={`w-56 h-40 object-cover rounded-md shadow-lg border border-white/10 ${idx === 0 ? '-ml-8' : ''}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: 2.0 + idx * 0.1, duration: 0.6 }}
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}