"use client";

import React from "react";
import { ShoppingCart, Activity, ArrowRight, Workflow, Cable } from "lucide-react";
import { Reveal, RevealItem } from "./Reveal";

export function Services() {
  return (
    <section
      id="services"
      className="relative py-16 md:py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 tech-grid-bg opacity-15 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <Reveal className="mb-16 md:w-2/3">
          <RevealItem className="inline-flex mb-4">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 select-none">
              CORE SERVICES
            </span>
          </RevealItem>
          <RevealItem>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Digital Platforms, Automations & IT Infrastructure
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 text-zinc-400 font-light text-sm sm:text-base leading-relaxed">
              We build the systems that run your business. From custom online stores that handle local card payments to structural office networking and operations automation, we make technology work for you.
            </p>
          </RevealItem>
        </Reveal>

        {/* Bento Grid Layout */}
        <Reveal className="grid grid-cols-1 md:grid-cols-6 gap-6">

          {/* Card 1: Custom E-Commerce & Business Portals (Col Span 3) */}
          <RevealItem className="md:col-span-3 group relative rounded-lg border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 hover:bg-zinc-900/30 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-amber-500/5 blur-3xl group-hover:bg-amber-500/10 transition-colors pointer-events-none" />
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded bg-zinc-950 border border-zinc-850 text-amber-500">
                  <ShoppingCart className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">E-Commerce & Online Stores</h3>
              </div>
              <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed mb-6">
                High-performance online ordering platforms (bakeries, supermarkets), real estate portals, and corporate websites. Fully integrated with Paystack and Flutterwave for instant local currency payments.
              </p>
            </div>

            {/* Bakery payment transaction simulation */}
            <div className="rounded border border-zinc-900 bg-zinc-950/80 p-4 font-mono text-xs text-zinc-400 w-full mb-6">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
                <span className="text-[10px] text-zinc-500 tracking-wider">ONLINE ORDER MONITOR</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="space-y-1.5 text-[10px]">
                <div className="flex justify-between">
                  <span>Customer ID:</span>
                  <span className="text-white">bakery_client_104</span>
                </div>
                <div className="flex justify-between">
                  <span>Cart Items:</span>
                  <span className="text-white">10x Gourmet Loaf Pack</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Gateway:</span>
                  <span className="text-emerald-400 font-semibold">SUCCESS // Paystack</span>
                </div>
                <div className="flex justify-between border-t border-zinc-900/60 pt-1 text-[9px] text-zinc-500">
                  <span>Order Status:</span>
                  <span className="text-amber-500">Route to Dispatch</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 group-hover:text-amber-500 transition-colors">
              <span>EXPLORE BUSINESS PORTAL OPTIONS</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </RevealItem>

          {/* Card 2: Operations & Admin Systems - EMRs & Schools (Col Span 3) */}
          <RevealItem className="md:col-span-3 group relative rounded-lg border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 hover:bg-zinc-900/30 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded bg-zinc-950 border border-zinc-850 text-amber-500">
                  <Activity className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Record & Portal Systems</h3>
              </div>
              <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed mb-6">
                Secure electronic medical record systems (EMR) for hospitals and administrative portal infrastructures for schools, providing student tracking, results management, and database protection.
              </p>
            </div>

            {/* Admin Portal Simulation */}
            <div className="border border-zinc-900 bg-zinc-950/80 rounded p-4 font-mono text-xs space-y-2 mb-6">
              <span className="text-[9px] text-zinc-550 block mb-1">PORTAL DATABASE INTEGRITY</span>
              <div className="flex items-center justify-between text-[10px]">
                <span>Student / Patient DB Connection</span>
                <span className="text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded text-[8px] font-bold">SECURED</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span>NITDA Data Privacy Shield</span>
                <span className="text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded text-[8px] font-bold">ACTIVE</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 group-hover:text-amber-500 transition-colors">
              <span>EXPLORE PORTAL PLATFORMS</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </RevealItem>

          {/* Card 3: Physical Building IT Infrastructure & Cabling (Col Span 3) */}
          <RevealItem className="md:col-span-3 group relative rounded-lg border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 hover:bg-zinc-900/30 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded bg-zinc-950 border border-zinc-850 text-amber-500">
                  <Cable className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Cabling & Building Networking</h3>
              </div>
              <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed mb-6">
                We design and install structural ethernet/fiber network cabling, network routers, and high-speed switches for offices, school blocks, hotels, and public buildings.
              </p>
            </div>

            {/* Physical switch status simulation */}
            <div className="border border-zinc-900 bg-zinc-950/80 rounded p-4 font-mono text-xs space-y-1.5 mb-6 text-zinc-400">
              <span className="text-[9px] text-zinc-550 block mb-1">NETWORK HARDWARE DIAGNOSTICS</span>
              <div className="flex justify-between">
                <span>Switch: Ubiquiti UniFi Pro 24</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
              <div className="flex justify-between">
                <span>Link Speed: 10Gbps Fiber Backbone</span>
                <span className="text-zinc-550">UPTIME: 100%</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 group-hover:text-amber-500 transition-colors">
              <span>VIEW INFRASTRUCTURE SPECS</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </RevealItem>

          {/* Card 4: Workflow Automation (n8n/Zapier) & Graphic Design (Col Span 3) */}
          <RevealItem className="md:col-span-3 group relative rounded-lg border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 hover:bg-zinc-900/30 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded bg-zinc-950 border border-zinc-850 text-amber-500">
                  <Workflow className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Automations & Graphic Design</h3>
              </div>
              <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed mb-6">
                Eliminate manual work using n8n and Zapier integration flows to sync your store orders, inventories, and receipts. Plus, we craft premium logo designs, Figma UI branding layouts, and assets.
              </p>
            </div>

            {/* n8n logic display */}
            <div className="border border-zinc-900 bg-zinc-950/80 rounded p-4 font-mono text-[10px] space-y-1.5 mb-6 text-zinc-400">
              <span className="text-[9px] text-zinc-550 block mb-1">n8n AUTOMATION SEQUENCE</span>
              <div>Trigger: Order Completed [Paystack]</div>
              <div>└─→ n8n Router ──→ Deduct Stock &amp; Send WhatsApp Receipt</div>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 group-hover:text-amber-500 transition-colors">
              <span>COMMISSION AN AUTOMATION</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </RevealItem>

          {/* Card 5: Enterprise Systems Engineering & Government Audits (Col Span 6) */}
          <RevealItem className="md:col-span-6 group relative rounded-lg border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 hover:bg-zinc-900/30 hover:border-zinc-800 transition-all duration-300 overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span className="font-mono text-[9px] sm:text-[10px] uppercase text-amber-500 tracking-wider">ENTERPRISE SYSTEM ENGINEERING</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2">High-Performance Gateways & Government Audits</h3>
              <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed">
                For larger corporations and public sector projects, we develop enterprise-grade API gateways, high-throughput microservices, and perform database audits. Fully optimized to support huge concurrent traffic scaling and regional NITDA data sovereignty.
              </p>
            </div>
            
            <div className="flex flex-col border border-zinc-900 bg-zinc-950/80 rounded p-4 font-mono text-[10px] text-zinc-500 w-full md:w-auto min-w-[280px] space-y-1">
              <div className="flex justify-between py-1 border-b border-zinc-900">
                <span>NETWORKS CONSOLIDATED:</span>
                <span className="text-white font-bold">Azure &amp; GitHub</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-900">
                <span>COMPLIANCE STATUS:</span>
                <span className="text-white font-bold">NITDA / NDPA</span>
              </div>
              <div className="flex justify-between py-1">
                <span>GATEWAY UPTIME:</span>
                <span className="text-emerald-500 font-bold">99.999% SLA verified</span>
              </div>
            </div>
          </RevealItem>

        </Reveal>
      </div>
    </section>
  );
}
