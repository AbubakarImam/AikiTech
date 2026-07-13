"use client";

import React, { useRef } from "react";
import { ScrollCanvas } from "./ScrollCanvas";
import { ChevronRight, ShieldCheck } from "lucide-react";

interface HeroProps {
  images: HTMLImageElement[];
}

export function Hero({ images }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={containerRef} 
      className="relative h-[140vh] sm:h-[180vh] md:h-[220vh] w-full bg-zinc-950"
    >
      {/* Sticky Inner Frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
        {/* Subtle Tech Grid Accent */}
        <div className="absolute inset-0 tech-grid-bg opacity-30 z-0 pointer-events-none" />
        
        {/* Ambient Amber Glow behind Canvas */}
        <div className="absolute top-1/2 left-1/2 md:left-3/4 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-amber-500/5 blur-[100px] md:blur-[130px] pointer-events-none z-0" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col md:flex-row items-center justify-between relative z-10 pt-20 pb-10 md:py-0">
          {/* Left Column: Typography Content */}
          <div className="w-full md:w-[48%] flex flex-col justify-center text-left order-2 md:order-1 mt-6 md:mt-0">
            {/* Monospace Tech Tag */}
            <div className="inline-flex mb-4">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 select-none">
                [01 // DIGITAL GROWTH SYSTEMS]
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-white tracking-tight leading-[1.1] mb-5">
              We build custom <br />
              <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent">
                web platforms
              </span> <br />
              that grow your business.
            </h1>

            {/* Subhead Description */}
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 max-w-lg font-light">
              From custom online ordering systems for local bakeries to secure management portals and office network installations, AikiTech Labs builds digital systems that automate your sales and scale operations.
            </p>

            {/* Interactive CTAs */}
            <div className="flex flex-row items-center gap-4 w-full">
              <a 
                href="#contact"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded bg-amber-500 px-5 sm:px-6 py-3 font-mono text-xs sm:text-sm font-bold text-zinc-950 hover:bg-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] active:bg-amber-600 transition-all duration-300 cursor-pointer"
              >
                <span>Start Your Project</span>
                <ChevronRight className="h-4 w-4" />
              </a>
              <a 
                href="#services"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded border border-zinc-800 bg-zinc-900/40 px-5 sm:px-6 py-3 font-mono text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-800/40 transition-all duration-300 cursor-pointer"
              >
                <span>Explore Services</span>
              </a>
            </div>
            
            {/* Status indicators */}
            <div className="mt-10 flex items-center gap-6 border-t border-zinc-900 pt-6 font-mono text-[9px] sm:text-[10px] text-zinc-500">
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>SUPPORT STATUS: ACTIVE</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-500/70" />
                <span>SECURE PAYMENTS ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Animating Motherboard Canvas */}
          <div className="w-full md:w-[48%] h-[35vh] md:h-[70vh] flex items-center justify-center order-1 md:order-2 relative mt-4 md:mt-0">
            {/* Bottom-fading vignette overlay for mobile views */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950 pointer-events-none z-10 md:hidden" />
            <ScrollCanvas images={images} containerRef={containerRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
