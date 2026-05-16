"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if video and 3D assets are loaded (simplified for now)
    const handleLoad = () => {
      const tl = gsap.timeline({
        onComplete: () => setIsLoading(false),
      });

      tl.to(".curtain-panel", {
        y: "-100%",
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.inOut",
      });
      
      tl.to(".loading-text", {
        opacity: 0,
        duration: 0.5,
      }, "<");
    };

    // Simulate loading for demo if events aren't firing
    const timeout = setTimeout(handleLoad, 2500);

    // In a real app, we would listen to window.onload or specific asset events
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(timeout);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex pointer-events-none">
      <div className="curtain-panel absolute inset-0 bg-bg-base pointer-events-auto flex items-center justify-center">
        <div className="loading-text flex flex-col items-center gap-4">
          <h1 className="text-4xl md:text-6xl font-monument tracking-tighter text-white">
            PORSCHE
          </h1>
          <div className="w-48 h-[1px] bg-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-accent w-full origin-left animate-loading-bar"></div>
          </div>
          <p className="font-technical text-xs text-white/40 uppercase tracking-[0.3em]">
            Initializing GT3 DNA
          </p>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes loading-bar {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
        .animate-loading-bar {
          animation: loading-bar 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
