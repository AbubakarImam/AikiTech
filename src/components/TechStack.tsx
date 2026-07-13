"use client";

import React, { useState } from "react";
import { Cpu, Terminal, Layers, Activity, Cloud, Database, Send, Workflow, Lock, Layout, Palette, Cable, Share2 } from "lucide-react";

type TechItem = {
  name: string;
  badge: string;
  description: string;
  metric: string;
  icon: React.ComponentType<{ className?: string }>;
};

type Category = "backend" | "frontend" | "automation" | "infrastructure";

export function TechStack() {
  const [activeTab, setActiveTab] = useState<Category>("backend");

  const backendTech: TechItem[] = [
    {
      name: ".NET Core",
      badge: "v8.0 / v9.0 Core",
      description: "Our core execution engine choice for building ultra-fast, robust, cross-platform enterprise web APIs.",
      metric: "Latency: <1.8ms avg",
      icon: Cpu
    },
    {
      name: "C#",
      badge: "Language v12",
      description: "Stark type-safety, advanced concurrency APIs, and compile-time checks.",
      metric: "Native AOT Ready",
      icon: Terminal
    },
    {
      name: "Node.js",
      badge: "JS Runtime",
      description: "Asynchronous, event-driven JavaScript runtime designed to build fast, scalable network applications.",
      metric: "I/O: Non-blocking",
      icon: Share2
    },
    {
      name: "Ocelot",
      badge: "API Gateway",
      description: "Handles load balancing, routing configurations, claim-based authentication, and request mediation.",
      metric: "Proxy Speed: Sub-ms",
      icon: Layers
    }
  ];

  const frontendTech: TechItem[] = [
    {
      name: "Next.js",
      badge: "React Framework",
      description: "Powers our high-performance e-commerce platforms, real estate sites, and digital portals with SSR & RSC.",
      metric: "Lighthouse: 95+ Score",
      icon: Layout
    },
    {
      name: "React",
      badge: "UI Library",
      description: "Used to develop rich, stateful client dashboards, electronic medical records (EMR) screens, and school portals.",
      metric: "Virtual DOM Enabled",
      icon: Cpu
    },
    {
      name: "Tailwind CSS",
      badge: "Styling Engine",
      description: "Allows us to build premium, fully-responsive layouts matching custom corporate design aesthetics.",
      metric: "CSS: Highly Optimized",
      icon: Palette
    },
    {
      name: "Graphic Design / UI UX",
      badge: "Branding & Mocks",
      description: "Figma vector styling, professional corporate design portfolios, and branding guidelines for government and business clients.",
      metric: "Standard: Premium Figma",
      icon: Palette
    }
  ];

  const automationTech: TechItem[] = [
    {
      name: "n8n",
      badge: "Workflow Node",
      description: "Self-hosted node automation pipeline used to automate operations, databases, and client emails.",
      metric: "Tasks: 100% Automated",
      icon: Workflow
    },
    {
      name: "Zapier",
      badge: "Cloud Connect",
      description: "Integrates disparate business web services to trigger instant actions and API events.",
      metric: "Bridges: Out-of-the-box",
      icon: Share2
    },
    {
      name: "Docker",
      badge: "Containers",
      description: "Packages application layers to guarantee identical execution in dev, staging, and production environments.",
      metric: "Deployment: Containerized",
      icon: Layers
    },
    {
      name: "GitHub Actions",
      badge: "CI/CD Pipeline",
      description: "Runs static code checks, automated tests, and Docker compiles on Git push repository operations.",
      metric: "CI/CD: Fully Automated",
      icon: Workflow
    }
  ];

  const infrastructureTech: TechItem[] = [
    {
      name: "Azure",
      badge: "Enterprise Cloud",
      description: "Primary cloud provider hosting our microservice clusters, storage, and key management systems.",
      metric: "Availability: 99.999%",
      icon: Cloud
    },
    {
      name: "Cisco & Ubiquiti",
      badge: "Physical Network",
      description: "Structural ethernet/fiber cabling, network switch deployment, and routers for offices and buildings.",
      metric: "Speeds: up to 10Gbps",
      icon: Cable
    },
    {
      name: "Redis",
      badge: "In-Memory Cache",
      description: "Distributed cache layer to store route paths and active tokens, reducing DB query burdens.",
      metric: "Read Speed: <0.5ms",
      icon: Database
    },
    {
      name: "PostgreSQL",
      badge: "Relational DB",
      description: "Primary relational database layer optimized with connection pools and read/write replicas.",
      metric: "ACID Verified",
      icon: Database
    }
  ];

  const getTechList = () => {
    switch (activeTab) {
      case "backend": return backendTech;
      case "frontend": return frontendTech;
      case "automation": return automationTech;
      case "infrastructure": return infrastructureTech;
    }
  };

  return (
    <section 
      id="techstack" 
      className="relative py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden"
    >
      {/* Grid Design Overlay */}
      <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex mb-4">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 select-none">
              [03 // TECH STACK MATRIX]
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Interactive Tech Stack Showcase
          </h2>
          <p className="mt-4 text-zinc-400 font-light text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            We use a curated collection of backend engines, frontend frameworks, graphic assets, automation runtimes, and physical network nodes, selected for performance and scale.
          </p>
        </div>

        {/* Tab Toggles */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap md:flex-nowrap justify-center gap-1 rounded-lg border border-zinc-900 bg-zinc-950 p-1 font-mono text-[10px] sm:text-xs select-none">
            <button
              onClick={() => setActiveTab("backend")}
              className={`rounded px-4 py-2 font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === "backend" 
                  ? "bg-amber-500 text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.25)]" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Core Backends
            </button>
            <button
              onClick={() => setActiveTab("frontend")}
              className={`rounded px-4 py-2 font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === "frontend" 
                  ? "bg-amber-500 text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.25)]" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Frontend & Design
            </button>
            <button
              onClick={() => setActiveTab("automation")}
              className={`rounded px-4 py-2 font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === "automation" 
                  ? "bg-amber-500 text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.25)]" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Automation & CI
            </button>
            <button
              onClick={() => setActiveTab("infrastructure")}
              className={`rounded px-4 py-2 font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === "infrastructure" 
                  ? "bg-amber-500 text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.25)]" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Cloud & Networking
            </button>
          </div>
        </div>

        {/* Interactive Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {getTechList().map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div 
                key={tech.name}
                className="group relative rounded border border-zinc-900 bg-zinc-900/10 p-6 hover:bg-zinc-900/25 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual numbering accent */}
                <div className="absolute top-4 right-4 font-mono text-[9px] text-zinc-850 select-none group-hover:text-zinc-700 transition-colors">
                  // 0{index + 1}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Icon className="h-4 w-4 text-amber-500" />
                    <span className="font-mono text-[9px] text-zinc-550 uppercase tracking-wider">{tech.badge}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">{tech.name}</h3>
                  <p className="text-zinc-400 font-light text-xs leading-relaxed mb-6">
                    {tech.description}
                  </p>
                </div>

                <div className="border-t border-zinc-900/60 pt-4 mt-auto font-mono text-[10px] text-amber-500/80 group-hover:text-amber-500 transition-colors">
                  {tech.metric}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
