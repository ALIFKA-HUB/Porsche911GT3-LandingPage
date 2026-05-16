"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline();
    
    tl.from(".hero-title", {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out",
      delay: 2.8, // Wait for curtain loader
    })
    .from(".hero-subtitle", {
      opacity: 0,
      duration: 1,
    }, "-=0.8");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videoa/911-hero.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-base/80 via-transparent to-bg-base z-10" />
      <div className="absolute inset-0 backdrop-blur-[2px] z-[5]" />

      {/* Content */}
      <div className="relative z-20 text-center px-4">
        <p className="hero-subtitle font-technical text-accent text-sm tracking-[0.5em] mb-4 uppercase">
          Legendary DNA
        </p>
        <h1 className="hero-title text-[15vw] md:text-[12vw] font-monument leading-none tracking-tighter text-white drop-shadow-2xl">
          911 <span className="neon-text">GT3</span>
        </h1>
        <div className="hero-subtitle mt-8 flex flex-col items-center gap-6">
          <p className="narrative max-w-lg text-lg md:text-xl text-white/70">
            "Born in Flacht. Raised on the track. A testament to pure, unadulterated performance."
          </p>
          <div className="specs flex gap-8 text-[10px] tracking-[0.2em] text-white/40 uppercase">
            <span>502 HP</span>
            <span className="w-[1px] h-4 bg-white/20" />
            <span>9000 RPM</span>
            <span className="w-[1px] h-4 bg-white/20" />
            <span>3.2s 0-60</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce opacity-20">
        <div className="w-[1px] h-12 bg-white" />
      </div>

      <style jsx>{`
        .neon-text {
          color: #B3120A; /* Deeper, darker red */
          text-shadow: 0 0 15px rgba(179, 18, 10, 0.4),
                       0 0 30px rgba(179, 18, 10, 0.2);
          filter: brightness(1.05);
        }
      `}</style>
    </section>
  );
}
