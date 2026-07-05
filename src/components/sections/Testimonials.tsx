"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

interface TestimonialItem {
  id: number;
  text: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

export default function Testimonials() {
  const testimonials: TestimonialItem[] = [
    {
      id: 1,
      text: "Brandloop completely overhauled our paid acquisition framework. Our CAC dropped 42% in under two months while our media budget doubled. Their attribution dashboards are clean and precise.",
      author: "Marcus Vance",
      role: "VP of Growth",
      company: "ApexFin SaaS",
      rating: 5,
    },
    {
      id: 2,
      text: "Their creative studio operates at an elite level. The conversion landing pages and ad hooks they designed outperform our internal teams by 2x. Design quality is immaculate.",
      author: "Helena Rostova",
      role: "Head of Marketing",
      company: "Aura Couture",
      rating: 5,
    },
    {
      id: 3,
      text: "Working with Brandloop is like hiring an engineering team for growth. They don't report vanity metrics; they report net-new pipeline numbers. Extremely professional team.",
      author: "Sarah Jenkins",
      role: "Founder",
      company: "Cypher Security",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-32 bg-[#000000] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold text-[#A3FF12] uppercase tracking-widest mb-3"
          >
            Success Stories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gradient"
          >
            What our partners say
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] as const }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              key={test.id}
              className="glass p-8 rounded-2xl border border-white/10 hover:border-[#A3FF12]/30 hover:shadow-[0_0_20px_rgba(163,255,18,0.05)] transition-all flex flex-col justify-between relative group cursor-pointer"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-6 right-8 text-white/5 group-hover:text-[#A3FF12]/10 transition-colors">
                <Quote size={40} fill="currentColor" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-zinc-300 text-sm md:text-base font-medium leading-relaxed mb-8 relative z-10">
                  "{test.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-white/5 pt-6 flex items-center gap-3">
                {/* Placeholder Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#A3FF12] to-zinc-600 flex items-center justify-center font-bold text-black text-xs shadow-md">
                  {test.author[0]}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-sm">{test.author}</h4>
                  <p className="text-zinc-500 text-xs font-semibold">
                    {test.role}, <span className="text-zinc-400">{test.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
