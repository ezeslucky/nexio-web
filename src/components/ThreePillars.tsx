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
        <div className="p-4 rounded-xl bg-[#0e0c0a] border border-[#292524] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#292524]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span className="text-xs font-mono text-[#fafaf9]">Unified Document & Canvas</span>
            </div>
            <span className="text-[10px] font-mono text-indigo-400">Bidirectional</span>
          </div>

          <div className="space-y-2">
            <div className="p-2.5 rounded-lg bg-[#141210] border border-[#292524] flex items-center justify-between text-xs">
              <span className="text-[#a6a09b]">Markdown Doc</span>
              <span className="text-indigo-400">⇄</span>
              <span className="text-[#fafaf9] font-medium">Infinite Whiteboard</span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#141210] border border-[#292524] flex items-center justify-between text-xs">
              <span className="text-[#a6a09b]">Relational Table</span>
              <span className="text-indigo-400">⇄</span>
              <span className="text-[#fafaf9] font-medium">Interactive Slides</span>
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
      gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
      accentColor: "cyan",
      preview: (
        <div className="p-4 rounded-xl bg-[#0e0c0a] border border-[#292524] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#292524]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <span className="text-xs font-mono text-[#fafaf9]">Node-Based Intelligence</span>
            </div>
            <span className="text-[10px] font-mono text-cyan-300">Zero Cloud Code</span>
          </div>

          {/* Miniature Node Pipeline */}
          <div className="flex items-center gap-2 text-xs">
            <div className="flex-1 p-2 rounded-lg bg-[#141210] border border-[#292524] text-center">
              <div className="text-[10px] font-mono text-[#78716c]">Trigger</div>
              <div className="text-xs font-semibold text-[#fafaf9] truncate">On Note Save</div>
            </div>
            <span className="text-cyan-400 font-bold">→</span>
            <div className="flex-1 p-2 rounded-lg bg-[#1a1723] border border-cyan-500/30 text-center">
              <div className="text-[10px] font-mono text-cyan-400">AI Model</div>
              <div className="text-xs font-semibold text-white truncate">Claude 3.5</div>
            </div>
            <span className="text-cyan-400 font-bold">→</span>
            <div className="flex-1 p-2 rounded-lg bg-[#141210] border border-[#292524] text-center">
              <div className="text-[10px] font-mono text-[#78716c]">Action</div>
              <div className="text-xs font-semibold text-[#fafaf9] truncate">Canvas Sync</div>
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
        <div className="p-4 rounded-xl bg-[#0e0c0a] border border-[#292524] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#292524]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono text-[#fafaf9]">Local-First Storage</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400">100% Offline</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-lg bg-[#141210] border border-[#292524]">
              <div className="text-[10px] font-mono text-[#78716c]">Database</div>
              <div className="text-xs font-semibold text-emerald-300 font-mono">SQLite + CRDT</div>
            </div>
            <div className="p-2 rounded-lg bg-[#141210] border border-[#292524]">
              <div className="text-[10px] font-mono text-[#78716c]">Self-Hosting</div>
              <div className="text-xs font-semibold text-[#fafaf9] font-mono">Docker Native</div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#0b0d14] relative border-t border-white/[0.08] select-none">
      <div className="strand-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 md:mb-18"
        >
          <div className="text-xs font-mono text-[#7a8296] mb-3 flex items-center gap-2">
            <span>Architectural principles</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#eef0f5] leading-[1.08] mb-4">
            Not another fragmented tool.{" "}
            <span className="font-serif italic font-normal text-[#a3a9b8] block sm:inline">
              Your entire workspace.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#a3a9b8] leading-relaxed font-normal">
            Your ideas, system designs, and automation pipelines live in one cohesive, deterministic canvas.
          </p>
        </motion.div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setActiveCard(pillar.id)}
              onMouseLeave={() => setActiveCard(null)}
              className="group relative p-6 sm:p-7 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/20 transition-colors flex flex-col justify-between overflow-hidden shadow-sm"
            >
              <div className="relative z-10 space-y-6">
                {/* Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium text-[#7a8296] px-2 py-0.5 rounded bg-[#1a1e28] border border-white/[0.08]">
                    {pillar.badge}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-[#38bdf8] transition-colors" />
                </div>

                {/* Preview Mockup Box */}
                <div>{pillar.preview}</div>

                {/* Content */}
                <div>
                  <h3 className="text-lg font-medium text-[#eef0f5] mb-2 tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#a3a9b8] leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="relative z-10 pt-4 mt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#7a8296] group-hover:text-[#eef0f5] transition-colors">
                <span>Explore capability</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
