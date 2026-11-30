"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Github,
  Play,
  Layers,
  FileText,
  Cpu,
  Database,
  Presentation,
  Maximize2,
  ZoomIn,
  ZoomOut,
  MousePointer2,
  CheckCircle2,
  Bot,
  Zap,
  Tag,
  CircleDot,
  Terminal,
  Copy,
  Check,
} from "lucide-react";
import { useGithubStars } from "@/hooks/useGithubStars";

interface HeroProps {
  onOpenDemo?: () => void;
}

export default function Hero({ onOpenDemo }: HeroProps) {
  const { formattedStars } = useGithubStars();
  const [activeTab, setActiveTab] = useState<"canvas" | "doc" | "workflow" | "presentation">("canvas");
  const [zoomLevel, setZoomLevel] = useState(100);
  const [selectedNode, setSelectedNode] = useState<string | null>("ai-node");
  const [aiPromptInput, setAiPromptInput] = useState("Synthesize research into slide deck & run triage automation");
  const [copiedCli, setCopiedCli] = useState(false);

  return (
    <section className="relative pt-24 md:pt-32 pb-20 md:pb-28 overflow-hidden bg-[#0b0d14]">
      {/* Subtle Technical Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="strand-container relative z-10">
        {/* Header Eyebrow & Announcement Badge */}
        <div className="flex flex-col items-center text-center">
          {/* Top Announcement Pill */}
          <Link
            href="/logging-sentinel"
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-[#11141c] hover:bg-[#1a1e28] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] transition-colors group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] flex-shrink-0" />
            <span className="text-[#eef0f5] font-medium text-[11px] flex-shrink-0">
              Observability Sentinel
            </span>
            <span className="text-[#7a8296] hidden sm:inline">·</span>
            <span className="text-[#7a8296] group-hover:text-[#a3a9b8] transition-colors truncate hidden sm:inline">
              AST repo scanner detecting missing logs &amp; generating patches
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#7a8296] group-hover:text-[#eef0f5] transition-transform group-hover:translate-x-0.5 flex-shrink-0" />
          </Link>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-mono text-[#7a8296] mb-3 flex items-center gap-2"
          >
            <span>Local-first technical architecture studio</span>
          </motion.div>

          {/* Main Headline with Solid Text and Italic Display Accent */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#eef0f5] leading-[1.08] mb-6 px-2"
          >
            Your entire architecture.{" "}
            <span className="font-serif italic font-normal text-[#a3a9b8] block sm:inline">
              One procedural canvas.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-sm sm:text-base md:text-lg text-[#a3a9b8] leading-relaxed mb-6 font-normal"
          >
            Nexio unifies system specifications, technical diagrams, and deterministically executed AI pipelines on an offline-first SQLite surface.
          </motion.p>

          {/* 1-Click Install Command Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="flex items-center gap-2 mb-8 px-3.5 py-1.5 rounded-lg bg-[#11141c] border border-white/[0.08]"
          >
            <span className="text-[#7a8296] font-mono text-xs">$</span>
            <code className="font-mono text-xs text-[#eef0f5]">curl -fsSL https://get.technexio.me | sh</code>
            <button
              onClick={() => {
                navigator.clipboard.writeText("curl -fsSL https://get.technexio.me | sh");
                setCopiedCli(true);
                setTimeout(() => setCopiedCli(false), 2000);
              }}
              className="p-1 rounded hover:bg-white/5 text-[#7a8296] hover:text-[#eef0f5] transition-colors ml-1"
              title="Copy install command"
            >
              {copiedCli ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </motion.div>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-3 mb-6"
          >
            <a
              href="https://app.technexio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold text-[#0b0d14] bg-[#eef0f5] hover:bg-white transition-colors"
            >
              <span>Launch Studio</span>
              <span className="font-mono">&gt;</span>
            </a>

            <a
              href="https://github.com/ezeslucky/nexio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium text-[#eef0f5] bg-[#11141c] hover:bg-[#1a1e28] border border-white/[0.08] transition-colors"
            >
              <Github className="w-4 h-4 text-[#7a8296]" />
              <span>GitHub</span>
              <span className="font-mono text-xs text-[#a3a9b8] ml-1 tabular-nums">★ {formattedStars}</span>
            </a>
          </motion.div>

          {/* Supporting Line */}
          <div className="flex items-center gap-3 text-xs font-mono text-[#7a8296]">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Open source (Apache 2.0)
            </span>
            <span>·</span>
            <span>Local-first SQLite</span>
            <span>·</span>
            <span>CRDT Multi-cursor</span>
          </div>
        </div>

        {/* Master Showcase: The Unified Nexio Interface */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 relative"
        >
          {/* Outer Frame with Hairline Border */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#07080d] overflow-hidden shadow-2xl">
            {/* Window Chrome Header */}
            <div className="flex items-center justify-between h-11 px-4 bg-[#11141c] border-b border-white/[0.08]">
              {/* Left: macOS dots & Breadcrumbs */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#a3a9b8]">
                  <span className="text-[#7a8296]">workspace</span>
                  <span>/</span>
                  <span className="text-[#eef0f5] font-medium">Architecture &amp; Pipeline</span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono ml-1">
                    Live
                  </span>
                </div>
              </div>

              {/* Center: View Switcher */}
              <div className="flex items-center p-0.5 bg-[#07080d] border border-white/[0.08] rounded-lg">
                {(["canvas", "doc", "workflow", "presentation"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                      activeTab === tab
                        ? "bg-[#1a1e28] text-[#eef0f5] font-medium"
                        : "text-[#7a8296] hover:text-[#eef0f5]"
                    }`}
                  >
                    {tab === "canvas" && <Layers className="w-3 h-3" />}
                    {tab === "doc" && <FileText className="w-3 h-3" />}
                    {tab === "workflow" && <Zap className="w-3 h-3" />}
                    {tab === "presentation" && <Presentation className="w-3 h-3" />}
                    <span className="hidden md:inline capitalize">{tab}</span>
                  </button>
                ))}
              </div>

              {/* Right: Zoom controls & Presence */}
              <div className="flex items-center gap-3">
                <div className="hidden lg:flex items-center -space-x-1.5">
                  <span className="w-6 h-6 rounded-full bg-violet-600 border border-[#161412] text-[10px] font-bold flex items-center justify-center text-white" title="Elena (AI Lead)">
                    EL
                  </span>
                  <span className="w-6 h-6 rounded-full bg-cyan-600 border border-[#161412] text-[10px] font-bold flex items-center justify-center text-white" title="Marcus (Design)">
                    MT
                  </span>
                  <span className="w-6 h-6 rounded-full bg-emerald-600 border border-[#161412] text-[10px] font-bold flex items-center justify-center text-white" title="Kenji (Backend)">
                    KJ
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-[#0c0a09] border border-[#292524] rounded-md px-1.5 py-0.5 text-xs text-[#a6a09b] font-mono">
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(50, z - 10))}
                    className="hover:text-white px-1"
                    title="Zoom Out"
                  >
                    -
                  </button>
                  <span>{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(150, z + 10))}
                    className="hover:text-white px-1"
                    title="Zoom In"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Application Body: Canvas Viewport */}
            <div className="relative min-h-[520px] md:min-h-[640px] p-4 sm:p-6 md:p-8 bg-[#0e0c0a] bg-dot-pattern overflow-hidden">
              {/* Dynamic SVG Bezier Interconnection Lines */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="curveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient id="curveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.7" />
                  </linearGradient>
                </defs>

                {/* Connection from Document to AI Workflow Node */}
                <path
                  d="M 360 220 C 440 220, 440 160, 520 160"
                  stroke="rgba(238, 240, 245, 0.15)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  fill="none"
                />

                {/* Connection from AI Node to Presentation Frame */}
                <path
                  d="M 780 180 C 860 180, 860 300, 940 300"
                  stroke="rgba(56, 189, 248, 0.4)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  fill="none"
                />

                {/* Flow Node Pins (Static, Instrument Grade) */}
                <circle cx="440" cy="190" r="3" fill="#eef0f5" />
                <circle cx="860" cy="240" r="3" fill="#38bdf8" />
              </svg>

              {/* Floating Canvas Elements Grid / Interconnected Layout */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* 1. Left Block: Rich Document & Wiki Block (Col 1-5) */}
                <div className="lg:col-span-5 space-y-4">
                  {/* Rich Text Knowledge Card */}
                  <div className="p-4 sm:p-5 rounded-xl bg-[#11141c] border border-white/[0.08] shadow-sm hover:border-white/20 transition-colors">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#7a8296]" />
                        <span className="text-xs font-semibold text-[#eef0f5]">Architecture_Specification.md</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#7a8296]">Doc #842</span>
                    </div>

                    <h3 className="text-sm font-semibold text-[#eef0f5] mb-1.5">
                      Autonomous Intelligence Architecture
                    </h3>
                    <p className="text-xs text-[#a3a9b8] mb-3 leading-relaxed">
                      Nexio fuses real-time vector indexing with an edgeless whiteboard canvas. Nodes communicate across local SQLite databases without cloud roundtrips.
                    </p>

                    {/* Interactive Checklist Block */}
                    <div className="space-y-1.5 p-2.5 rounded-lg bg-[#07080d] border border-white/[0.08] text-xs text-[#eef0f5]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-xs text-[#a3a9b8]">CRDT offline state synchronization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-xs text-[#a3a9b8]">Node-based event pipeline engine</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CircleDot className="w-3.5 h-3.5 text-[#38bdf8]" />
                        <span className="text-xs text-[#eef0f5] font-medium">Multimodal AI canvas generation</span>
                      </div>
                    </div>
                  </div>

                  {/* Sticky Notes & Quick Idea Block */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#1f1a14] border border-amber-500/30 shadow-sm">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        <span className="text-[10px] font-mono text-amber-300 font-semibold uppercase">Idea Note</span>
                      </div>
                      <p className="text-xs text-amber-100 font-medium leading-relaxed">
                        &quot;Why should canvas and code be separated? Let users write TS inside node logic.&quot;
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#161c1d] border border-cyan-500/30 shadow-sm">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span className="text-[10px] font-mono text-cyan-300 font-semibold uppercase">Sprint Goal</span>
                      </div>
                      <p className="text-xs text-cyan-100 font-medium leading-relaxed">
                        Zero friction from outline doc to 16:9 interactive slide canvas.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Center/Right: Node-Based AI Workflow & Slide Presentation (Col 6-12) */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Visual Node-Based Workflow Frame */}
                  <div className="p-4 sm:p-5 rounded-xl bg-[#141210]/95 border border-[#292524] shadow-card backdrop-blur-md">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#292524]">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs font-semibold text-[#fafaf9]">Live Node Pipeline: Document Ingest → AI Triage</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        Active
                      </span>
                    </div>

                    {/* Nodes Visual Array */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Node 1: Webhook Trigger */}
                      <div className="p-3 rounded-lg bg-[#0c0a09] border border-[#292524] hover:border-[#44403c] transition-all">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-mono text-indigo-400 uppercase font-semibold">Trigger</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                        <div className="text-xs font-semibold text-[#fafaf9]">Doc Created</div>
                        <div className="text-[11px] text-[#78716c] font-mono mt-1">event.payload.md</div>
                      </div>

                      {/* Node 2: Claude 3.5 Sonnet AI Processor */}
                      <div className="p-3 rounded-lg bg-[#1a1523] border border-violet-500/40 shadow-sm relative">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-mono text-violet-300 uppercase font-semibold flex items-center gap-1">
                            <Bot className="w-3 h-3 text-violet-400" />
                            AI Model
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400 font-bold">98ms</span>
                        </div>
                        <div className="text-xs font-semibold text-[#fafaf9]">Claude 3.5 Sonnet</div>
                        <div className="text-[11px] text-violet-300/80 font-mono mt-1">Extract tasks & slide deck</div>
                      </div>

                      {/* Node 3: Action Output */}
                      <div className="p-3 rounded-lg bg-[#0c0a09] border border-[#292524] hover:border-[#44403c] transition-all">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold">Action</span>
                          <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        </div>
                        <div className="text-xs font-semibold text-[#fafaf9]">Generate Slides</div>
                        <div className="text-[11px] text-[#78716c] font-mono mt-1">canvas.slides.create()</div>
                      </div>
                    </div>
                  </div>

                  {/* AI Assistant Command Bar & Generated Presentation Deck */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Multimodal AI Assistant Card */}
                    <div className="p-4 rounded-xl bg-[#141210]/95 border border-[#292524] shadow-card">
                      <div className="flex items-center gap-2 mb-2.5">
                        <div className="p-1.5 rounded-md bg-gradient-to-tr from-indigo-600 to-violet-500 text-white">
                          <Sparkles className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-semibold text-[#fafaf9]">Nexio Copilot</span>
                      </div>

                      <div className="text-xs text-[#fafaf9] p-2.5 rounded-lg bg-[#0c0a09] border border-[#292524] mb-2.5 font-mono">
                        <span className="text-indigo-400">&gt; </span>
                        {aiPromptInput}
                      </div>

                      <div className="text-[11px] text-[#a6a09b] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Generated 6 slides, 4 task records & linked knowledge graph</span>
                      </div>
                    </div>

                    {/* Slide Deck Canvas Card Preview */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-[#181614] to-[#12100e] border border-indigo-500/30 shadow-card relative overflow-hidden">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase text-indigo-400 font-semibold">Slide 01 / 06</span>
                        <span className="text-[10px] font-mono text-[#78716c]">16:9 Canvas</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#fafaf9] mb-1">
                        Nexio: The Knowledge OS
                      </h4>
                      <p className="text-[11px] text-[#a6a09b] line-clamp-2">
                        Zero fragmented tabs. One infinite canvas for writing, planning, and AI automation.
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                          Export to PDF
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#292524] text-[#fafaf9]">
                          Present ↗
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Canvas Floating Toolbar dock */}
              <div className="mt-6 flex items-center justify-between p-2 rounded-xl bg-[#161412]/90 border border-[#292524] backdrop-blur-xl">
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg bg-indigo-600 text-white shadow-sm" title="Select Tool">
                    <MousePointer2 className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#a6a09b] hover:text-[#fafaf9] hover:bg-[#201d1a]" title="Rich Document">
                    <FileText className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#a6a09b] hover:text-[#fafaf9] hover:bg-[#201d1a]" title="Relational Database">
                    <Database className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#a6a09b] hover:text-[#fafaf9] hover:bg-[#201d1a]" title="AI Workflow Pipeline">
                    <Zap className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#a6a09b] hover:text-[#fafaf9] hover:bg-[#201d1a]" title="Presentation Frame">
                    <Presentation className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#a6a09b]">
                  <span className="hidden sm:inline">Local SQLite: <span className="text-emerald-400">Encrypted</span></span>
                  <span className="w-1 h-1 rounded-full bg-[#78716c]" />
                  <span>Latency: <span className="text-indigo-400">0.4ms</span></span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
