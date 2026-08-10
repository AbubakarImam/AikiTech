"use client";

import React from "react";
import { Cpu, Lock, Zap, RefreshCw } from "lucide-react";
import { Reveal, RevealItem } from "./Reveal";

export function Architecture() {
  const pillars = [
    {
      title: "Resilient Architecture",
      description: "We configure components to work independently. If one part of your system has an error, the rest of your website keeps running, preventing crashes.",
      icon: Cpu
    },
    {
      title: "Government & Data Security",
      description: "We design databases and security layers to protect customer information in accordance with NITDA data privacy and NDPA guidelines.",
      icon: Lock
    },
    {
      title: "Instant Load Speeds",
      description: "We load common website paths directly in-cache. This speeds up your pages so that customer cart checkouts are completed in milliseconds.",
      icon: Zap
    },
    {
      title: "99.9% Online Uptime",
      description: "Our server networks automatically monitor system health, routing traffic away from failing servers to keep your store open 24/7.",
      icon: RefreshCw
    }
  ];

  return (
    <section
      id="architecture"
      className="relative py-16 md:py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <Reveal className="text-center mb-16">
          <RevealItem className="inline-flex mb-4">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 select-none">
              How We Work
            </span>
          </RevealItem>
          <RevealItem>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How We Build Web Systems
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 text-zinc-400 font-light text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
              We follow strict engineering principles to make sure your custom website or network installation is fast, safe, and stays online.
            </p>
          </RevealItem>
        </Reveal>

        {/* Pillars Grid */}
        <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <RevealItem
                key={pillar.title}
                className="border-l border-zinc-900 hover:border-amber-500/40 pl-6 py-2 transition-colors duration-300 group"
              >
                <div className="p-2 rounded bg-zinc-900/40 border border-zinc-900 text-zinc-550 group-hover:text-amber-500 group-hover:border-zinc-800 transition-colors inline-block mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-zinc-400 font-light text-xs leading-relaxed">
                  {pillar.description}
                </p>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
