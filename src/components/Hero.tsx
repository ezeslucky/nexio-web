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
import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Float3D,
  DepthGridBackdrop,
} from "./Motion3D";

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
    <section className="relative pt-24 md:pt-32 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-[#fff8f1] to-[#ffedd5]/65">
      {/* 3D Animated Perspective Grid Floor & Horizon Glow */}
      <DepthGridBackdrop accentColor="rgba(251, 146, 60, 0.24)" />
      {/* Subtle Technical Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="strand-container relative z-10">
        {/* Header Eyebrow & Announcement Badge */}
        <div className="flex flex-col items-center text-center">
          {/* Top Announcement Pill */}
          <Link
            href="/logging-sentinel"
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/90 hover:bg-orange-50 border border-orange-200/80 text-xs font-mono text-[#57534e] shadow-sm transition-colors group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
            <span className="text-[#1c1917] font-medium text-[11px] flex-shrink-0">
              Observability Sentinel
            </span>
            <span className="text-orange-300 hidden sm:inline">·</span>
            <span className="text-[#78716c] group-hover:text-[#1c1917] transition-colors truncate hidden sm:inline">
              AST repo scanner detecting missing logs &amp; generating patches
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#78716c] group-hover:text-orange-600 transition-transform group-hover:translate-x-0.5 flex-shrink-0" />
          </Link>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-mono text-orange-700/80 mb-3 flex items-center gap-2"
          >
            <span>Local-first technical architecture studio</span>
          </motion.div>

          {/* Main Headline with Solid Text and Italic Display Accent */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] text-[#1c1917] leading-[1.08] mb-6 px-2"
          >
            Your entire architecture.{" "}
            <span className="font-serif italic font-normal text-orange-600 block sm:inline">
              One procedural canvas.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-sm sm:text-base md:text-lg text-[#57534e] leading-relaxed mb-6 font-normal"
          >
            Nexio unifies system specifications, technical diagrams, and deterministically executed AI pipelines on an offline-first SQLite surface.
          </motion.p>

          {/* 1-Click Install Command Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="flex items-center gap-2 mb-8 px-3.5 py-1.5 rounded-lg bg-white/95 border border-orange-200/80 shadow-sm"
          >
            <span className="text-orange-500 font-mono text-xs">$</span>
            <code className="font-mono text-xs text-[#1c1917]">curl -fsSL https://get.technexio.me | sh</code>
            <button
              onClick={() => {
                navigator.clipboard.writeText("curl -fsSL https://get.technexio.me | sh");
                setCopiedCli(true);
                setTimeout(() => setCopiedCli(false), 2000);
              }}
              className="p-1 rounded hover:bg-orange-50 text-[#78716c] hover:text-orange-600 transition-colors ml-1"
              title="Copy install command"
            >
              {copiedCli ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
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
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/25 transition-all"
            >
              <span>Launch Studio</span>
              <span className="font-mono">&gt;</span>
            </a>

            <a
              href="https://github.com/ezeslucky/nexio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium text-[#1c1917] bg-white hover:bg-orange-50 border border-orange-200 shadow-sm transition-colors"
            >
              <Github className="w-4 h-4 text-[#78716c]" />
              <span>GitHub</span>
              <span className="font-mono text-xs text-orange-600 ml-1 tabular-nums">★ {formattedStars}</span>
            </a>
          </motion.div>

          {/* Supporting Line */}
          <div className="flex items-center gap-3 text-xs font-mono text-[#78716c]">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Open source (Apache 2.0)
            </span>
            <span>·</span>
            <span>Local-first SQLite</span>
            <span>·</span>
            <span>CRDT Multi-cursor</span>
          </div>
        </div>

        {/* Master Showcase: The Unified Nexio Interface */}
        <PerspectiveStage perspective={1600}>
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: "preserve-3d" }}
            className="mt-12 relative"
          >
            {/* Outer Frame with 3D Tilt & Rim Lighting */}
            <Tilt3DCard
              intensity={3.5}
              glowColor="rgba(251, 146, 60, 0.16)"
              className="rounded-2xl border border-orange-200/80 bg-white overflow-hidden shadow-[0_32px_90px_-20px_rgba(194,65,12,0.2)]"
            >
            {/* Window Chrome Header */}
            <div className="flex items-center justify-between h-11 px-4 bg-[#fff7ed] border-b border-orange-200/70">
              {/* Left: macOS dots & Breadcrumbs */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-200" />
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#57534e]">
                  <span className="text-[#78716c]">workspace</span>
                  <span>/</span>
                  <span className="text-[#1c1917] font-medium">Architecture &amp; Pipeline</span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 font-mono ml-1">
                    Live
                  </span>
                </div>
              </div>

              {/* Center: View Switcher */}
              <div className="flex items-center p-0.5 bg-white border border-orange-200/80 rounded-lg">
                {(["canvas", "doc", "workflow", "presentation"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                      activeTab === tab
                        ? "bg-orange-500 text-white font-medium shadow-sm"
                        : "text-[#78716c] hover:text-[#1c1917]"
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
                  <span className="w-6 h-6 rounded-full bg-orange-500 border border-white text-[10px] font-bold flex items-center justify-center text-white" title="Elena (AI Lead)">
                    EL
                  </span>
                  <span className="w-6 h-6 rounded-full bg-amber-500 border border-white text-[10px] font-bold flex items-center justify-center text-white" title="Marcus (Design)">
                    MT
                  </span>
                  <span className="w-6 h-6 rounded-full bg-emerald-500 border border-white text-[10px] font-bold flex items-center justify-center text-white" title="Kenji (Backend)">
                    KJ
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-white border border-orange-200 rounded-md px-1.5 py-0.5 text-xs text-[#57534e] font-mono">
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(50, z - 10))}
                    className="hover:text-orange-600 px-1"
                    title="Zoom Out"
                  >
                    -
                  </button>
                  <span>{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(150, z + 10))}
                    className="hover:text-orange-600 px-1"
                    title="Zoom In"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Application Body: Canvas Viewport */}
            <div className="relative min-h-[520px] md:min-h-[640px] p-4 sm:p-6 md:p-8 bg-gradient-to-br from-[#ffffff] via-[#fffaf4] to-[#ffedd5]/60 bg-dot-pattern overflow-hidden">
              {/* Dynamic SVG Bezier Interconnection Lines */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="curveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient id="curveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#fb923c" stopOpacity="0.7" />
                  </linearGradient>
                </defs>

                {/* Connection from Document to AI Workflow Node */}
                <path
                  d="M 360 220 C 440 220, 440 160, 520 160"
                  stroke="rgba(234, 88, 12, 0.35)"
                  strokeWidth="1.75"
                  strokeDasharray="6 4"
                  className="animate-flow-line"
                  fill="none"
                />

                {/* Connection from AI Node to Presentation Frame */}
                <path
                  d="M 780 180 C 860 180, 860 300, 940 300"
                  stroke="rgba(249, 115, 22, 0.55)"
                  strokeWidth="1.75"
                  strokeDasharray="6 4"
                  className="animate-flow-line"
                  fill="none"
                />

                {/* Animated Flow Node Pins */}
                <circle cx="440" cy="190" r="3.5" fill="#ea580c" className="animate-pulse" />
                <circle cx="860" cy="240" r="3.5" fill="#f97316" className="animate-pulse" />
              </svg>

              {/* Floating Canvas Elements Grid / Interconnected Layout */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start preserve-3d">
                {/* 1. Left Block: Rich Document & Wiki Block (Col 1-5) */}
                <div className="lg:col-span-5 space-y-4 preserve-3d">
                  {/* Rich Text Knowledge Card */}
                  <Tilt3DCard
                    intensity={6}
                    float
                    floatDelay={0}
                    className="p-4 sm:p-5 rounded-xl bg-white border border-orange-200/80 hover:border-orange-300 transition-colors"
                  >
                    <Layer3D z={16}>
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-orange-100">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-orange-600" />
                        <span className="text-xs font-semibold text-[#1c1917]">Architecture_Specification.md</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#78716c]">Doc #842</span>
                    </div>

                    <h3 className="text-sm font-semibold text-[#1c1917] mb-1.5">
                      Autonomous Intelligence Architecture
                    </h3>
                    <p className="text-xs text-[#57534e] mb-3 leading-relaxed">
                      Nexio fuses real-time vector indexing with an edgeless whiteboard canvas. Nodes communicate across local SQLite databases without cloud roundtrips.
                    </p>

                    {/* Interactive Checklist Block */}
                    <div className="space-y-1.5 p-2.5 rounded-lg bg-[#fff7ed] border border-orange-200/60 text-xs text-[#1c1917]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-xs text-[#57534e]">CRDT offline state synchronization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-xs text-[#57534e]">Node-based event pipeline engine</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CircleDot className="w-3.5 h-3.5 text-orange-500" />
                        <span className="text-xs text-[#1c1917] font-medium">Multimodal AI canvas generation</span>
                      </div>
                    </div>
                    </Layer3D>
                  </Tilt3DCard>

                  {/* Sticky Notes & Quick Idea Block */}
                  <div className="grid grid-cols-2 gap-3 preserve-3d">
                    <Tilt3DCard
                      intensity={9}
                      glowColor="rgba(245, 158, 11, 0.18)"
                      float
                      floatDelay={0.4}
                      className="p-3.5 rounded-xl bg-[#fff7ed] border border-orange-300/70"
                    >
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-2 h-2 rounded-full bg-orange-500" />
                        <span className="text-[10px] font-mono text-orange-700 font-semibold uppercase">Idea Note</span>
                      </div>
                      <p className="text-xs text-[#431407] font-medium leading-relaxed">
                        &quot;Why should canvas and code be separated? Let users write TS inside node logic.&quot;
                      </p>
                    </Tilt3DCard>

                    <Tilt3DCard
                      intensity={9}
                      glowColor="rgba(251, 146, 60, 0.18)"
                      float
                      floatDelay={0.8}
                      className="p-3.5 rounded-xl bg-white border border-amber-300/70"
                    >
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        <span className="text-[10px] font-mono text-amber-700 font-semibold uppercase">Sprint Goal</span>
                      </div>
                      <p className="text-xs text-[#451a03] font-medium leading-relaxed">
                        Zero friction from outline doc to 16:9 interactive slide canvas.
                      </p>
                    </Tilt3DCard>
                  </div>
                </div>

                {/* 2. Center/Right: Node-Based AI Workflow & Slide Presentation (Col 6-12) */}
                <div className="lg:col-span-7 space-y-4 preserve-3d">
                  {/* Visual Node-Based Workflow Frame */}
                  <Tilt3DCard
                    intensity={5}
                    glowColor="rgba(249, 115, 22, 0.16)"
                    className="p-4 sm:p-5 rounded-xl bg-white/95 border border-orange-200/80 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-orange-100">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-orange-500" />
                        <span className="text-xs font-semibold text-[#1c1917]">Live Node Pipeline: Document Ingest → AI Triage</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-orange-500/10 text-orange-700 border border-orange-500/20 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
                        Active
                      </span>
                    </div>

                    {/* Nodes Visual Array */}
                    <Layer3D z={18} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Node 1: Webhook Trigger */}
                      <Float3D amplitude={2.5} duration={5} delay={0}>
                        <div className="p-3 rounded-lg bg-[#fffaf5] border border-orange-200/80 hover:border-orange-400 transition-all node-3d-slab">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-mono text-orange-600 uppercase font-semibold">Trigger</span>
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          </div>
                          <div className="text-xs font-semibold text-[#1c1917]">Doc Created</div>
                          <div className="text-[11px] text-[#78716c] font-mono mt-1">event.payload.md</div>
                        </div>
                      </Float3D>

                      {/* Node 2: Claude 3.5 Sonnet AI Processor */}
                      <Float3D amplitude={3.5} duration={5.5} delay={0.3}>
                        <div className="p-3 rounded-lg bg-gradient-to-br from-[#fff7ed] to-[#ffedd5] border border-orange-400/70 node-3d-slab relative">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-mono text-orange-700 uppercase font-semibold flex items-center gap-1">
                              <Bot className="w-3 h-3 text-orange-600" />
                              AI Model
                            </span>
                            <span className="text-[10px] font-mono text-emerald-700 font-bold">98ms</span>
                          </div>
                          <div className="text-xs font-semibold text-[#1c1917]">Claude 3.5 Sonnet</div>
                          <div className="text-[11px] text-orange-800/80 font-mono mt-1">Extract tasks & slide deck</div>
                        </div>
                      </Float3D>

                      {/* Node 3: Action Output */}
                      <Float3D amplitude={2.5} duration={5} delay={0.6}>
                        <div className="p-3 rounded-lg bg-[#fffaf5] border border-orange-200/80 hover:border-orange-400 transition-all node-3d-slab">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-mono text-amber-600 uppercase font-semibold">Action</span>
                            <span className="w-2 h-2 rounded-full bg-orange-500" />
                          </div>
                          <div className="text-xs font-semibold text-[#1c1917]">Generate Slides</div>
                          <div className="text-[11px] text-[#78716c] font-mono mt-1">canvas.slides.create()</div>
                        </div>
                      </Float3D>
                    </Layer3D>
                  </Tilt3DCard>

                  {/* AI Assistant Command Bar & Generated Presentation Deck */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 preserve-3d">
                    {/* Multimodal AI Assistant Card */}
                    <Tilt3DCard
                      intensity={8}
                      glowColor="rgba(249, 115, 22, 0.16)"
                      float
                      floatDelay={0.2}
                      className="p-4 rounded-xl bg-white/95 border border-orange-200/80"
                    >
                      <div className="flex items-center gap-2 mb-2.5">
                        <div className="p-1.5 rounded-md bg-gradient-to-tr from-orange-500 to-amber-500 text-white shadow-md">
                          <Sparkles className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-semibold text-[#1c1917]">Nexio Copilot</span>
                      </div>

                      <div className="text-xs text-[#1c1917] p-2.5 rounded-lg bg-[#fff7ed] border border-orange-200/70 mb-2.5 font-mono">
                        <span className="text-orange-600">&gt; </span>
                        {aiPromptInput}
                      </div>

                      <div className="text-[11px] text-[#57534e] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Generated 6 slides, 4 task records & linked knowledge graph</span>
                      </div>
                    </Tilt3DCard>

                    {/* Slide Deck Canvas Card Preview */}
                    <Tilt3DCard
                      intensity={8}
                      glowColor="rgba(245, 158, 11, 0.18)"
                      float
                      floatDelay={0.7}
                      className="p-4 rounded-xl bg-gradient-to-br from-white to-[#ffedd5]/80 border border-orange-300/70 relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase text-orange-600 font-semibold">Slide 01 / 06</span>
                        <span className="text-[10px] font-mono text-[#78716c]">16:9 Canvas</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#1c1917] mb-1">
                        Nexio: The Knowledge OS
                      </h4>
                      <p className="text-[11px] text-[#57534e] line-clamp-2">
                        Zero fragmented tabs. One infinite canvas for writing, planning, and AI automation.
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-orange-500/10 text-orange-700 border border-orange-500/20">
                          Export to PDF
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white border border-orange-200 text-[#1c1917]">
                          Present ↗
                        </span>
                      </div>
                    </Tilt3DCard>
                  </div>
                </div>
              </div>

              {/* Bottom Canvas Floating Toolbar dock */}
              <div className="mt-6 flex items-center justify-between p-2 rounded-xl bg-white/95 border border-orange-200/80 backdrop-blur-xl surface-3d">
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg bg-orange-500 text-white shadow-sm" title="Select Tool">
                    <MousePointer2 className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50" title="Rich Document">
                    <FileText className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50" title="Relational Database">
                    <Database className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50" title="AI Workflow Pipeline">
                    <Zap className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-2 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50" title="Presentation Frame">
                    <Presentation className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#57534e]">
                  <span className="hidden sm:inline">Local SQLite: <span className="text-emerald-600">Encrypted</span></span>
                  <span className="w-1 h-1 rounded-full bg-orange-300" />
                  <span>Latency: <span className="text-orange-600">0.4ms</span></span>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>
        </PerspectiveStage>
      </div>
    </section>
  );
}
