"use client";

import React from "react";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Architecture } from "@/components/Architecture";
import { TechStack } from "@/components/TechStack";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Cpu } from "lucide-react";

export default function Home() {
  const frameCount = 300;
  
  // Dynamically build paths for assets: /assets/motion-frames/ezgif-frame-001.jpg -> 300.jpg
  const imageUrls = Array.from({ length: frameCount }, (_, i) => {
    const frameNum = String(i + 1).padStart(3, "0");
    return `/assets/motion-frames/ezgif-frame-${frameNum}.jpg`;
  });

  const { images, progress, loaded } = useImagePreloader(imageUrls);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 relative">
        {/* Ambient Grid overlay */}
        <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />
        
        {/* Glow Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-amber-500/10 blur-[80px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-sm w-full">
          {/* Spin Logo */}
          <div className="flex items-center gap-2 mb-8 select-none">
            <Cpu className="h-6 w-6 text-amber-500 animate-spin" />
            <span className="font-mono text-lg font-bold tracking-tight text-white">
              AIKI<span className="text-amber-500">TECH</span>
              <span className="text-zinc-550 font-light text-xs tracking-widest ml-1">LABS</span>
            </span>
          </div>

          {/* Loader Terminal */}
          <div className="w-full bg-zinc-900/50 border border-zinc-900 rounded-lg p-5 font-mono text-xs text-zinc-400 backdrop-blur-sm shadow-2xl">
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[9px] text-zinc-550 tracking-wider uppercase">// FRAME BUFFER PIPELINE</span>
              <span className="text-amber-500 font-semibold">{progress}%</span>
            </div>
            
            {/* Custom Progress Bar */}
            <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-900/80 mb-4">
              <div 
                className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 h-full rounded-full transition-all duration-150 ease-out shadow-[0_0_10px_rgba(245,158,11,0.3)]" 
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Micro Compilation Logging */}
            <div className="text-left text-[9px] text-zinc-500 space-y-1 border-t border-zinc-900/60 pt-3.5">
              <div>[$] preload_gateway_motherboard --parallel</div>
              <div>&gt; Frames loaded: {Math.floor((progress / 100) * frameCount)} / {frameCount}</div>
              <div>&gt; SSL/TLS check: COMPLIANT</div>
              {progress < 100 ? (
                <div className="text-amber-500/80 animate-pulse">&gt; BUFFERING DECONSTRUCTED CIRCUITS...</div>
              ) : (
                <div className="text-emerald-400 font-semibold">&gt; INSTANCE READY // BOOTING MATRIX</div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-white font-sans selection:bg-amber-500 selection:text-zinc-950 scroll-smooth">
      <Navbar />
      <main className="flex-grow">
        <Hero images={images} />
        <Services />
        <Architecture />
        <TechStack />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
