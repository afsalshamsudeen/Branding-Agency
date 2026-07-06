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
                  { text: "Building", direction: "right" },
                  { text: "Brands", direction: "left" , accent: true},
                  { text: "That", direction: "right" },
                  { text: "Inspire", direction: "left", accent: true },
                  { text: "Trust", direction: "right" },
                  { text: "Growth", direction: "left" ,accent: true },
                  { text: "Loyalty", direction: "right" },
                ]}
              />
    
              <TrustedBy />
              <Services />
      
              <AgencyStatement
                align="center"
                words={[
                   { text: "Create", direction: "right" },
                  { text: "Better", direction: "left" , accent: true},
                  { text: "Stories", direction: "right" },
                  { text: "Build", direction: "left", accent: true },
                  { text: "Stronger", direction: "right" },
                  { text: "Brands", direction: "left" ,accent: true },
                  { text: "Win Bigger", direction: "right" },
                ]}
              />
              <InstagramShowcase/>
              <WhyChooseUs />
              <CaseStudies />
      
              <AgencyStatement
                align="center"
                words={[
                   { text: "Creating", direction: "right" },
                  { text: "Marketing", direction: "left" , accent: true},
                  { text: "That", direction: "right" },
                  { text: "Moves", direction: "left", accent: true },
                  { text: "People AND", direction: "right" },
                  { text: "Businesses", direction: "left" ,accent: true },
                  { text: "Forward", direction: "right" },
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
