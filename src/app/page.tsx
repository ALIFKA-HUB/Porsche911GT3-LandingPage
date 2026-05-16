"use client";

import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import Scene3D from "@/components/Scene3D";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial camera position trigger
    ScrollTrigger.create({
      trigger: "main",
      start: "top top",
      onEnter: () => {
        window.dispatchEvent(new CustomEvent("camera-move", { detail: { index: 0 } }));
      },
      onEnterBack: () => {
        window.dispatchEvent(new CustomEvent("camera-move", { detail: { index: 0 } }));
      }
    });
  }, []);

  return (
    <main className="relative bg-bg-base min-h-screen">
      <Scene3D />
      <HeroSection />
      <FeaturesSection />
      
      {/* Footer Branding */}
      <footer className="relative z-20 py-20 px-10 border-t border-white/5 flex flex-col items-center text-center gap-6">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-4xl font-monument text-white">PORSCHE</h1>
          <p className="narrative text-white/40 max-w-md italic">
            &quot;We build the sports cars of the future. With the soul of the past.&quot;
          </p>
        </div>
        <div className="flex gap-10 font-technical text-[10px] tracking-widest text-white/30 uppercase">
          <a href="#" className="hover:text-accent transition-colors">Configurator</a>
          <a href="#" className="hover:text-accent transition-colors">Motorsport</a>
          <a href="#" className="hover:text-accent transition-colors">Heritage</a>
        </div>
      </footer>
    </main>
  );
}
