"use client";

import { motion } from "framer-motion";



interface Props {
  video: string;
  url: string;
}

export default function ReelCard({ video, url }: Props) {
  return (
    <motion.a
      whileHover={{
        scale: 1.05,
        rotate: 0,
      }}
      transition={{
        duration: .35,
      }}
      href={url}
      target="_blank"
      className="relative shrink-0
      w-[230px]
      md:w-[280px]
      aspect-[9/16]
      rounded-3xl
      overflow-hidden
      border border-white/10
      group"
    >
      <video
        src={video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
    </motion.a>
  );
}