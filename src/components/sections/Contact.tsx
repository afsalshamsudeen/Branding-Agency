"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "$5,000 - $10,000",
    message: "",
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const servicesList = ["SEO Strategy", "Performance Ads", "CRO Audit", "Brand Strategy", "Content Growth"];

  const handleToggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="py-32 bg-[#030303] relative overflow-hidden border-t border-white/5">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 right-1/10 w-80 h-80 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/10 left-1/10 w-80 h-80 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Heading and info */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-3"
            >
              Get in Touch
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gradient mb-8 leading-none"
            >
              Let's build something elite
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-zinc-400 font-medium mb-12 max-w-md leading-relaxed"
            >
              Ready to double your pipeline and drop your acquisition costs? Drop us a line. Our strategy leads will review your channels and compile a custom growth proposal.
            </motion.p>

            {/* Direct details */}
            <div className="flex flex-col gap-6 text-sm font-medium">
              <div>
                <p className="text-zinc-500 uppercase tracking-wider text-xs mb-1">Direct Line</p>
                <a href="mailto:growth@vortex-agency.com" className="text-white hover:text-indigo-400 transition-colors text-lg font-heading font-bold">
                  growth@vortex-agency.com
                </a>
              </div>
              <div>
                <p className="text-zinc-500 uppercase tracking-wider text-xs mb-1">Location</p>
                <p className="text-white text-base font-semibold">San Francisco, CA & Remote</p>
              </div>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
              className="glass p-8 md:p-12 rounded-3xl border border-white/10 relative"
            >
              {/* Glow border line on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500/5 to-purple-500/5 opacity-100 pointer-events-none" />

              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8 relative z-10">
                  {/* Inputs Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Your Name</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="py-3 bg-transparent border-b border-white/10 hover:border-white/20 focus:border-indigo-500 focus:outline-none text-white transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Your Email</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="py-3 bg-transparent border-b border-white/10 hover:border-white/20 focus:border-indigo-500 focus:outline-none text-white transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  {/* Input Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="company" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Company Name</label>
                      <input
                        id="company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="py-3 bg-transparent border-b border-white/10 hover:border-white/20 focus:border-indigo-500 focus:outline-none text-white transition-colors"
                        placeholder="Acme Inc"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="budget" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Monthly Marketing Budget</label>
                      <select
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="py-3 bg-[#0a0a0c] border-b border-white/10 focus:border-indigo-500 focus:outline-none text-white transition-colors cursor-pointer"
                      >
                        <option value="$5,000 - $10,000">$5,000 - $10,000 / mo</option>
                        <option value="$10,000 - $25,000">$10,000 - $25,000 / mo</option>
                        <option value="$25,000 - $50,000">$25,000 - $50,000 / mo</option>
                        <option value="$50,000+">$50,000+ / mo</option>
                      </select>
                    </div>
                  </div>

                  {/* Services chips */}
                  <div className="flex flex-col gap-3">
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Services Needed</span>
                    <div className="flex flex-wrap gap-2">
                      {servicesList.map((service) => {
                        const isSelected = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => handleToggleService(service)}
                            className={`px-4 py-2 rounded-full border text-xs font-semibold transition-all ${
                              isSelected
                                ? "bg-indigo-500 border-indigo-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                                : "bg-white/5 border-white/10 text-zinc-300 hover:border-white/20"
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Tell us about your project</label>
                    <textarea
                      id="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="py-3 bg-transparent border-b border-white/10 hover:border-white/20 focus:border-indigo-500 focus:outline-none text-white transition-colors resize-none"
                      placeholder="What is your current bottleneck?"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-white text-black font-semibold text-base hover:bg-zinc-200 transition-colors shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Submit Request
                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16 relative z-10"
                >
                  <CheckCircle size={64} className="text-indigo-400 mb-6 animate-bounce" />
                  <h3 className="font-heading font-bold text-2xl text-white mb-3">Request Received!</h3>
                  <p className="text-zinc-400 font-medium max-w-sm">
                    Thank you. Our scaling team is already researching your market. We'll be in touch within 24 hours.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
