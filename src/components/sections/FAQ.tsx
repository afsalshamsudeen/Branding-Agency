"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "What channels and services do you specialize in?",
      answer: "We specialize in end-to-end performance scaling: technical and strategic SEO, paid search/social advertising (Google, Meta, TikTok, LinkedIn), landing page conversion rate optimization (CRO), brand identity strategy, and performance copywriting.",
    },
    {
      id: 2,
      question: "How long does it take to see tangible results?",
      answer: "Paid advertising (PPC) and conversion optimization (CRO) campaigns typically yield measurable data and pipeline attribution within the first 14 days. Comprehensive organic authority building and technical SEO strategies generally scale in 3 to 6 months.",
    },
    {
      id: 3,
      question: "Do you partner with early-stage startups?",
      answer: "Yes, we work with select early-stage, VC-backed startups that have established product-market fit and are looking to build out scalable demand-generation channels and proper attribution tracking from day one.",
    },
    {
      id: 4,
      question: "How do you handle conversion tracking and attribution?",
      answer: "We deploy custom analytics integrations, Server-Side tracking via Google Tag Manager, and multi-touch marketing dashboards. This minimizes data loss from ad-blockers and privacy regulations, providing precise pipeline metrics.",
    },
    {
      id: 5,
      question: "What does a typical engagement and pricing look like?",
      answer: "Our engagements typically operate on a monthly retainer basis with performance incentives, tailored to the project complexity. Minimum engagements start with a clear discovery and setup sprint, followed by ongoing optimization.",
    },
  ];

  return (
    <section id="faq" className="py-32 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-3"
          >
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gradient"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl glass border border-white/10 overflow-hidden transition-all duration-300 hover:border-white/15"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full py-6 px-8 flex items-center justify-between text-left font-heading font-bold text-lg md:text-xl text-white hover:text-indigo-400 transition-colors"
                >
                  {faq.question}
                  <span className="ml-4 shrink-0 p-1 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-white">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-6 text-zinc-400 text-sm md:text-base font-medium leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
