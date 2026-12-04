"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Layers,
  Database,
  Cpu,
  Shield,
  HardDrive,
  GitBranch,
  Sparkles,
  ArrowRight,
  Workflow,
  Check,
} from "lucide-react";

import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";

export default function ThreePillars() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const pillars = [
    {
      id: 1,
      badge: "Pillar 01",
      title: "Knowledge without boundaries",
      description:
        "Documents, wikis, databases, and whiteboards in one connected space. Never choose between linear writing and spatial thinking again.",
      gradient: "from-indigo-500/20 via-violet-500/10 to-transparent",
      accentColor: "indigo",
      preview: (
        <div className="p-4 rounded-xl bg-[#fff7ed] border border-orange-200/80 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-orange-200/60">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              <span className="text-xs font-mono text-[#1c1917]">Unified Document & Canvas</span>
            </div>
            <span className="text-[10px] font-mono text-orange-600">Bidirectional</span>
          </div>

          <div className="space-y-2">
            <div className="p-2.5 rounded-lg bg-white border border-orange-200/70 flex items-center justify-between text-xs">
              <span className="text-[#57534e]">Markdown Doc</span>
              <span className="text-orange-500">⇄</span>
              <span className="text-[#1c1917] font-medium">Infinite Whiteboard</span>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-orange-200/70 flex items-center justify-between text-xs">
              <span className="text-[#57534e]">Relational Table</span>
              <span className="text-orange-500">⇄</span>
              <span className="text-[#1c1917] font-medium">Interactive Slides</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      badge: "Pillar 02",
      title: "Automation without complexity",
      description:
        "Visually design AI workflows and connect them directly to your knowledge. Chain triggers, LLMs, and actions with drag-and-drop clarity.",
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      accentColor: "cyan",
      preview: (
        <div className="p-4 rounded-xl bg-[#fff7ed] border border-orange-200/80 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-orange-200/60">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="text-xs font-mono text-[#1c1917]">Node-Based Intelligence</span>
            </div>
            <span className="text-[10px] font-mono text-orange-600">Zero Cloud Code</span>
          </div>

          {/* Miniature Node Pipeline */}
          <div className="flex items-center gap-2 text-xs">
            <div className="flex-1 p-2 rounded-lg bg-white border border-orange-200/70 text-center">
              <div className="text-[10px] font-mono text-[#78716c]">Trigger</div>
              <div className="text-xs font-semibold text-[#1c1917] truncate">On Note Save</div>
            </div>
            <span className="text-orange-500 font-bold">→</span>
            <div className="flex-1 p-2 rounded-lg bg-orange-100/80 border border-orange-300 text-center">
              <div className="text-[10px] font-mono text-orange-700">AI Model</div>
              <div className="text-xs font-semibold text-[#1c1917] truncate">Claude 3.5</div>
            </div>
            <span className="text-orange-500 font-bold">→</span>
            <div className="flex-1 p-2 rounded-lg bg-white border border-orange-200/70 text-center">
              <div className="text-[10px] font-mono text-[#78716c]">Action</div>
              <div className="text-xs font-semibold text-[#1c1917] truncate">Canvas Sync</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      badge: "Pillar 03",
      title: "Your data, your rules",
      description:
        "Local-first architecture, self-hosting, and extensibility. Your workspace runs offline on your machine with zero vendor lock-in.",
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
      accentColor: "emerald",
      preview: (
        <div className="p-4 rounded-xl bg-[#fff7ed] border border-orange-200/80 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-orange-200/60">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-mono text-[#1c1917]">Local-First Storage</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-700">100% Offline</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-lg bg-white border border-orange-200/70">
              <div className="text-[10px] font-mono text-[#78716c]">Database</div>
              <div className="text-xs font-semibold text-emerald-700 font-mono">SQLite + CRDT</div>
            </div>
            <div className="p-2 rounded-lg bg-white border border-orange-200/70">
              <div className="text-[10px] font-mono text-[#78716c]">Self-Hosting</div>
              <div className="text-xs font-semibold text-[#1c1917] font-mono">Docker Native</div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#ffedd5]/55 via-white to-[#fff7ed] relative border-t border-orange-200/70 select-none">
      <div className="strand-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 md:mb-18"
        >
          <div className="text-xs font-mono text-orange-700 mb-3 flex items-center gap-2">
            <span>Architectural principles</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#1c1917] leading-[1.08] mb-4">
            Not another fragmented tool.{" "}
            <span className="font-serif italic font-normal text-orange-600 block sm:inline">
              Your entire workspace.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#57534e] leading-relaxed font-normal">
            Your ideas, system designs, and automation pipelines live in one cohesive, deterministic canvas.
          </p>
        </motion.div>

        {/* 3 Pillars Grid */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 preserve-3d">
          {pillars.map((pillar, idx) => (
            <Reveal3D key={pillar.id} delay={idx * 0.1} className="h-full">
              <Tilt3DCard
                intensity={7}
                float
                floatDelay={idx * 0.45}
                glowColor="rgba(251, 146, 60, 0.18)"
                onMouseEnter={() => setActiveCard(pillar.id)}
                onMouseLeave={() => setActiveCard(null)}
                className="group relative h-full p-6 sm:p-7 rounded-xl bg-white border border-orange-200/80 hover:border-orange-300 transition-colors flex flex-col justify-between overflow-hidden"
              >
                <div className="relative z-10 space-y-6 preserve-3d">
                  {/* Badge */}
                  <Layer3D z={12} className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-medium text-orange-700 px-2 py-0.5 rounded bg-orange-50 border border-orange-200">
                      {pillar.badge}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-200 group-hover:bg-orange-500 transition-colors" />
                  </Layer3D>

                  {/* Preview Mockup Box */}
                  <Layer3D z={24}>{pillar.preview}</Layer3D>

                  {/* Content */}
                  <Layer3D z={14}>
                    <h3 className="text-lg font-medium text-[#1c1917] mb-2 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#57534e] leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </Layer3D>
                </div>

                {/* Bottom Subtle Indicator */}
                <Layer3D z={10} className="relative z-10 pt-4 mt-6 border-t border-orange-100 flex items-center justify-between text-xs font-mono text-[#78716c] group-hover:text-orange-600 transition-colors">
                  <span>Explore capability</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </Layer3D>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
        </PerspectiveStage>
      </div>
    </section>
  );
}
