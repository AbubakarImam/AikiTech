"use client";

import React, { useState } from "react";
import { ShieldAlert, ShieldCheck, Globe, Loader2, CheckCircle2 } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  scope: string;
  brief: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  scope?: string;
  brief?: string;
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    scope: "",
    brief: ""
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [ackId, setAckId] = useState("");
  const [submitError, setSubmitError] = useState("");

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = "Full name is required.";
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Company/business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please provide a valid business email.";
    }
    if (!formData.scope) {
      tempErrors.scope = "Please select an architecture scope.";
    }
    if (!formData.brief.trim()) {
      tempErrors.brief = "Project brief description is required.";
    } else if (formData.brief.trim().length < 15) {
      tempErrors.brief = "Please provide a more detailed brief (minimum 15 characters).";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setAckId(data.ackId);
        setStatus("success");
      } else {
        setSubmitError(data.error || "Failed to transmit intake details. Please try again.");
        setStatus("idle");
      }
    } catch (err) {
      setSubmitError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  };

  return (
    <section 
      id="contact" 
      className="relative py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Compliance & Session telemetry */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex mb-4">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 select-none">
                [04 // PROJECT INTAKE]
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
              Secure Project Intake & Consultations
            </h2>
            <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed mb-8">
              Establish a direct contact link. We design solutions for local business growth (stores, bakeries), secure administrative portals, office networks, and government contracts, ensuring compliance with local regulations.
            </p>

            {/* Compliance widgets */}
            <div className="space-y-4">
              
              {/* Regional info */}
              <div className="flex items-start gap-4 p-4 rounded border border-zinc-900 bg-zinc-900/10 backdrop-blur-sm">
                <Globe className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Local Integration & Operations</h4>
                  <p className="text-xs text-zinc-400 font-light mt-1 leading-relaxed">
                    Deploying public cloud structures, EMR frameworks, and physical networks aligned with local NITDA regulations and NDPA data protection acts.
                  </p>
                </div>
              </div>

              {/* Encryption state display */}
              <div className="p-4 rounded border border-zinc-900 bg-zinc-950 font-mono text-xs text-zinc-550">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
                  <span className="text-[9px] text-zinc-400 tracking-wider">INTAKE SESSION STATUS</span>
                  <div className="flex items-center gap-1.5 text-emerald-500">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="text-[9px] font-bold">VERIFIED</span>
                  </div>
                </div>
                <div className="space-y-1.5 text-[9px] sm:text-[10px]">
                  <div className="flex justify-between">
                    <span>CIPHER METHOD:</span>
                    <span className="text-white font-semibold">AES_256_GCM // TLS 1.3</span>
                  </div>
                  <div className="flex justify-between">
                    <span>NITDA COMPLIANCE:</span>
                    <span className="text-emerald-400 font-semibold">VERIFIED / READY</span>
                  </div>
                  <div className="flex justify-between">
                    <span>DATA RESIDENCY:</span>
                    <span className="text-white font-semibold">Local (WA-01 Instance)</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Panel: Form Fields */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-zinc-900 bg-zinc-900/10 p-6 sm:p-8 backdrop-blur-sm relative">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center text-center py-10">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500 mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold text-white mb-2">Secure Intake Success</h3>
                  <p className="text-zinc-400 font-light text-xs sm:text-sm max-w-md mb-6 leading-relaxed">
                    Your project details have been parsed and logged. A systems architect will call or email you shortly to discuss your custom project.
                  </p>
                  
                  {/* Console acknowledgement */}
                  <div className="w-full text-left font-mono text-xs border border-zinc-900 bg-zinc-950 p-4 rounded text-zinc-400 max-w-md">
                    <div className="text-[9px] text-zinc-555 mb-2">// DIRECT SERVER ACKNOWLEDGEMENT</div>
                    <div>ARCH-ID: {ackId}</div>
                    <div>STATUS: INTAKE COMPLETED</div>
                    <div>COMPLIANCE AUDIT: REGISTERED</div>
                    <div className="text-emerald-500 mt-2">SYSTEM: ENCRYPTED LINK STANDBY...</div>
                  </div>

                  <button
                    onClick={() => {
                      setFormData({ name: "", email: "", scope: "", brief: "" });
                      setSubmitError("");
                      setStatus("idle");
                    }}
                    className="mt-8 inline-flex items-center justify-center rounded border border-zinc-800 bg-zinc-950 px-5 py-2 font-mono text-[10px] sm:text-xs text-zinc-300 hover:text-white hover:border-amber-500 hover:bg-zinc-900 transition-all cursor-pointer"
                  >
                    Reset Intake Console
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block font-mono text-[10px] sm:text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Marcus (Bakery Owner / Director)"
                      className={`w-full rounded bg-zinc-950 border ${
                        errors.name ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : "border-zinc-800 focus:border-amber-500 focus:ring-amber-500/20"
                      } px-4 py-3 text-xs sm:text-sm text-white placeholder-zinc-650 focus:outline-none focus:ring-1 transition-all`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[9px] sm:text-[10px] text-red-500 flex items-center gap-1.5">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Company Email */}
                  <div>
                    <label htmlFor="email" className="block font-mono text-[10px] sm:text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Business Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. marcus@mybakery.com.ng"
                      className={`w-full rounded bg-zinc-950 border ${
                        errors.email ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : "border-zinc-800 focus:border-amber-500 focus:ring-amber-500/20"
                      } px-4 py-3 text-xs sm:text-sm text-white placeholder-zinc-650 focus:outline-none focus:ring-1 transition-all`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[9px] sm:text-[10px] text-red-500 flex items-center gap-1.5">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Scope Selection */}
                  <div>
                    <label htmlFor="scope" className="block font-mono text-[10px] sm:text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Project Scope & Contract Type
                    </label>
                    <select
                      id="scope"
                      value={formData.scope}
                      onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                      className={`w-full rounded bg-zinc-950 border ${
                        errors.scope ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : "border-zinc-800 focus:border-amber-500 focus:ring-amber-500/20"
                      } px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 transition-all`}
                    >
                      <option value="" className="text-zinc-600">Select consultation scope...</option>
                      <option value="ecommerce">E-Commerce Platforms & Online Ordering</option>
                      <option value="custom-saas">Real Estate, Hospital EMR, or School Systems</option>
                      <option value="automation">Workflow Automation (n8n, Zapier & API hooks)</option>
                      <option value="networking">Office Structural Networking & Design</option>
                      <option value="government">Government Tenders & Regulatory Audits</option>
                      <option value="heavy-backend">Heavy Gateway & .NET Core Backend Systems</option>
                    </select>
                    {errors.scope && (
                      <p className="mt-1.5 font-mono text-[9px] sm:text-[10px] text-red-500 flex items-center gap-1.5">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {errors.scope}
                      </p>
                    )}
                  </div>

                  {/* Project Brief */}
                  <div>
                    <label htmlFor="brief" className="block font-mono text-[10px] sm:text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Project Brief / Tender Details
                    </label>
                    <textarea
                      id="brief"
                      rows={4}
                      value={formData.brief}
                      onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                      placeholder="Outline what features you need (e.g. online ordering, student result portals, clinic files, building cabling runs, logo designs)..."
                      className={`w-full rounded bg-zinc-950 border ${
                        errors.brief ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : "border-zinc-800 focus:border-amber-500 focus:ring-amber-500/20"
                      } px-4 py-3 text-xs sm:text-sm text-white placeholder-zinc-655 focus:outline-none focus:ring-1 transition-all resize-none`}
                    />
                    {errors.brief && (
                      <p className="mt-1.5 font-mono text-[9px] sm:text-[10px] text-red-500 flex items-center gap-1.5">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="font-mono text-[10px] sm:text-xs text-red-500 flex items-start gap-2 p-3.5 rounded border border-red-500/20 bg-red-500/5">
                      <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Transmit Button */}
                  <button
                    id="submit-intake"
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center gap-2 rounded bg-amber-500 px-6 py-3.5 font-mono text-xs sm:text-sm font-bold text-zinc-950 hover:bg-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] active:bg-amber-600 disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 cursor-pointer"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>TRANSMITTING DETAILS...</span>
                      </>
                    ) : (
                      <span>TRANSMIT INTAKE BRIEF</span>
                    )}
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
