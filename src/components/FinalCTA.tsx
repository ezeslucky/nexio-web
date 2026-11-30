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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-24 md:py-36 bg-[#0b0d14] relative border-t border-white/[0.08] overflow-hidden"
    >
      <div className="strand-container relative z-10 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-md bg-[#11141c] border border-white/[0.08] text-xs font-mono text-[#a3a9b8]">
            <span>Open Source &amp; Self-Hostable · Apache 2.0</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#eef0f5] leading-[1.08] mb-6">
            Build system architectures with{" "}
            <span className="font-serif italic font-normal text-[#a3a9b8]">
              determinism and clarity.
            </span>
          </h2>

          {/* Supporting Text */}
          <p className="max-w-xl text-sm sm:text-base text-[#a3a9b8] leading-relaxed mb-8">
            Bring your system specifications, visual architecture, diagramming, and automated verification pipelines into one connected workspace.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://app.technexio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-mono font-medium text-[#0b0d14] bg-[#eef0f5] hover:bg-white transition-colors"
            >
              <span>Get Started with Nexio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://github.com/ezeslucky/nexio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-medium text-[#eef0f5] bg-[#11141c] hover:bg-[#1a1e28] border border-white/[0.08] transition-colors"
            >
              <Github className="w-4 h-4 text-[#7a8296]" />
              <span>Explore GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
