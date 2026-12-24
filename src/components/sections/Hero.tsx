"use client";

import SocialDock from "@/ui/Social Dock/SocialDock";
import { motion } from "framer-motion";
import { ArrowRight, Play, TrendingUp, Users, Target } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.92,
      filter: "blur(12px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const floatVariants = (delay: number) => ({
    animate: {
      y: [0, -12, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut" as const,
        delay,
      },
    },
  });

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden bg-[#000000]" id="home">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0" />

      {/* Floating Animated Gradient Background Blobs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-[#A3FF12]/8 blur-3xl animate-float-slow z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-[#A3FF12]/5 blur-3xl animate-float-medium z-0 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-60 h-60 rounded-full bg-zinc-700/10 blur-3xl animate-float-slow z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center flex flex-col items-center"
        >
          {/* Subtle Accent Pill */}
          {/* <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 mb-8 text-xs font-semibold text-zinc-300 tracking-wider uppercase bg-white/5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] animate-pulse" />
            Empowering Hyper-Growth Brands
          </motion.div> */}

          {/* Main Headline */}
          <motion.h1
            whileHover={{
              scale: 1.01,
            }}
            variants={itemVariants}
            className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tight max-w-5xl leading-[1.05] text-gradient mb-8"
          >
            We Architect{" "}
            <motion.span
              initial={{
                opacity: 0,
                scale: 0.8,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                delay: 0.9,
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-gradient-purple inline-block"
            >
              Hyper-Growth
            </motion.span>{" "}
            For Digital Brands
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-zinc-400 font-medium max-w-2xl leading-relaxed mb-12"
          >
            Brandloop is an award-winning digital marketing agency. We fuse
            data-driven performance strategies with world-class design to scale
            your brand to new heights.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 w-full sm:w-auto"
          >
          <SocialDock/>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-24 w-full sm:w-auto"
          >
            <a
              href="#contact"
              onClick={handleScrollToContact}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#A3FF12] text-black font-semibold text-base shadow-[0_0_30px_rgba(163,255,18,0.3)] hover:shadow-[0_0_40px_rgba(163,255,18,0.6)] hover:scale-105 hover:bg-[#b0ff2b] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Start Project
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#case-studies"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#111111] border border-[#A3FF12]/30 text-white font-semibold text-base hover:border-[#A3FF12]/80 hover:shadow-[0_0_15px_rgba(163,255,18,0.2)] hover:bg-[#A3FF12]/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Play size={16} fill="white" className="text-white" />
              Watch Showreel
            </a>
          </motion.div>

          {/* Interactive Mockup & Statistics Cards */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 100,
              filter: "blur(20px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              delay: 1.4,
              duration: 1.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative w-full max-w-5xl aspect-[16/9] rounded-2xl border border-white/10 bg-[#111111]/40 p-3 backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.8)]"
          >
            {/* Visual Screen Inner Glass */}
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#0A0A0A]/80 border border-white/5 flex flex-col justify-between p-6">
              {/* Fake UI Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="h-6 w-48 rounded bg-white/5 flex items-center justify-center text-[10px] text-zinc-500 font-mono">
                  brand-loop-performance-dashboard.io
                </div>
                <div className="w-6 h-6 rounded-full bg-white/5" />
              </div>

              {/* Fake Marketing Dashboard Chart visual */}
              <div className="flex-1 flex flex-col justify-end py-8 relative">
                {/* Simulated Chart Bars */}
                <div className="h-full w-full flex items-end gap-3 md:gap-4 px-4">
                  {[45, 60, 52, 78, 65, 85, 70, 95, 80, 110, 100, 125].map(
                    (val, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ height: 0 }}
                        animate={{ height: `${val}%` }}
                        transition={{
                          duration: 1.2,
                          delay: 0.8 + idx * 0.05,
                          ease: "easeOut",
                        }}
                        className={`flex-1 rounded-t-sm bg-gradient-to-t ${
                          idx === 11
                            ? "from-[#A3FF12] via-[#00FF87] to-white shadow-[0_0_15px_rgba(163,255,18,0.5)]"
                            : "from-zinc-800/30 to-[#A3FF12]/50"
                        }`}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Overlapping Statistics Card 1: average ROI */}
            <motion.div
              variants={floatVariants(0)}
              animate="animate"
              className="absolute -top-10 -left-6 md:-left-12 glass border border-white/10 rounded-2xl p-4 md:p-6 shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex items-center gap-4 max-w-[200px] md:max-w-[240px] text-left hover:border-[#A3FF12]/30 transition-colors"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#A3FF12]/10 border border-[#A3FF12]/20 text-[#A3FF12] flex items-center justify-center shrink-0">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-heading font-extrabold text-white">
                  320%
                </p>
                <p className="text-[10px] md:text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  Average ROI Increase
                </p>
              </div>
            </motion.div>

            {/* Overlapping Statistics Card 2: Ad Impressions */}
            <motion.div
              variants={floatVariants(0.4)}
              animate="animate"
              className="absolute top-1/2 -right-8 md:-right-16 glass border border-white/10 rounded-2xl p-4 md:p-6 shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex items-center gap-4 max-w-[200px] md:max-w-[240px] text-left hover:border-[#A3FF12]/30 transition-colors"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#A3FF12]/10 border border-[#A3FF12]/20 text-[#A3FF12] flex items-center justify-center shrink-0">
                <Users size={24} />
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-heading font-extrabold text-white">
                  150M+
                </p>
                <p className="text-[10px] md:text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  Audience Impression
                </p>
              </div>
            </motion.div>

            {/* Overlapping Statistics Card 3: Dashboard */}
            <motion.div
              variants={floatVariants(0.8)}
              animate="animate"
              className="absolute -bottom-8 left-1/4 glass border border-white/10 rounded-2xl p-4 md:p-6 shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex items-center gap-4 max-w-[220px] md:max-w-[260px] text-left hover:border-[#A3FF12]/30 transition-colors"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-zinc-800/30 border border-zinc-700/50 text-[#A3FF12] flex items-center justify-center shrink-0">
                <Target size={24} />
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-heading font-extrabold text-white">
                  24/7
                </p>
                <p className="text-[10px] md:text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  Real-time Marketing Data
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
