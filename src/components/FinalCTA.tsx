"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Sparkles } from "lucide-react";

interface FinalCTAProps {
  onOpenDemo?: () => void;
}

export default function FinalCTA({ onOpenDemo }: FinalCTAProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-28 md:py-40 bg-[#000000] relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Radiant Atmospheric Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] pointer-events-none">
        <div className="w-full h-full bg-gradient-to-b from-[#FF9367]/15 via-[#D7AFFF]/15 to-transparent blur-[160px] rounded-full" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-fine-dots opacity-20 pointer-events-none" />

      <div className="strand-container relative z-10 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-[#0d0e12] border border-white/[0.1] text-xs font-mono text-neutral-400">
            <Sparkles className="w-3.5 h-3.5 text-[#FF9367]" />
            <span className="tracking-wider uppercase">Open Source &amp; Self-Hostable · Apache 2.0</span>
          </div>

          {/* Headline with Instrument Serif Italic Accent */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#fafaf9] leading-[1.12] mb-6">
            Give Your Ideas Room to Become{" "}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF9367] via-[#D7AFFF] to-[#38bdf8]">
              Something Bigger.
            </span>
          </h2>

          {/* Supporting Text */}
          <p className="max-w-xl text-base sm:text-lg text-neutral-400 font-mono leading-relaxed mb-10">
            Bring your knowledge, visual architecture, diagramming, and autonomous AI pipelines into one connected workspace.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://app.technexio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs font-mono uppercase tracking-wider font-semibold text-black bg-white hover:bg-neutral-200 shadow-[0_0_40px_rgba(255,255,255,0.25)] transition-all transform active:scale-95"
            >
              <span>Get Started with Nexio</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/ezeslucky/nexio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-xs font-mono uppercase tracking-wider font-semibold text-[#fafaf9] bg-[#0d0e12] hover:bg-[#14161d] border border-white/[0.1] hover:border-white/20 transition-all"
            >
              <Github className="w-4 h-4 text-neutral-400" />
              <span>Explore GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
