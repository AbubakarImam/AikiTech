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

const FRAME_COUNT = 96;

// Built once at module scope — must stay referentially stable across renders
// so the preloader's effect (keyed on this array) doesn't restart mid-load.
const HERO_FRAME_URLS = Array.from({ length: FRAME_COUNT }, (_, i) => {
  const frameNum = String(i + 1).padStart(3, "0");
  return `/assets/motion-frames/frame-${frameNum}.webp`;
});

export default function Home() {
  // Renders immediately — no full-page gate. The hero's first ~12 frames
  // load eagerly; the rest stream in the background via the hook below.
  const { images } = useImagePreloader(HERO_FRAME_URLS);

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
