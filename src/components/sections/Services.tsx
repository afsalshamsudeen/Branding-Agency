"use client";

import { motion } from "framer-motion";
import { Search, Megaphone, Share2, Compass, FileText, BarChart3, ArrowUpRight } from "lucide-react";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
  color: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      id: 1,
      title: "Search Engine Optimization",
      description: "Dominating search rankings with content strategy, technical optimization, and high-quality authority building.",
      icon: <Search className="w-6 h-6" />,
      tags: ["Keyword Strategy", "Technical SEO", "Link Acquisition"],
      color: "from-[#A3FF12] to-zinc-500",
    },
    {
      id: 2,
      title: "Performance Ads & PPC",
      description: "Hyper-targeted paid media acquisition driving measurable ROI across Google, Meta, LinkedIn, and TikTok.",
      icon: <Megaphone className="w-6 h-6" />,
      tags: ["Paid Search", "Social Retargeting", "Ad Creative"],
      color: "from-[#00FF87] to-zinc-500",
    },
    {
      id: 3,
      title: "Social Media Strategy",
      description: "Cultivating engaged brand communities and viral content distribution across premium channels.",
      icon: <Share2 className="w-6 h-6" />,
      tags: ["Community Growth", "Content Creation", "Influencer Relations"],
      color: "from-[#A3FF12] to-[#00FF87]",
    },
    {
      id: 4,
      title: "Brand Strategy & Identity",
      description: "Creating premium visual designs, compelling brand messages, and market positioning that command attention.",
      icon: <Compass className="w-6 h-6" />,
      tags: ["Visual Identity", "Positioning", "Design Systems"],
      color: "from-white to-zinc-500",
    },
    {
      id: 5,
      title: "Content & Copywriting",
      description: "High-conversion copy, newsletters, and whitepapers that tell stories, build trust, and convert leads.",
      icon: <FileText className="w-6 h-6" />,
      tags: ["Editorial", "Sales Copy", "Email Flows"],
      color: "from-[#A3FF12] to-emerald-400",
    },
    {
      id: 6,
      title: "Conversion Optimization",
      description: "A/B testing, user journey mapping, and conversion audits that maximize your customer lifetime value.",
      icon: <BarChart3 className="w-6 h-6" />,
      tags: ["A/B Testing", "Funnel Mapping", "Analytics"],
      color: "from-white to-zinc-400",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="services" className="py-32 bg-[#000000] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#A3FF12]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold text-[#A3FF12] uppercase tracking-widest mb-3"
            >
              Our Expertise
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gradient"
            >
              We drive hyper-scalable performance marketing
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="shrink-0"
          >
            <p className="text-zinc-400 font-medium max-w-sm">
              We replace guesswork with engineering. Our comprehensive solutions are tailored to unlock exponential growth channels.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative rounded-2xl glass p-8 hover:border-[#A3FF12]/20 hover:shadow-[0_0_20px_rgba(163,255,18,0.05)] transition-all cursor-pointer flex flex-col justify-between h-[360px]"
            >
              {/* Outer Border Glow Effect on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#A3FF12]/5 to-[#A3FF12]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Header Icon + Arrow */}
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${service.color} p-[1px]`}>
                    <div className="w-full h-full rounded-[11px] bg-[#111111] flex items-center justify-center text-white">
                      {service.icon}
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-zinc-500 group-hover:text-[#A3FF12] group-hover:border-[#A3FF12]/30 group-hover:bg-[#A3FF12]/10 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#A3FF12] group-hover:to-[#00FF87] transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">
                  {service.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 relative z-10">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold text-zinc-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5 group-hover:border-white/10 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
