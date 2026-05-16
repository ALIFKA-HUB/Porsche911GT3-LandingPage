"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sections = [
  {
    id: "engine",
    label: "POWERTRAIN",
    title: "The Heart: Boxer 6",
    desc: "A 4.0-liter naturally aspirated six-cylinder boxer engine. High-revving, unfiltered, and pure engineering excellence. Every revolution is a statement of intent.",
    specs: [
      { label: "Power", value: "502 HP" },
      { label: "Torque", value: "346 LB-FT" },
      { label: "Max RPM", value: "9000" }
    ],
  },
  {
    id: "aero",
    label: "AERODYNAMICS",
    title: "Swan Neck Aero",
    desc: "The swan-neck rear wing mounting provides a cleaner airflow over the underside of the wing, significantly increasing downforce for maximum cornering stability.",
    specs: [
      { label: "Downforce", value: "+60%" },
      { label: "Diffuser", value: "Adjustable" },
      { label: "Mode", value: "Track Only" }
    ],
  },
  {
    id: "cockpit",
    label: "INTERIOR",
    title: "Digital Cockpit",
    desc: "A track-focused interior that puts the driver at the center of the action. Pure racing ergonomics meet cutting-edge telemetry systems.",
    specs: [
      { label: "Display", value: "Track Screen" },
      { label: "Materials", value: "Race-Tex" },
      { label: "Interface", value: "GT Steering" }
    ],
  },
];

export default function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    sectionRefs.current.forEach((el, i) => {
      if (!el) return;

      // Camera Movement Event
      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        onEnter: () => {
          window.dispatchEvent(new CustomEvent("camera-move", { detail: { index: i + 1 } }));
        },
        onEnterBack: () => {
          window.dispatchEvent(new CustomEvent("camera-move", { detail: { index: i + 1 } }));
        },
      });

      // Card Content Animation
      const card = cardRefs.current[i];
      if (card) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 60%",
            toggleActions: "play none none reverse",
          }
        });

        tl.from(card, {
          y: 30,
          duration: 1,
          ease: "power3.out"
        })
        .from(card.querySelectorAll(".anim-item"), {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.5");
      }
    });

    // Background Parallax Glow
    gsap.to(".glow-point", {
      y: -100,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });

  }, []);

  return (
    <div ref={containerRef} className="relative z-10 overflow-hidden bg-bg-base">
      {/* Technical Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px" 
        }} />
      </div>

      {/* Dynamic Glows */}
      <div className="glow-point top-1/4 left-0 -translate-x-1/2" />
      <div className="glow-point top-3/4 right-0 translate-x-1/2" style={{ background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)" }} />

      {sections.map((section, i) => (
        <section
          key={section.id}
          ref={(el) => { sectionRefs.current[i] = el; }}
          className="min-h-screen w-full flex items-center justify-center px-6 py-24 md:px-16 md:py-32 lg:px-20 relative overflow-hidden"
        >
          {/* Cyberpunk HUD Background Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
            {/* Hexagonal Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle,var(--color-accent)_1px,transparent_1px)] bg-[size:40px_40px]" />
            <div className="absolute inset-0 opacity-[0.05]" style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='104' viewBox='0 0 60 104' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60 104V52L30 0L0 52v52h60zM30 104L0 52l30-52 30 52-30 52z' fill='none' stroke='%23E8190F' stroke-width='0.5'/%3E%3C/svg%3E")`,
              backgroundSize: '120px 208px'
            }} />

            {/* Rotating UI Gauges */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 opacity-[0.07] animate-[spin_20s_linear_infinite]">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-accent">
                <circle cx="50" cy="50" r="45" strokeDasharray="5,10" />
                <circle cx="50" cy="50" r="35" strokeDasharray="1,5" />
                <path d="M50 5 L50 15 M50 85 L50 95 M5 50 L15 50 M85 50 L95 50" strokeWidth="2" />
              </svg>
            </div>
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 opacity-[0.05] animate-[spin_30s_linear_infinite_reverse]">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-accent">
                <circle cx="50" cy="50" r="48" strokeDasharray="20,5" />
                <path d="M20 20 L80 80 M80 20 L20 80" strokeWidth="0.5" opacity="0.5" />
              </svg>
            </div>

            {/* Binary Data Streams */}
            <div className="absolute top-0 right-[15%] bottom-0 w-px bg-gradient-to-b from-transparent via-accent/20 to-transparent opacity-20" />
            <div className="absolute top-0 right-[16%] h-full flex flex-col font-technical text-[7px] text-accent/20 uppercase tracking-tighter leading-none select-none py-10">
              {Array.from({ length: 20 }).map((_, j) => (
                <span key={j} className="mb-4 animate-pulse" style={{ animationDelay: `${j * 0.5}s` }}>
                  {(i + j) % 2 === 0 ? '10110100' : '00101101'}
                </span>
              ))}
            </div>

            {/* Light Streaks / Connecting Nodes */}
            <svg className="absolute w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
              <defs>
                <filter id={`glow-${i}`}>
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <path 
                d={`M ${((i + 1) * 200) % 1000} 0 L ${(i * 300) % 1000} 1000`} 
                stroke="var(--color-accent)" 
                strokeWidth="0.5" 
                filter={`url(#glow-${i})`}
                className="lightning-line opacity-20"
              />
              <path 
                d={`M 0 ${(i * 250) % 1000} L 1000 ${((i + 2) * 150) % 1000}`} 
                stroke="var(--color-accent)" 
                strokeWidth="0.3" 
                className="lightning-line opacity-10"
              />
              {/* Node connection streaks */}
              <circle cx={(i * 300) % 1000} cy={(i * 400) % 1000} r="2" fill="var(--color-accent)" className="animate-ping" style={{ animationDuration: '3s' }} />
              <circle cx={(i * 700) % 1000} cy={(i * 200) % 1000} r="1.5" fill="var(--color-accent)" opacity="0.5" />
              <line x1={(i * 300) % 1000} y1={(i * 400) % 1000} x2={(i * 700) % 1000} y2={(i * 200) % 1000} stroke="var(--color-accent)" strokeWidth="0.2" opacity="0.1" strokeDasharray="4,4" />
            </svg>
          </div>

          <div 
            ref={(el) => { cardRefs.current[i] = el; }}
            className="glass tech-border w-full max-w-6xl mx-auto group rounded-[4rem] relative overflow-hidden min-h-[700px] flex flex-col z-50 opacity-100 bg-white/5 border-2 border-accent"
            style={{ padding: '100px 80px' }}
          >
            <div className="scanline" />
            
            {/* Inner Decorative Elements - Moved further in to avoid corners */}
            <div className="absolute top-16 right-16 flex flex-col items-end opacity-20 font-technical text-[10px] tracking-widest text-white uppercase pointer-events-none">
              <span>SYSTEM_CHECK // OK</span>
              <span>DATA_LINK // ACTIVE</span>
            </div>

            {/* Content Wrapper to ensure safe distance from corners */}
            <div className="relative z-10 flex flex-col gap-12">
              <div className="flex items-center gap-4 anim-item">
                <span className="w-12 h-[1px] bg-accent" />
                <p className="font-technical text-accent text-xs tracking-[0.4em] uppercase">
                  0{i + 1} // {section.label}
                </p>
              </div>

              <div className="space-y-8">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-monument text-white leading-[1.1] anim-item tracking-tight">
                  {section.title.split(" ").slice(0, -1).join(" ")}{" "}
                  <br className="hidden lg:block" />
                  <span className="text-accent">{section.title.split(" ").pop()}</span>
                </h2>

                <p className="narrative text-white/60 text-lg md:text-xl lg:text-2xl leading-relaxed max-w-2xl anim-item">
                  {section.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 mt-6 pt-12 border-t border-white/10 anim-item">
                {section.specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-3">
                    <p className="font-technical text-[10px] text-white/30 uppercase tracking-[0.2em]">{spec.label}</p>
                    <p className="font-monument text-lg md:text-2xl text-white">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Corner Decorative Element - Moved further in */}
            <div className="absolute bottom-16 right-16 opacity-40 group-hover:opacity-100 transition-all duration-700 transform group-hover:scale-110 pointer-events-none">
               <svg width="60" height="60" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 39H39V0" stroke="white" strokeWidth="0.5" strokeDasharray="2 2"/>
                  <circle cx="39" cy="39" r="2" fill="#E8190F">
                    <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                  </circle>
               </svg>
            </div>
          </div>
        </section>
      ))}

      {/* Final Call to Action Section */}
      <section className="h-screen w-full flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />
        <p className="font-technical text-white/30 mb-8 tracking-[1em] anim-item">CONTINUE THE LEGACY</p>
        <h2 className="text-6xl md:text-[10vw] font-monument text-white text-center leading-none anim-item">
          DRIVEN BY <br />
          <span className="text-stroke text-transparent">DREAMS</span>
        </h2>
        <div className="mt-16 anim-item">
          <button className="px-12 py-4 border border-white/20 hover:border-accent hover:text-accent transition-all duration-300 font-technical text-sm uppercase tracking-widest group relative overflow-hidden">
            <span className="relative z-10">Configure Yours</span>
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-0 opacity-10" />
          </button>
        </div>
      </section>

      <style jsx>{`
        .text-stroke {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
        }
        .lightning-line {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawLine 10s linear infinite;
        }
        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
