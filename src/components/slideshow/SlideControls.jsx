import React from "react";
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
          {/* Play/Pause */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onTogglePlay}
            className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
          </motion.button>

          {/* Progress bars */}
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
                      scaleX:
                        i < currentIndex
                          ? 1
                          : i === currentIndex
                          ? progress / 100
                          : 0,
                    }}
                    transition={{
                      duration: i === currentIndex ? 0.1 : 0.4,
                      ease: "linear",
                    }}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Counter */}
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