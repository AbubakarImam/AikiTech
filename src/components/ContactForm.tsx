"use client";

import React, { useState } from "react";
import { ShieldAlert, ShieldCheck, Globe, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal, RevealItem } from "./Reveal";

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
      tempErrors.scope = "Please select what you need help with.";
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
        setSubmitError(data.error || "Something went wrong sending your message. Please try again.");
        setStatus("idle");
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 md:py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Panel: intro & reassurance */}
          <Reveal className="lg:col-span-5 flex flex-col justify-center">
            <RevealItem className="inline-flex mb-4">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 select-none">
                Get In Touch
              </span>
            </RevealItem>
            <RevealItem>
              <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
                Let&apos;s Talk About Your Project
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed mb-8">
                Tell us what you&apos;re trying to build — an online store, a booking or records system, office networking, or a full custom platform — and we&apos;ll get back to you with next steps.
              </p>
            </RevealItem>

            {/* Reassurance widgets */}
            <RevealItem className="space-y-4">

              {/* Local info */}
              <div className="flex items-start gap-4 p-4 rounded border border-zinc-900 bg-zinc-900/10 backdrop-blur-sm">
                <Globe className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Built for local businesses</h4>
                  <p className="text-xs text-zinc-400 font-light mt-1 leading-relaxed">
                    From bakeries and shops to schools, hospitals, and government offices — we build with local payments, data rules, and operations in mind.
                  </p>
                </div>
              </div>

              {/* Trust note */}
              <div className="flex items-start gap-4 p-4 rounded border border-zinc-900 bg-zinc-900/10 backdrop-blur-sm">
                <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Your details are secure</h4>
                  <p className="text-xs text-zinc-400 font-light mt-1 leading-relaxed">
                    Your information is sent securely and only used to follow up on your project — we typically reply within one business day.
                  </p>
                </div>
              </div>

            </RevealItem>
          </Reveal>

          {/* Right Panel: Form Fields */}
          <Reveal className="lg:col-span-7">
            <RevealItem className="rounded-lg border border-zinc-900 bg-zinc-900/10 p-6 sm:p-8 backdrop-blur-sm relative overflow-hidden">
              <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                  >
                    <CheckCircle2 className="h-12 w-12 text-emerald-500 mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent</h3>
                  <p className="text-zinc-400 font-light text-xs sm:text-sm max-w-md mb-2 leading-relaxed">
                    Thanks for reaching out. We&apos;ve got your project details and will follow up by phone or email shortly.
                  </p>
                  <p className="text-zinc-550 font-mono text-[10px] mb-6">
                    Reference: {ackId}
                  </p>

                  <button
                    onClick={() => {
                      setFormData({ name: "", email: "", scope: "", brief: "" });
                      setSubmitError("");
                      setStatus("idle");
                    }}
                    className="inline-flex items-center justify-center rounded border border-zinc-800 bg-zinc-950 px-5 py-2 font-mono text-[10px] sm:text-xs text-zinc-300 hover:text-white hover:border-amber-500 hover:bg-zinc-900 transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleSubmit}
                  className="space-y-6">
                  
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
                      What Do You Need?
                    </label>
                    <select
                      id="scope"
                      value={formData.scope}
                      onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                      className={`w-full rounded bg-zinc-950 border ${
                        errors.scope ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : "border-zinc-800 focus:border-amber-500 focus:ring-amber-500/20"
                      } px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 transition-all`}
                    >
                      <option value="" className="text-zinc-600">Choose an option...</option>
                      <option value="ecommerce">Online Store / E-Commerce</option>
                      <option value="custom-saas">Records or Portal System (school, clinic, real estate)</option>
                      <option value="automation">Automating My Business Workflow</option>
                      <option value="networking">Office Networking & Setup</option>
                      <option value="government">Government or Enterprise Project</option>
                      <option value="heavy-backend">Custom Backend / API System</option>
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
                      Tell Us About Your Project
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
                  <motion.button
                    id="submit-intake"
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded bg-amber-500 px-6 py-3.5 font-mono text-xs sm:text-sm font-bold text-zinc-950 hover:bg-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] active:bg-amber-600 disabled:opacity-50 disabled:pointer-events-none transition-colors duration-300 cursor-pointer"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send Message</span>
                    )}
                  </motion.button>

                </motion.form>
              )}
              </AnimatePresence>
            </RevealItem>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
