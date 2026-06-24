"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, Award } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
}

function Counter({ value, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 1.5; // seconds
      const totalMs = duration * 1000;
      const startTime = performance.now();

      const animateCount = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / totalMs, 1);
        const eased = progress * (2 - progress); // Ease out quad
        setCount(Math.floor(eased * (end - start) + start));

        if (progress < 1) {
          requestAnimationFrame(animateCount);
        }
      };

      requestAnimationFrame(animateCount);
    }
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Zap className="text-[#A3FF12] w-5 h-5" />,
      title: "Hyper-Velocity Execution",
      description: "We ship assets and campaigns 3x faster using modern tech workflows, avoiding agency bureaucracy.",
    },
    {
      icon: <ShieldCheck className="text-[#A3FF12] w-5 h-5" />,
      title: "Data Attribution Integrity",
      description: "No vanity metrics. We provide multi-touch attribution dashboards so you see every dollar returned.",
    },
    {
      icon: <Award className="text-[#A3FF12] w-5 h-5" />,
      title: "World-Class Creative Studio",
      description: "High-end visual communication that makes your brand stand out in saturated digital spaces.",
    },
  ];

  return (
    <section id="why-us" className="py-32 bg-[#0A0A0A] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Heading and copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold text-[#A3FF12] uppercase tracking-widest mb-3"
            >
              Why Vortex
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gradient mb-8 leading-tight"
            >
              Engineered to outperform legacy agencies
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-zinc-400 font-medium mb-12 max-w-xl leading-relaxed"
            >
              Legacy agencies charge premium fees for slow execution. We combine automated analytics pipelines, custom conversion funnels, and high-conversion creative to achieve scale in days, not quarters.
            </motion.p>

            {/* Feature List */}
            <div className="flex flex-col gap-8">
              {features.map((feat, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  key={feat.title}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    {feat.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-lg mb-1">{feat.title}</h3>
                    <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-md">{feat.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Statistics grid */}
          <div className="grid grid-cols-2 gap-6 relative">
            {/* Glowing Accent Blobs behind Stats */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#A3FF12]/5 blur-[80px] pointer-events-none" />

            {/* Stat Card 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-center text-center h-[200px]"
            >
              <h3 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-2">
                <Counter value={98} suffix="%" />
              </h3>
              <p className="text-zinc-400 font-semibold tracking-wider text-xs uppercase">Client Retention Rate</p>
            </motion.div>

            {/* Stat Card 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-center text-center h-[200px] mt-6"
            >
              <h3 className="font-heading font-extrabold text-4xl md:text-5xl text-gradient-purple mb-2">
                <Counter value={12} suffix="x" />
              </h3>
              <p className="text-zinc-400 font-semibold tracking-wider text-xs uppercase">Average LTV Multiple</p>
            </motion.div>

            {/* Stat Card 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-center text-center h-[200px] -mt-6"
            >
              <h3 className="font-heading font-extrabold text-4xl md:text-5xl text-gradient-purple mb-2">
                <Counter value={45} suffix="M+" />
              </h3>
              <p className="text-zinc-400 font-semibold tracking-wider text-xs uppercase">Revenue Managed</p>
            </motion.div>

            {/* Stat Card 4 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-center text-center h-[200px]"
            >
              <h3 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-2">
                <Counter value={4} suffix="x" />
              </h3>
              <p className="text-zinc-400 font-semibold tracking-wider text-xs uppercase">Speed to Launch Campaign</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
