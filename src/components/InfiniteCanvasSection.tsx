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

export default function InfiniteCanvasSection() {
  const [selectedBlock, setSelectedBlock] = useState<string>("document");
  const [zoom, setZoom] = useState(100);
  const [activeTool, setActiveTool] = useState<string>("select");

  return (
    <motion.section
      id="canvas"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 md:py-32 bg-[#000000] relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#D7AFFF]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#FF9367]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="strand-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D7AFFF]/10 border border-[#D7AFFF]/30 text-xs font-mono text-[#D7AFFF] tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#D7AFFF] animate-pulse" />
              <span>EDGELESS CANVAS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#fafaf9]">
              Think Beyond{" "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF9367] via-[#D7AFFF] to-[#38bdf8]">
                Linear Documents.
              </span>
            </h2>
            <p className="text-sm md:text-base text-neutral-400 font-mono leading-relaxed">
              Every idea deserves spatial room to grow. Combine writing, technical diagrams, structured tables, embedded pages, and slides on a single infinite coordinate plane.
            </p>
          </div>

          {/* Quick Capability Tags */}
          <div className="flex flex-wrap gap-2 text-xs font-mono text-neutral-400">
            <span className="px-3 py-1.5 rounded-lg bg-[#0d0e12] border border-white/[0.08] text-neutral-300">
              Infinite Zoom
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#0d0e12] border border-white/[0.08] text-neutral-300">
              Spatial Mind Maps
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#0d0e12] border border-white/[0.08] text-neutral-300">
              16:9 Presentation Frames
            </span>
          </div>
        </div>

        {/* Interactive Infinite Canvas Mockup */}
        <div className="relative rounded-2xl md:rounded-3xl border border-white/[0.1] bg-[#0d0e12] shadow-mockup overflow-hidden memorable-rim-light">
          {/* Canvas Top Bar */}
          <div className="flex items-center justify-between h-12 px-4 sm:px-6 bg-[#08090c] border-b border-white/[0.08]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D7AFFF]" />
              <span className="text-xs font-medium font-mono text-[#fafaf9]">Canvas: Strategic Knowledge Map</span>
              <span className="text-xs text-neutral-500 font-mono hidden sm:inline">| 24 Blocks Connected</span>
            </div>

            {/* Canvas Zoom & Tool Controls */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-black border border-white/[0.08] rounded-lg px-2 py-1 text-xs font-mono text-neutral-400">
                <button
                  onClick={() => setZoom((z) => Math.max(50, z - 10))}
                  className="hover:text-white px-1 font-bold"
                >
                  -
                </button>
                <span className="px-1 text-white">{zoom}%</span>
                <button
                  onClick={() => setZoom((z) => Math.min(150, z + 10))}
                  className="hover:text-white px-1 font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => setZoom(100)}
                className="hidden sm:inline-block px-2.5 py-1 text-xs font-mono text-neutral-400 hover:text-white bg-black border border-white/[0.08] rounded-lg"
              >
                Reset Zoom
              </button>
            </div>
          </div>

          {/* Interactive Canvas Surface */}
          <div className="relative min-h-[560px] md:min-h-[620px] p-6 sm:p-8 bg-[#000000] bg-dot-pattern overflow-hidden">
            {/* SVG Connector Lines connecting canvas blocks */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 380 200 C 480 200, 480 320, 580 320"
                stroke="#D7AFFF"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M 880 260 C 960 260, 960 160, 1040 160"
                stroke="#38bdf8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <circle cx="480" cy="260" r="3" fill="#D7AFFF" />
              <circle cx="960" cy="210" r="3" fill="#38bdf8" />
            </svg>

            {/* Floating Blocks Layout */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Block 1: Structured Document Block */}
              <div
                onClick={() => setSelectedBlock("document")}
                className={`md:col-span-5 p-5 rounded-2xl bg-[#0d0e12]/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "document"
                    ? "border-[#D7AFFF] shadow-[0_0_20px_rgba(215,175,255,0.2)] ring-1 ring-[#D7AFFF]"
                    : "border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#D7AFFF]" />
                    <span className="text-xs font-semibold font-mono text-[#fafaf9]">2026 Core Architecture.doc</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#D7AFFF] px-1.5 py-0.5 rounded bg-[#D7AFFF]/10 border border-[#D7AFFF]/20">
                    Live Markdown
                  </span>
                </div>

                <div className="space-y-2.5 text-xs font-mono">
                  <h4 className="text-sm font-bold text-[#fafaf9]">
                    1. Zero-Latency Spatial Document
                  </h4>
                  <p className="text-neutral-400 leading-relaxed">
                    Unlike standard linear documents, any paragraph in Nexio can be detached onto the canvas, grouped into a diagram, or turned into a slide.
                  </p>

                  <div className="p-3 rounded-lg bg-black border border-white/[0.08] font-mono text-[11px] text-[#fafaf9]">
                    <span className="text-[#D7AFFF]">const</span> canvas = <span className="text-[#38bdf8]">new</span> NexioCanvas();
                    <br />
                    canvas.<span className="text-emerald-400">embedDoc</span>(&quot;Architecture.doc&quot;);
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Synchronized with Local SQLite &amp; CRDT engine</span>
                  </div>
                </div>
              </div>

              {/* Block 2: Relational Database & Kanban Board */}
              <div
                onClick={() => setSelectedBlock("database")}
                className={`md:col-span-7 p-5 rounded-2xl bg-[#0d0e12]/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "database"
                    ? "border-[#38bdf8] shadow-[0_0_20px_rgba(56,189,248,0.2)] ring-1 ring-[#38bdf8]"
                    : "border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#38bdf8]" />
                    <span className="text-xs font-semibold font-mono text-[#fafaf9]">Sprint Deliverables Board</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-neutral-400">Multi-View: Kanban</span>
                  </div>
                </div>

                {/* 3 Kanban Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono text-neutral-500 uppercase font-semibold">To Do (4)</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    </div>
                    <div className="p-2 rounded-lg bg-[#121318] border border-white/[0.08] text-xs text-[#fafaf9] mb-2">
                      Offline Vector Cache
                      <div className="text-[10px] text-neutral-500 font-mono mt-1">P1 · High</div>
                    </div>
                    <div className="p-2 rounded-lg bg-[#121318] border border-white/[0.08] text-xs text-[#fafaf9]">
                      Canvas Zoom Engine
                      <div className="text-[10px] text-neutral-500 font-mono mt-1">P2 · Medium</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-black border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono text-[#38bdf8] uppercase font-semibold">In Progress (2)</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                    </div>
                    <div className="p-2 rounded-lg bg-[#0e1620] border border-[#38bdf8]/30 text-xs text-[#fafaf9]">
                      AI Workflow Nodes
                      <div className="text-[10px] text-[#38bdf8] font-mono mt-1">Active Exec</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-black border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono text-emerald-400 uppercase font-semibold">Done (12)</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="p-2 rounded-lg bg-[#121318] border border-white/[0.08] text-xs text-neutral-400">
                      CRDT Multi-Cursor
                      <div className="text-[10px] text-emerald-400 font-mono mt-1">Verified ✓</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Block 3: Presentation Slide Frame Card */}
              <div
                onClick={() => setSelectedBlock("slide")}
                className={`md:col-span-6 p-5 rounded-2xl bg-[#0d0e12]/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "slide"
                    ? "border-[#D7AFFF] shadow-[0_0_20px_rgba(215,175,255,0.2)] ring-1 ring-[#D7AFFF]"
                    : "border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <Presentation className="w-4 h-4 text-[#D7AFFF]" />
                    <span className="text-xs font-semibold font-mono text-[#fafaf9]">Slide Frame: Pitch Deck</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#D7AFFF] bg-[#D7AFFF]/10 border border-[#D7AFFF]/20 px-2 py-0.5 rounded">
                    Aspect 16:9
                  </span>
                </div>

                <div className="p-5 rounded-xl bg-gradient-to-br from-[#161220] to-[#0d0a14] border border-[#D7AFFF]/20 text-center space-y-2">
                  <div className="text-[10px] font-mono text-[#D7AFFF] uppercase tracking-widest font-semibold">
                    Slide 03 / The Unified Knowledge OS
                  </div>
                  <h3 className="text-lg font-bold text-white font-mono">
                    One Surface. Every Workstream.
                  </h3>
                  <p className="text-xs text-neutral-400 font-mono max-w-sm mx-auto">
                    Replace 5 fragmented subscriptions with one cohesive local-first intelligence operating system.
                  </p>
                </div>
              </div>

              {/* Block 4: Spatial Sticky Notes & Mind Map */}
              <div
                onClick={() => setSelectedBlock("notes")}
                className={`md:col-span-6 p-5 rounded-2xl bg-[#0d0e12]/95 border transition-all cursor-pointer backdrop-blur-md ${
                  selectedBlock === "notes"
                    ? "border-[#FF9367] shadow-[0_0_20px_rgba(255,147,103,0.2)] ring-1 ring-[#FF9367]"
                    : "border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FF9367]" />
                    <span className="text-xs font-semibold font-mono text-[#fafaf9]">Spatial Brainstorming</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#FF9367] bg-[#FF9367]/10 border border-[#FF9367]/20 px-2 py-0.5 rounded">
                    Sticky Cluster
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono">
                  <div className="p-3 rounded-xl bg-[#1c130d] border border-[#FF9367]/30">
                    <div className="text-[10px] font-mono text-[#FF9367] font-semibold mb-1">
                      USER FEEDBACK
                    </div>
                    <p className="text-xs text-orange-100/90 leading-snug">
                      &quot;The ability to convert our Notion doc into an architecture board with one hotkey is magical.&quot;
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#181220] border border-[#D7AFFF]/30">
                    <div className="text-[10px] font-mono text-[#D7AFFF] font-semibold mb-1">
                      AI AUTOMATION
                    </div>
                    <p className="text-xs text-purple-100/90 leading-snug">
                      &quot;Connect webhooks straight into canvas blocks. No complex glue scripts required.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contextual Dock */}
            <div className="mt-8 flex items-center justify-center">
              <div className="flex items-center gap-1.5 p-2 rounded-2xl bg-[#0d0e12] border border-white/[0.1] shadow-2xl backdrop-blur-xl">
                <button
                  onClick={() => setActiveTool("select")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "select"
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="Selection Cursor"
                >
                  <MousePointer className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("hand")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "hand"
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="Pan Hand"
                >
                  <Hand className="w-4 h-4" />
                </button>
                <div className="w-px h-5 bg-white/[0.1]" />
                <button
                  onClick={() => setActiveTool("text")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "text"
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="Text & Document"
                >
                  <Type className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("shape")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "shape"
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="Shape & Frame"
                >
                  <Square className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("db")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "db"
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="Database Table"
                >
                  <Database className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTool("ai")}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeTool === "ai"
                      ? "bg-white text-black shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                  title="Nexio AI Copilot"
                >
                  <Sparkles className="w-4 h-4 text-[#D7AFFF]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
