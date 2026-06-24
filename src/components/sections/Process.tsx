"use client";

import { motion } from "framer-motion";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export default function Process() {
  const steps: ProcessStep[] = [
    {
      number: "01",
      title: "Discovery & Deep Audit",
      description: "We analyze your tracking infrastructure, audience profiles, and competitors to map out initial growth leakage points.",
    },
    {
      number: "02",
      title: "Strategic Growth Roadmap",
      description: "We construct a bespoke media planning and messaging blueprint, outlining specific channels and budget allocation projections.",
    },
    {
      number: "03",
      title: "Creative & Engineering",
      description: "Our design and development studio crafts high-conversion landing pages, ad hooks, and system integrations.",
    },
    {
      number: "04",
      title: "Launch & Hard Testing",
      description: "Campaigns and web flows go live. We deploy testing schemas across audiences to determine early creative and hook winners.",
    },
    {
      number: "05",
      title: "Scale & LTV Optimization",
      description: "We double down on high-performing assets, optimize retention loops, and build predictive modeling for future quarters.",
    },
  ];

  return (
    <section id="process" className="py-32 bg-[#0A0A0A] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold text-[#A3FF12] uppercase tracking-widest mb-3"
          >
            How We Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gradient"
          >
            Our Scale Blueprint
          </motion.h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line for desktop */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 z-0" />

          <div className="flex flex-col gap-16">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.number}
                  className={`flex flex-col md:flex-row relative z-10 items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Outer Node Dot */}
                  <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-[#000000] border-2 border-[#A3FF12] -translate-x-1/2 flex items-center justify-center z-20 top-2 md:top-6 shadow-[0_0_10px_rgba(163,255,18,0.5)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Content Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? "md:pr-16 text-left md:text-right" : "md:pl-16 text-left"
                    }`}
                  >
                    <div className="inline-block font-heading font-black text-6xl md:text-7xl bg-gradient-to-tr from-zinc-700 to-zinc-900 bg-clip-text text-transparent opacity-40 select-none mb-3">
                      {step.number}
                    </div>
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-zinc-400 text-sm md:text-base font-medium leading-relaxed max-w-md mx-auto md:mx-0">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
