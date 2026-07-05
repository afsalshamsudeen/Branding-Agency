"use client";
import { useEffect, useState } from "react";
import SplashScreen from "@/components/sections/SplashScreen";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CaseStudies from "@/components/sections/CaseStudies";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import AgencyStatement from "@/components/sections/AgencyStatement";
import InstagramShowcase from "@/components/sections/InstagramShowCase/InstagramShowcase";



export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true);

useEffect(() => {
  setMounted(true);

  if (sessionStorage.getItem("brandloop-loader")) {
    setLoading(false);
  }
}, []);

if (!mounted) return null;

return (
  <>
    {loading && (
      <SplashScreen
        onFinish={() => {
          sessionStorage.setItem("brandloop-loader", "true");
          setLoading(false);
        }}
      />
    )}

    {!loading && (
      <> 
          <div className="min-h-screen bg-[#030303] text-white">
            <Navbar />
            <main>
              <Hero />
      
              <AgencyStatement
                align="alternate"
                words={[
                  { text: "CREATIVE", direction: "right" },
                  { text: "AGENCY", direction: "left" },
                  { text: "FOR", direction: "right" },
                  { text: "VISUAL", direction: "left", accent: true },
                  { text: "BRANDS", direction: "right" },
                  { text: "& PRODUCTS", direction: "left", accent: true },
                ]}
              />
      
              <TrustedBy />
              <Services />
      
              <AgencyStatement
                align="center"
                words={[
                  { text: "BUILT FOR", direction: "right", distance: 700 },
                  { text: "SCALE", direction: "left", accent: true, distance: 700 },
                  { text: "NOT TO", direction: "right", distance: 700 },
                  {
                    text: "EXCUSES",
                    direction: "left",
                    accent: true,
                    distance: 700,
                  },
                ]}
              />
              <InstagramShowcase/>
              <WhyChooseUs />
              <CaseStudies />
      
              <AgencyStatement
                align="center"
                words={[
                  { text: "STRATEGY", direction: "right", distance: 800 },
                  { text: "MEETS", direction: "left", distance: 800 },
                  {
                    text: "EXECUTION",
                    direction: "right",
                    accent: true,
                    distance: 800,
                  },
                  { text: "AND", direction: "left", accent: true, distance: 800 },
                  {
                    text: "PERFECTION",
                    direction: "right",
                    accent: true,
                    distance: 800,
                  },
                ]}
              />
      
              <Process />
              <Testimonials />
              <FAQ />
              <Contact />
            </main>
            <Footer />
          </div>
        
      </>
    )}
  </>
);
}
