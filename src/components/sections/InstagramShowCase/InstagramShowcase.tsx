"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import { useRef } from "react";

import ReelCard from "./ReelCard";
import { reels } from "./reels";

export default function InstagramShowcase() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
  });

  const x = useTransform(
    smooth,
    [0, 1],
    ["20%", "-25%"]
  );

  return (
    <section
      ref={ref}
      className="relative py-40 overflow-hidden bg-black"
    >
      {/* Background Grid */}

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="max-w-7xl mx-auto mb-20 px-6 relative z-10">

        <p className="uppercase tracking-[0.3em] text-[#A3FF12] text-sm mb-5">
          Instagram
        </p>

        <h2 className="text-5xl md:text-7xl font-black">
          Latest Reels
        </h2>

        <p className="mt-6 max-w-xl text-zinc-400">
          Behind every campaign is content designed to stop the scroll.
        </p>

      </div>

      <motion.div
      animate={{
        x: ["0%", "-50%"],
      }}
      transition={{
        duration: 30,
        ease: "linear",
        repeat: Infinity
      }}
        className="flex gap-8  w-max"
      >
        {[...reels, ...reels].map((reel, index) => (
          <ReelCard
            key={index}
            video={reel.video}
            url={reel.url}
            index={index}
          />
        ))}
      </motion.div>
    </section>
  );
}