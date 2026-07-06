"use client";

import { motion, useScroll, useTransform, MotionValue, useSpring } from "framer-motion";
import { useRef } from "react";


interface AgencyWord {
  text: string;
  direction: "left" | "right";
  accent?: boolean;
  distance?: number;
}

interface AgencyStatementProps {
  words: AgencyWord[];
  align?: "alternate" | "center";
}

interface AnimatedWordProps extends AgencyWord {
  index: number;
  align: "alternate" | "center";
  scrollYProgress: MotionValue<number>;
}

function AnimatedWord({


  text,
  direction,
  accent = false,
  distance = 500,
  index,
  align,
  scrollYProgress,
}: AnimatedWordProps) {
  // const startX = direction === "left" ? -distance : distance;

    const smoothProgress = useSpring(scrollYProgress,{
      stiffness:35,
      damping:25,
      mass:0.8
    })

const isMobile =
  typeof window !== "undefined" && window.innerWidth < 768;

const actualDistance = isMobile ? 120 : distance;

const startX =
  direction === "left"
    ? -actualDistance
    : actualDistance;

  const x = useTransform(smoothProgress, [0, 0.5, 1], [startX, 0, startX]);

  const opacity = useTransform(
    smoothProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0],
  );

  return (
    <motion.h2
      style={{
        x,
        opacity,
        textShadow: accent ? "0 0 25px rgba(163,255,18,.35)" : "none",
      }}
      className={`
        italic
        font-black
        uppercase
        tracking-tight
        leading-[0.85]

        text-[5.2rem]
        sm:text-[6rem]
        md:text-[8rem]
        lg:text-[10rem]
        xl:text-[12rem]

        ${
          align === "center"
            ? "text-center"
            : index % 2 === 0
              ? "text-left"
              : "text-right"
        }

        ${accent ? "text-[#A3FF12]" : "text-white"}
      `}
    >
      {text}
    </motion.h2>
  );
}

export default function AgencyStatement({
  words,
  align = "alternate",
}: AgencyStatementProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-16 md:py-32 overflow-hidden"
    >
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A3FF12]/5 blur-[140px]" />

      {/* Corner Shape */}
      <div
        className="absolute bottom-0 right-0 opacity-80"
        style={{
          width: "420px",
          height: "420px",
          background: "#A3FF12",
          clipPath: "polygon(100% 0%, 100% 100%, 0% 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {words.map((word, index) => (
          <AnimatedWord
            key={word.text}
            text={word.text}
            direction={word.direction}
            accent={word.accent}
            distance={word.distance}
            index={index}
            align={align}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
