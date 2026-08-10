"use client";

import React from "react";
import { Cpu } from "lucide-react";
import { Reveal, RevealItem } from "./Reveal";

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-10 md:py-12">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Footer Top Header */}
        <RevealItem className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-zinc-900 pb-8 mb-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-amber-500" />
            <span className="font-mono text-sm font-bold tracking-tight text-white">
              AIKI<span className="text-amber-500">TECH</span>
              <span className="text-zinc-500 font-light text-xs tracking-widest ml-1">LABS</span>
            </span>
          </a>

          {/* Quick links */}
          <div className="flex items-center gap-6 font-mono text-[10px] text-zinc-500">
            <a href="#services" className="hover:text-amber-500 transition-colors">{"// SERVICES"}</a>
            <a href="#techstack" className="hover:text-amber-500 transition-colors">{"// TECH STACK"}</a>
            <a href="#contact" className="hover:text-amber-500 transition-colors">{"// SECURE INTAKE"}</a>
          </div>
        </RevealItem>

        {/* Footer Bottom Metadata */}
        <RevealItem className="flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[9px] sm:text-[10px] text-zinc-555">
          <p>© {new Date().getFullYear()} AikiTech Labs Limited. All rights reserved. Registered in West Africa.</p>
          <div className="flex items-center gap-4">
            <span>REGION: LAGOS, NIGERIA / NG-01</span>
            <span className="text-zinc-800">|</span>
            <span>BUILD: 2026.07.12-SECURE</span>
          </div>
        </RevealItem>

      </Reveal>
    </footer>
  );
}
