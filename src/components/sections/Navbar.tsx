"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Image from "next/image";
import Logo from "@/assets/brandlooplogo.png"
interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 group"
          >
            {/* <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#A3FF12] to-zinc-600 flex items-center justify-center font-heading font-extrabold text-black text-sm shadow-[0_0_15px_rgba(163,255,18,0.4)]">
              B
            </span> */}
            <Image src={Logo} alt="brandloop logo" className="size-10 object-contain"/>
            <span className="font-heading font-bold text-xl tracking-tight text-white group-hover:text-[#A3FF12] transition-all duration-300">
              Brand Loop
            </span>
          </a>

          {/* Desktop Nav Links - Premium Capsule */}
          <div
            className="
  hidden md:flex
  items-center
  gap-1

  px-3
  py-2

  rounded-full
  relative
  overflow-hidden

  bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_100%)]

  backdrop-blur-3xl

  border border-white/15

  shadow-[0_8px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]
"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="
        relative

        px-5
        py-2.5

        rounded-full

        text-sm
        font-medium

        text-zinc-400

        transition-all
        duration-300

        hover:text-white
        hover:bg-white/5

        group
      "
              >
                {link.label}

                <span
                  className="
          absolute
          left-1/2
          -bottom-1

          h-[2px]
          w-0

          -translate-x-1/2

          bg-[#A3FF12]

          transition-all
          duration-300

          group-hover:w-6
        "
                />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A3FF12] text-black font-semibold text-sm hover:shadow-[0_0_15px_rgba(163,255,18,0.4)] hover:bg-[#b0ff2b] transition-all duration-300 group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Let's Talk
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden pt-24 px-6 bg-[#000000]/98 backdrop-blur-lg flex flex-col justify-between pb-12"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-heading font-semibold text-2xl text-zinc-300 hover:text-white"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4 border-t border-white/10 pt-8"
            >
              <p className="text-zinc-500 text-sm">Have a project in mind?</p>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="w-full py-4 rounded-xl bg-[#A3FF12] text-center font-semibold text-black text-base hover:shadow-[0_0_20px_rgba(163,255,18,0.4)] hover:bg-[#b0ff2b] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight size={18} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
