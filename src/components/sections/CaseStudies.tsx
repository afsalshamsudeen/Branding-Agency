"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface CaseStudyItem {
  id: number;
  category: string;
  title: string;
  stats: string;
  statsLabel: string;
  gradient: string;
  mockup: React.ReactNode;
}

export default function CaseStudies() {
  const caseStudies: CaseStudyItem[] = [
    {
      id: 1,
      category: "Growth & PPC Marketing",
      title: "How we scaled ApexFin to $12M ARR in 14 months",
      stats: "+320% ROI",
      statsLabel: "Ad Spend Yield",
      gradient: "from-[#A3FF12] to-zinc-600",
      mockup: (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0A0A0A] border border-white/5 rounded-t-xl overflow-hidden">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <div className="h-2 w-16 bg-white/10 rounded" />
            <div className="h-2 w-8 bg-[#A3FF12]/30 rounded" />
          </div>
          <div className="flex-1 flex items-end gap-2 pt-6">
            <div className="h-1/3 w-full bg-white/5 rounded-t" />
            <div className="h-1/2 w-full bg-white/5 rounded-t" />
            <div className="h-3/4 w-full bg-[#A3FF12]/30 rounded-t" />
            <div className="h-full w-full bg-[#A3FF12] rounded-t shadow-[0_0_15px_rgba(163,255,18,0.4)]" />
          </div>
        </div>
      ),
    },
    {
      id: 2,
      category: "Brand Strategy & CRO",
      title: "Omnichannel rebrand and web funnel for Aura Couture",
      stats: "12.4%",
      statsLabel: "Conversion Rate",
      gradient: "from-[#A3FF12] to-[#00FF87]",
      mockup: (
        <div className="w-full h-full flex flex-col gap-3 p-4 bg-[#0A0A0A] border border-white/5 rounded-t-xl overflow-hidden">
          <div className="flex gap-2">
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center font-bold text-xs text-white">A</div>
            <div className="flex-1 flex flex-col justify-center gap-2">
              <div className="h-2 w-20 bg-white/10 rounded" />
              <div className="h-2 w-12 bg-white/5 rounded" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="h-16 bg-white/5 rounded p-2 flex flex-col justify-between">
              <span className="text-[8px] text-zinc-500">Sales</span>
              <span className="text-xs font-bold text-white">$45,210</span>
            </div>
            <div className="h-16 bg-[#A3FF12]/15 border border-[#A3FF12]/20 rounded p-2 flex flex-col justify-between">
              <span className="text-[8px] text-[#A3FF12]">Growth</span>
              <span className="text-xs font-bold text-[#A3FF12]">+148%</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      category: "B2B Demand Generation",
      title: "Pipeline engineering for Cypher Security",
      stats: "3.2x",
      statsLabel: "Qualified MQLs",
      gradient: "from-white to-zinc-600",
      mockup: (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0A0A0A] border border-white/5 rounded-t-xl overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#A3FF12]" />
              <div className="h-2 w-14 bg-white/10 rounded" />
            </div>
            <div className="h-3 w-3 bg-white/10 rounded-full" />
          </div>
          <div className="flex flex-col gap-2 pt-4">
            <div className="h-3 w-full bg-white/5 rounded" />
            <div className="h-3 w-5/6 bg-white/5 rounded" />
            <div className="h-3 w-4/6 bg-zinc-800/30 border border-zinc-700/50 rounded" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="case-studies" className="py-32 bg-[#000000] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-20 max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold text-[#A3FF12] uppercase tracking-widest mb-3"
          >
            Case Studies
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gradient"
          >
            Proven results for high-growth brands
          </motion.h2>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((project, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              key={project.id}
              className="group glass rounded-3xl border border-white/10 hover:border-[#A3FF12]/20 hover:shadow-[0_0_20px_rgba(163,255,18,0.05)] transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              {/* Category, Title & Stats info */}
              <div className="p-8">
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                  {project.category}
                </p>
                <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-6 group-hover:text-[#A3FF12] transition-all duration-300">
                  {project.title}
                </h3>
                
                {/* Highlight Stats */}
                <div className="inline-flex flex-col border-t border-white/10 pt-4 w-full">
                  <span className="text-3xl font-heading font-black text-white">{project.stats}</span>
                  <span className="text-[10px] text-zinc-400 font-semibold tracking-wider uppercase mt-1">
                    {project.statsLabel}
                  </span>
                </div>
              </div>

              {/* Graphic Mockup Container with zoom hover */}
              <div className="relative mx-8 mt-4 h-48 rounded-t-xl bg-[#111111]/50 border-x border-t border-white/5 overflow-hidden flex items-end">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                <div className="w-full h-[90%] transform translate-y-2 group-hover:translate-y-0 group-hover:scale-105 transition-all duration-500">
                  {project.mockup}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
