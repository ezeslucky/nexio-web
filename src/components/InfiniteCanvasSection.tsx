"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MousePointer,
  Hand,
  Type,
  Square,
  Sparkles,
  Presentation,
  Database,
  ArrowUpRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  FileText,
  Share2,
  CheckCircle2,
  Tag,
  Circle,
  HelpCircle,
} from "lucide-react";

import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";

export default function InfiniteCanvasSection() {
  const [selectedBlock, setSelectedBlock] = useState<string>("document");
  const [zoom, setZoom] = useState(100);
  const [activeTool, setActiveTool] = useState<string>("select");

  return (
    <motion.section
      id="canvas"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-24 md:py-32 bg-gradient-to-b from-[#fff7ed] via-white to-[#ffedd5]/50 relative border-t border-orange-200/70 overflow-hidden"
    >
      <div className="strand-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-orange-200 text-xs font-mono text-orange-700 shadow-sm">
              <span>Edgeless spatial canvas</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.03em] text-[#1c1917]">
              Think beyond{" "}
              <span className="font-serif italic font-normal text-orange-600">
                linear documents.
              </span>
            </h2>
            <p className="text-sm md:text-base text-[#57534e] leading-relaxed">
              Every system idea deserves spatial room to grow. Combine architectural specifications, connected schemas, structured tables, and frame slides on a single coordinate plane.
            </p>
          </div>

          {/* Quick Capability Tags */}
          <div className="flex flex-wrap gap-2 text-xs font-mono text-[#78716c]">
            <span className="px-2.5 py-1 rounded-md bg-white border border-orange-200/80 text-[#57534e]">
              Infinite Zoom
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white border border-orange-200/80 text-[#57534e]">
              Spatial Mind Maps
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white border border-orange-200/80 text-[#57534e]">
              16:9 Presentation Frames
            </span>
          </div>
        </div>

        {/* Interactive Infinite Canvas Mockup */}
        <PerspectiveStage perspective={1600}>
        <Reveal3D>
        <Tilt3DCard
          intensity={3}
          glowColor="rgba(251, 146, 60, 0.16)"
          className="relative rounded-xl border border-orange-200/80 bg-white overflow-hidden"
        >
          {/* Canvas Top Bar */}
          <div className="flex items-center justify-between h-11 px-4 bg-[#fff7ed] border-b border-orange-200/70">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-xs font-mono text-[#1c1917]">Canvas: Strategic Architecture Map</span>
              <span className="text-xs text-[#78716c] font-mono hidden sm:inline">| 24 Blocks Connected</span>
            </div>

            {/* Canvas Zoom & Tool Controls */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white border border-orange-200 rounded-md px-2 py-0.5 text-xs font-mono text-[#57534e]">
                <button
                  onClick={() => setZoom((z) => Math.max(50, z - 10))}
                  className="hover:text-orange-600 px-1 font-mono"
                >
                  -
                </button>
                <span className="px-1 text-[#1c1917] tabular-nums">{zoom}%</span>
                <button
                  onClick={() => setZoom((z) => Math.min(150, z + 10))}
                  className="hover:text-orange-600 px-1 font-mono"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => setZoom(100)}
                className="hidden sm:inline-block px-2 py-0.5 text-xs font-mono text-[#78716c] hover:text-[#1c1917] bg-white border border-orange-200 rounded-md"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Interactive Canvas Surface */}
          <div className="relative min-h-[560px] md:min-h-[620px] p-6 sm:p-8 bg-gradient-to-br from-[#ffffff] via-[#fffaf4] to-[#ffedd5]/65 bg-dot-pattern overflow-hidden">
            {/* SVG Connector Lines connecting canvas blocks */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 380 200 C 480 200, 480 320, 580 320"
                stroke="#f97316"
                strokeWidth="1.75"
                strokeDasharray="6 4"
                className="animate-flow-line"
                fill="none"
              />
              <path
                d="M 880 260 C 960 260, 960 160, 1040 160"
                stroke="#f59e0b"
                strokeWidth="1.75"
                strokeDasharray="6 4"
                className="animate-flow-line"
                fill="none"
              />
              <circle cx="480" cy="260" r="3.5" fill="#f97316" className="animate-pulse" />
              <circle cx="960" cy="210" r="3.5" fill="#f59e0b" className="animate-pulse" />
            </svg>

            {/* Floating Blocks Layout */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start preserve-3d">
              {/* Block 1: Structured Document Block */}
              <Tilt3DCard
                intensity={6}
                float
                floatDelay={0}
                glowColor="rgba(249, 115, 22, 0.16)"
                onClick={() => setSelectedBlock("document")}
                className={`md:col-span-5 p-5 rounded-2xl bg-white/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "document"
                    ? "border-orange-400 shadow-[0_0_24px_rgba(249,115,22,0.2)] ring-1 ring-orange-400"
                    : "border-orange-200/80 hover:border-orange-300"
                }`}
              >
                <Layer3D z={16}>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-orange-100">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-semibold font-mono text-[#1c1917]">2026 Core Architecture.doc</span>
                  </div>
                  <span className="text-[10px] font-mono text-orange-700 px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200">
                    Live Markdown
                  </span>
                </div>

                <div className="space-y-2.5 text-xs font-mono">
                  <h4 className="text-sm font-bold text-[#1c1917]">
                    1. Zero-Latency Spatial Document
                  </h4>
                  <p className="text-[#57534e] leading-relaxed">
                    Unlike standard linear documents, any paragraph in Nexio can be detached onto the canvas, grouped into a diagram, or turned into a slide.
                  </p>

                  <div className="p-3 rounded-lg bg-[#1c1917] border border-orange-950/20 font-mono text-[11px] text-[#fafaf9]">
                    <span className="text-orange-300">const</span> canvas = <span className="text-amber-300">new</span> NexioCanvas();
                    <br />
                    canvas.<span className="text-emerald-400">embedDoc</span>(&quot;Architecture.doc&quot;);
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Synchronized with Local SQLite &amp; CRDT engine</span>
                  </div>
                </div>
                </Layer3D>
              </Tilt3DCard>

              {/* Block 2: Relational Database & Kanban Board */}
              <Tilt3DCard
                intensity={6}
                float
                floatDelay={0.4}
                glowColor="rgba(251, 146, 60, 0.16)"
                onClick={() => setSelectedBlock("database")}
                className={`md:col-span-7 p-5 rounded-2xl bg-white/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "database"
                    ? "border-orange-500 shadow-[0_0_24px_rgba(249,115,22,0.2)] ring-1 ring-orange-500"
                    : "border-orange-200/80 hover:border-orange-300"
                }`}
              >
                <Layer3D z={16}>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-orange-100">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-orange-600" />
                    <span className="text-xs font-semibold font-mono text-[#1c1917]">Sprint Deliverables Board</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-[#78716c]">Multi-View: Kanban</span>
                  </div>
                </div>

                {/* 3 Kanban Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                  <div className="p-3 rounded-xl bg-[#fff7ed] border border-orange-200/70">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono text-[#78716c] uppercase font-semibold">To Do (4)</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-orange-200/70 text-xs text-[#1c1917] mb-2">
                      Offline Vector Cache
                      <div className="text-[10px] text-[#78716c] font-mono mt-1">P1 · High</div>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-orange-200/70 text-xs text-[#1c1917]">
                      Canvas Zoom Engine
                      <div className="text-[10px] text-[#78716c] font-mono mt-1">P2 · Medium</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#fff7ed] border border-orange-300/80">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono text-orange-600 uppercase font-semibold">In Progress (2)</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-orange-300 text-xs text-[#1c1917]">
                      AI Workflow Nodes
                      <div className="text-[10px] text-orange-600 font-mono mt-1">Active Exec</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#fff7ed] border border-emerald-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono text-emerald-700 uppercase font-semibold">Done (12)</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-emerald-200 text-xs text-[#57534e]">
                      CRDT Multi-Cursor
                      <div className="text-[10px] text-emerald-700 font-mono mt-1">Verified ✓</div>
                    </div>
                  </div>
                </div>
                </Layer3D>
              </Tilt3DCard>

              {/* Block 3: Presentation Slide Frame Card */}
              <Tilt3DCard
                intensity={6}
                float
                floatDelay={0.8}
                glowColor="rgba(249, 115, 22, 0.16)"
                onClick={() => setSelectedBlock("slide")}
                className={`md:col-span-6 p-5 rounded-2xl bg-white/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "slide"
                    ? "border-orange-500 shadow-[0_0_24px_rgba(249,115,22,0.2)] ring-1 ring-orange-500"
                    : "border-orange-200/80 hover:border-orange-300"
                }`}
              >
                <Layer3D z={16}>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-orange-100">
                  <div className="flex items-center gap-2">
                    <Presentation className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-semibold font-mono text-[#1c1917]">Slide Frame: Pitch Deck</span>
                  </div>
                  <span className="text-[10px] font-mono text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded">
                    Aspect 16:9
                  </span>
                </div>

                <div className="p-5 rounded-xl bg-gradient-to-br from-[#fff7ed] to-[#ffedd5] border border-orange-200 text-center space-y-2">
                  <div className="text-[10px] font-mono text-orange-700 uppercase tracking-widest font-semibold">
                    Slide 03 / The Unified Knowledge OS
                  </div>
                  <h3 className="text-lg font-bold text-[#1c1917] font-mono">
                    One Surface. Every Workstream.
                  </h3>
                  <p className="text-xs text-[#57534e] font-mono max-w-sm mx-auto">
                    Replace 5 fragmented subscriptions with one cohesive local-first intelligence operating system.
                  </p>
                </div>
                </Layer3D>
              </Tilt3DCard>

              {/* Block 4: Spatial Sticky Notes & Mind Map */}
              <Tilt3DCard
                intensity={6}
                float
                floatDelay={1.1}
                glowColor="rgba(255, 147, 103, 0.18)"
                onClick={() => setSelectedBlock("notes")}
                className={`md:col-span-6 p-5 rounded-2xl bg-white/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "notes"
                    ? "border-orange-500 shadow-[0_0_24px_rgba(249,115,22,0.2)] ring-1 ring-orange-500"
                    : "border-orange-200/80 hover:border-orange-300"
                }`}
              >
                <Layer3D z={16}>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-orange-100">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-semibold font-mono text-[#1c1917]">Spatial Brainstorming</span>
                  </div>
                  <span className="text-[10px] font-mono text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded">
                    Sticky Cluster
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono">
                  <div className="p-3 rounded-xl bg-[#fff7ed] border border-orange-300/80">
                    <div className="text-[10px] font-mono text-orange-700 font-semibold mb-1">
                      USER FEEDBACK
                    </div>
                    <p className="text-xs text-[#431407] leading-snug">
                      &quot;The ability to convert our Notion doc into an architecture board with one hotkey is magical.&quot;
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-300/80">
                    <div className="text-[10px] font-mono text-amber-700 font-semibold mb-1">
                      AI AUTOMATION
                    </div>
                    <p className="text-xs text-[#451a03] leading-snug">
                      &quot;Connect webhooks straight into canvas blocks. No complex glue scripts required.&quot;
                    </p>
                  </div>
                </div>
                </Layer3D>
              </Tilt3DCard>
            </div>

            {/* Contextual Dock */}
            <div className="mt-8 flex items-center justify-center">
              <div className="flex items-center gap-1.5 p-2 rounded-2xl bg-white border border-orange-200 shadow-xl backdrop-blur-xl surface-3d">
                <button
                  onClick={() => setActiveTool("select")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "select"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50"
                  }`}
                  title="Selection Cursor"
                >
                  <MousePointer className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("hand")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "hand"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50"
                  }`}
                  title="Pan Hand"
                >
                  <Hand className="w-4 h-4" />
                </button>
                <div className="w-px h-5 bg-orange-200" />
                <button
                  onClick={() => setActiveTool("text")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "text"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50"
                  }`}
                  title="Text & Document"
                >
                  <Type className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("shape")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "shape"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50"
                  }`}
                  title="Shape & Frame"
                >
                  <Square className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("db")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "db"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50"
                  }`}
                  title="Database Table"
                >
                  <Database className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("ai")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "ai"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917] hover:bg-orange-50"
                  }`}
                  title="Nexio AI Copilot"
                >
                  <Sparkles className="w-4 h-4 text-orange-500" />
                </button>
              </div>
            </div>
          </div>
        </Tilt3DCard>
        </Reveal3D>
        </PerspectiveStage>
      </div>
    </motion.section>
  );
}
