"use client";

import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import footerLogo from "@/assets/brandlooplogo.png"
import Image from "next/image";
export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-20 relative overflow-hidden">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293703_1px,transparent_1px),linear-gradient(to_bottom,#1f293703_1px,transparent_1px)] bg-[size:4rem_4rem] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo & Info column */}
          <div className="flex flex-col gap-6">
            <a href="#" onClick={handleScrollToTop} className="flex items-center gap-2 group">
              {/* <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center font-heading font-extrabold text-white text-sm shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                B
              </span> */}
              <Image src={footerLogo} alt="brandloop logo" className="size-10 object-contain"/>
              <span className="font-heading font-bold text-xl tracking-tight text-white group-hover:text-indigo-400 transition-colors duration-300">
                Brand Loop
              </span>
            </a>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed max-w-xs">
              Scaling digital brands through high-attribution performance marketing and premium interactive engineering.
            </p>
            {/* Socials */}
            <div className="flex gap-4 items-center">
              <a href="#" className="p-2 rounded-full border border-white/10 bg-white/5 text-zinc-400 hover:text-white hover:border-white/20 transition-all">
                <Twitter size={16} />
              </a>
              <a href="#" className="p-2 rounded-full border border-white/10 bg-white/5 text-zinc-400 hover:text-white hover:border-white/20 transition-all">
                <Linkedin size={16} />
              </a>
              <a href="#" className="p-2 rounded-full border border-white/10 bg-white/5 text-zinc-400 hover:text-white hover:border-white/20 transition-all">
                <Github size={16} />
              </a>
            </div>
          </div>

          {/* Links Column 1: Services */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-6">Services</h4>
            <div className="flex flex-col gap-3 text-sm font-medium text-zinc-400">
              <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-white transition-colors">Search Engine Optimization</a>
              <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-white transition-colors">Performance PPC Ads</a>
              <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-white transition-colors">Social Strategy</a>
              <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-white transition-colors">Brand Identity Design</a>
            </div>
          </div>

          {/* Links Column 2: Agency */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-6">Agency</h4>
            <div className="flex flex-col gap-3 text-sm font-medium text-zinc-400">
              <a href="#why-us" onClick={(e) => handleLinkClick(e, "#why-us")} className="hover:text-white transition-colors">Why Choose Us</a>
              <a href="#case-studies" onClick={(e) => handleLinkClick(e, "#case-studies")} className="hover:text-white transition-colors">Case Studies</a>
              <a href="#process" onClick={(e) => handleLinkClick(e, "#process")} className="hover:text-white transition-colors">Blueprint Process</a>
              <a href="#testimonials" onClick={(e) => handleLinkClick(e, "#testimonials")} className="hover:text-white transition-colors">Success Stories</a>
            </div>
          </div>

          {/* Column 3: Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-2">Subscribe</h4>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed">
              Get our monthly breakdown of marketing and landing page strategies.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center mt-2">
              <input
                type="email"
                required
                className="w-full py-3 pl-4 pr-12 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-indigo-500 text-white text-xs font-semibold"
                placeholder="enter email..."
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1.5 p-2 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom footer credit */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-zinc-600">
          <p>© {new Date().getFullYear()} Brand Loop LLC. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
