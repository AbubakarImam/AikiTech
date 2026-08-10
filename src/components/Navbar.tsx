"use client";

import React, { useState } from "react";
import { Terminal, Cpu, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-900 bg-zinc-950/75 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 select-none group">
            <Cpu className="h-5 w-5 text-amber-500 group-hover:rotate-90 transition-transform duration-500" />
            <span className="font-mono text-lg font-bold tracking-tight text-white">
              AIKI<span className="text-amber-500">TECH</span>
              <span className="text-zinc-500 font-light text-xs tracking-widest ml-1">LABS</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#services" 
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Services
            </a>
            <a 
              href="#architecture" 
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Architecture
            </a>
            <a 
              href="#techstack" 
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Tech Stack
            </a>
            <a 
              href="#contact" 
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Desktop Call to Action & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-zinc-950/50 px-4 py-1.5 font-mono text-xs font-semibold text-zinc-300 hover:text-white hover:border-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:bg-zinc-900/50 transition-colors duration-300 cursor-pointer"
            >
              <span>Launch Console</span>
              <Terminal className="h-3 w-3 text-amber-500" />
            </motion.a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded text-zinc-400 hover:text-white hover:bg-zinc-900/40 focus:outline-none transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-zinc-900 bg-zinc-950/95 backdrop-blur-lg"
          >
            <div className="py-4 px-6 space-y-3">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-zinc-400 hover:text-white py-1.5 transition-colors"
              >
                Services
              </a>
              <a
                href="#architecture"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-zinc-400 hover:text-white py-1.5 transition-colors"
              >
                Architecture
              </a>
              <a
                href="#techstack"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-zinc-400 hover:text-white py-1.5 transition-colors"
              >
                Tech Stack
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-zinc-400 hover:text-white py-1.5 transition-colors"
              >
                Contact
              </a>

              {/* Mobile-only CTA */}
              <div className="pt-3 border-t border-zinc-900">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded border border-zinc-800 bg-zinc-950 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-300 hover:text-white hover:border-amber-500 transition-colors duration-300 cursor-pointer"
                >
                  <span>Launch Console</span>
                  <Terminal className="h-3 w-3 text-amber-500" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
