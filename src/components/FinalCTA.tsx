"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Sparkles } from "lucide-react";
import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  DepthGridBackdrop,
} from "./Motion3D";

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
      className="py-24 md:py-36 bg-gradient-to-b from-[#ffedd5]/55 via-[#fff7ed] to-white relative border-t border-orange-200/70 overflow-hidden"
    >
      <DepthGridBackdrop accentColor="rgba(249, 115, 22, 0.2)" />
      <div className="strand-container relative z-10 text-center">
        <PerspectiveStage perspective={1400}>
          <Tilt3DCard
            intensity={4.5}
            float
            glowColor="rgba(251, 146, 60, 0.18)"
            className="max-w-3xl mx-auto p-8 sm:p-12 rounded-2xl bg-white/90 border border-orange-200/80 backdrop-blur-xl flex flex-col items-center"
          >
            <Layer3D z={20} className="flex flex-col items-center">
              {/* Top Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-md bg-[#fff7ed] border border-orange-200 text-xs font-mono text-orange-700">
                <span>Open Source &amp; Self-Hostable · Apache 2.0</span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#1c1917] leading-[1.08] mb-6">
                Build system architectures with{" "}
                <span className="font-serif italic font-normal text-orange-600">
                  determinism and clarity.
                </span>
              </h2>

              {/* Supporting Text */}
              <p className="max-w-xl text-sm sm:text-base text-[#57534e] leading-relaxed mb-8">
                Bring your system specifications, visual architecture, diagramming, and automated verification pipelines into one connected workspace.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://app.technexio.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-mono font-medium text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transition-all hover:-translate-y-0.5 shadow-lg shadow-orange-500/25"
                >
                  <span>Get Started with Nexio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://github.com/ezeslucky/nexio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-xs font-mono font-medium text-[#1c1917] bg-white hover:bg-orange-50 border border-orange-200 transition-all hover:-translate-y-0.5"
                >
                  <Github className="w-4 h-4 text-[#78716c]" />
                  <span>Explore GitHub</span>
                </a>
              </div>
            </Layer3D>
          </Tilt3DCard>
        </PerspectiveStage>
      </div>
    </motion.section>
  );
}
