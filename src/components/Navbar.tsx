"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Github,
  Menu,
  X,
  Layout,
  FileText,
  Database,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
  HardDrive,
  Sparkles,
  ArrowRight,
  Code2,
} from "lucide-react";
import NexioLogo from "./NexioLogo";
import { useGithubStars } from "@/hooks/useGithubStars";

interface NavbarProps {
  onOpenDemo?: () => void;
}

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const { formattedStars } = useGithubStars();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full px-2.5 sm:px-6 md:px-8 pt-2.5 sm:pt-3 perspective-1200">
      <motion.div
        initial={{ opacity: 0, y: -14, rotateX: -10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className={`w-full max-w-[1360px] rounded-xl border transition-all duration-300 surface-3d ${
          scrolled
            ? "bg-white/95 border-orange-200/80 shadow-[0_20px_50px_-12px_rgba(194,65,12,0.16)] backdrop-blur-md"
            : "bg-white/80 border-orange-200/60 backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between h-14 px-3 sm:px-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center group focus:outline-none"
            aria-label="Nexio Home"
          >
            <NexioLogo size="md" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {/* Product Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("product")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#57534e] hover:text-[#1c1917] rounded-lg transition-colors"
                aria-expanded={activeDropdown === "product"}
              >
                Product
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === "product" ? "rotate-180 text-orange-600" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeDropdown === "product" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, rotateX: -14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, rotateX: -10, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformPerspective: 1000, transformOrigin: "top center" }}
                    className="absolute top-full left-0 w-80 pt-2 -translate-x-10"
                  >
                    <div className="p-3 bg-white/95 border border-orange-200/80 rounded-xl shadow-[0_24px_60px_-10px_rgba(194,65,12,0.18)] surface-3d backdrop-blur-xl grid gap-1">
                    <Link
                      href="#canvas"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-600 group-hover:bg-orange-500/20">
                        <Layout className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-orange-600 flex items-center gap-1.5">
                          Infinite Canvas
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Edgeless spatial workspace for notes, sketches & diagrams
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="#ai"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-600 group-hover:bg-amber-500/20">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-orange-600">
                          AI Workspace Partner
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Multimodal intelligence directly connected to ideas
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="#workflows"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-600 group-hover:bg-orange-500/20">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-orange-600">
                          Visual AI Workflows
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Node-based automation pipelines with live execution
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="#connected"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-600 group-hover:bg-amber-500/20">
                        <Database className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-orange-600">
                          Connected Knowledge Base
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Multi-view relational tables, wikis & documents
                        </p>
                      </div>
                    </Link>
                    <Link
                      href="/diagram-studio"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-100/70 transition-colors group border border-orange-300/60 bg-orange-50/80"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-orange-500/15 border border-orange-500/30 text-orange-600 group-hover:bg-orange-500/25">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-orange-700 flex items-center gap-1.5">
                          <span>AI Diagram Studio</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-orange-500/15 text-orange-700 font-semibold">
                            NEW WORKSPACE
                          </span>
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Eraser-inspired architecture, Diagram as Code &amp; AI
                        </p>
                      </div>
                    </Link>
                    <Link
                      href="/logging-sentinel"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-amber-50 transition-colors group border border-amber-300/50 bg-amber-50/60"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-amber-500/15 border border-amber-500/25 text-amber-600 group-hover:bg-amber-500/25">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-amber-700 flex items-center gap-1.5">
                          <span>AI Logging Sentinel</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-700 font-semibold">
                            NEW
                          </span>
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          AST repo scanner detecting missing logs &amp; generating patches
                        </p>
                      </div>
                    </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Features Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("features")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#57534e] hover:text-[#1c1917] rounded-lg transition-colors"
                aria-expanded={activeDropdown === "features"}
              >
                Features
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === "features" ? "rotate-180 text-orange-600" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeDropdown === "features" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, rotateX: -14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, rotateX: -10, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformPerspective: 1000, transformOrigin: "top center" }}
                    className="absolute top-full left-0 w-80 pt-2 -translate-x-14"
                  >
                    <div className="p-3 bg-white/95 border border-orange-200/80 rounded-xl shadow-[0_24px_60px_-10px_rgba(194,65,12,0.18)] surface-3d backdrop-blur-xl grid gap-1">
                    <Link
                      href="#local-first"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 group-hover:bg-emerald-500/20">
                        <HardDrive className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-emerald-700">
                          Local-First & Offline
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Zero-latency SQLite engine with complete privacy
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="#local-first"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-600 group-hover:bg-orange-500/20">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-orange-600">
                          Multiplayer CRDT Sync
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Conflict-free real-time team collaboration
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="#open-source"
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="p-2 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-600 group-hover:bg-rose-500/20">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#1c1917] group-hover:text-rose-700">
                          Self-Hosting & Plugins
                        </div>
                        <p className="text-xs text-[#57534e] line-clamp-1">
                          Run on Docker with custom blocks and extensions
                        </p>
                      </div>
                    </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="#workflows"
              className="px-3 py-1.5 text-sm font-medium text-[#57534e] hover:text-[#1c1917] rounded-lg transition-colors"
            >
              Workflows
            </Link>

            <Link
              href="#templates"
              className="px-3 py-1.5 text-sm font-medium text-[#57534e] hover:text-[#1c1917] rounded-lg transition-colors"
            >
              Templates
            </Link>

            <Link
              href="#open-source"
              className="px-3 py-1.5 text-sm font-medium text-[#57534e] hover:text-[#1c1917] rounded-lg transition-colors"
            >
              Open Source
            </Link>

            <Link
              href="/docs"
              className="px-3 py-1.5 text-sm font-medium text-[#57534e] hover:text-[#1c1917] rounded-lg transition-colors"
            >
              Documentation
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* GitHub Star Pill */}
            <a
              href="https://github.com/ezeslucky/nexio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#fff7ed] hover:bg-orange-100/80 border border-orange-200/80 text-xs font-medium text-[#1c1917] transition-colors group"
            >
              <Github className="w-3.5 h-3.5 text-[#78716c] group-hover:text-[#1c1917]" />
              <span className="text-[#57534e]">Star</span>
              <span className="w-px h-3 bg-orange-200" />
              <span className="font-mono text-orange-600 font-medium tabular-nums">{formattedStars}</span>
            </a>

            {/* Primary CTA */}
            <a
              href="https://app.technexio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md shadow-orange-500/20 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href="https://app.technexio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 text-xs font-semibold text-white bg-orange-500 rounded-md"
            >
              Get Started
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-[#57534e] hover:text-[#1c1917] hover:bg-orange-50 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-orange-200/70 px-4 py-4 space-y-2 bg-[#fffaf5] rounded-b-2xl">
            <Link
              href="#canvas"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-[#1c1917] rounded-lg hover:bg-orange-100/60"
            >
              Infinite Canvas
            </Link>
            <Link
              href="#workflows"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-[#1c1917] rounded-lg hover:bg-orange-100/60"
            >
              AI Workflow Studio
            </Link>
            <Link
              href="#ai"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-[#1c1917] rounded-lg hover:bg-orange-100/60"
            >
              Workspace AI
            </Link>
            <Link
              href="#templates"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-[#1c1917] rounded-lg hover:bg-orange-100/60"
            >
              Templates
            </Link>
            <Link
              href="#local-first"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-[#1c1917] rounded-lg hover:bg-orange-100/60"
            >
              Local-First Data
            </Link>
            <Link
              href="#open-source"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-[#1c1917] rounded-lg hover:bg-orange-100/60"
            >
              Open Source & GitHub
            </Link>

            <div className="pt-3 border-t border-orange-200/70 flex flex-col gap-2">
              <a
                href="https://github.com/ezeslucky/nexio"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 px-3 rounded-lg bg-white border border-orange-200 text-xs font-medium text-[#1c1917] flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Github className="w-3.5 h-3.5 text-[#57534e]" />
                  <span>Star on GitHub</span>
                </div>
                <span className="font-mono text-orange-600 font-semibold">★ {formattedStars}</span>
              </a>

              <a
                href="https://app.technexio.me"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg flex items-center justify-center gap-1.5"
              >
                <span>Get Started with Nexio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </motion.div>
    </header>
  );
}
