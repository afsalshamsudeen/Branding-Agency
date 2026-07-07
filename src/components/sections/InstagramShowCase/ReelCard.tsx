"use client";

import { motion } from "framer-motion";



interface Props {
  video: string;
  url: string;
  index:number
}
const rotation = [-7, 5, -3, 8, -6]

export default function ReelCard({ video, url, index }: Props) {
  return (
    <motion.a
    initial={{
      rotate: rotation[index % rotation.length]
    }}
      whileHover={{
        scale: 1.05,
        rotate: 0,
        zIndex:20
      }}
      transition={{
        duration: .35,
      }}
      href={url}
      target="_blank"
      className="relative shrink-0
      w-[250px]
      md:w-[340px]
      lg:w-[380px]
      aspect-[1/1.05]
      rounded-[28px]
      overflow-hidden
      border border-white/10
      group shadow-2xl"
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