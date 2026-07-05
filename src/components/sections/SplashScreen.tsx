"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashScreenProps {
  onFinish: () => void;
}

const words = [
  "STRATEGY",
  "DESIGN",
  "GROWTH",
  "RESULTS",
];

export default function SplashScreen({
  onFinish,
}: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);

          setTimeout(() => {
            onFinish();
          }, 500);

          return 100;
        }

        return prev + 2;
      });
    }, 25);

    return () => clearInterval(progressInterval);
  }, [onFinish]);

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 700);

    return () => clearInterval(wordInterval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
    >
      {/* Brand Name */}
      <motion.h1
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        className="text-5xl md:text-8xl font-black tracking-tight text-[#A3FF12]"
      >
        BRANDLOOP
      </motion.h1>

      {/* Animated Words */}
      <div className="h-12 mt-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={words[wordIndex]}
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -30,
            }}
            transition={{
              duration: 0.4,
            }}
            className="text-zinc-400 text-lg tracking-[0.3em]"
          >
            {words[wordIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress */}
      <div className="w-[240px] mt-10">
        <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#A3FF12]"
            animate={{
              width: `${progress}%`,
            }}
          />
        </div>

        <p className="mt-4 text-center text-zinc-500 text-sm">
          {progress}%
        </p>
      </div>
    </motion.div>
  );
}