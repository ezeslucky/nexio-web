"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Presentation,
  Network,
  ListTodo,
  Kanban,
  FileCode,
  ArrowRight,
  Bot,
  CheckCircle2,
  Copy,
  Zap,
} from "lucide-react";

export default function WorkspaceAISection() {
  const [selectedTask, setSelectedTask] = useState<number>(0);

  const tasks = [
    {
      id: 0,
      title: "Outline → Presentation",
      icon: <Presentation className="w-4 h-4 text-[#D7AFFF]" />,
      prompt: "Convert my Q4 product strategy bullet points into a 6-slide executive deck with visual layout framing.",
      outputTitle: "Generated 6-Slide Canvas Deck",
      outputBadge: "16:9 Presentation Format",
      preview: (
        <div className="space-y-3 font-mono">
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#161220] to-[#0a0812] border border-[#D7AFFF]/20 text-center">
            <span className="text-[10px] font-mono text-[#D7AFFF] uppercase">Slide 1 / 6</span>
            <h4 className="text-sm font-bold text-white mt-1">Nexio Q4 Product Vision</h4>
            <p className="text-xs text-neutral-400 mt-1">From fragmented documents to unified spatial canvas</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-black border border-white/[0.08]">
              <span className="text-[10px] font-mono text-neutral-500">Slide 2</span>
              <div className="text-xs font-medium text-[#fafaf9] mt-0.5">Vector Knowledge Graph</div>
            </div>
            <div className="p-2.5 rounded-lg bg-black border border-white/[0.08]">
              <span className="text-[10px] font-mono text-neutral-500">Slide 3</span>
              <div className="text-xs font-medium text-[#fafaf9] mt-0.5">Autonomous Workflows</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 1,
      title: "Doc → Mind Map",
      icon: <Network className="w-4 h-4 text-[#38bdf8]" />,
      prompt: "Synthesize this 12-page systems architecture RFC into an edgeless visual mind map with connecting nodes.",
      outputTitle: "Spatial Architecture Graph",
      outputBadge: "Connected Tree: 18 Nodes",
      preview: (
        <div className="p-4 rounded-xl bg-black border border-white/[0.08] relative overflow-hidden font-mono">
          <div className="flex items-center justify-center mb-3">
            <div className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-bold text-white">
              Core Workspace Engine
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div className="p-2 rounded-lg bg-[#0e1620] border border-[#38bdf8]/30 text-[#38bdf8]">
              SQLite + CRDT
            </div>
            <div className="p-2 rounded-lg bg-[#161220] border border-[#D7AFFF]/30 text-[#D7AFFF]">
              Vector Pipeline
            </div>
            <div className="p-2 rounded-lg bg-[#1a120b] border border-[#FF9367]/30 text-[#FF9367]">
              Node Bus
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Notes → Action Tasks",
      icon: <ListTodo className="w-4 h-4 text-emerald-400" />,
      prompt: "Analyze raw transcript from today's engineering sprint planning, extract action items, assignees, and deadlines.",
      outputTitle: "Structured Kanban Tasks",
      outputBadge: "5 Items Created & Synced",
      preview: (
        <div className="space-y-2 font-mono">
          <div className="p-2.5 rounded-lg bg-black border border-emerald-500/30 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[#fafaf9]">Ship local-first vector index cache</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
              @elena · Friday
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-black border border-white/[0.08] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-600" />
              <span className="text-neutral-400">Refactor presentation canvas frame scaling</span>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 bg-white/5 px-2 py-0.5 rounded">
              @marcus · Monday
            </span>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Backlog → Project Board",
      icon: <Kanban className="w-4 h-4 text-[#FF9367]" />,
      prompt: "Group these 40 unorganized bug reports and feature requests into sprint milestones with impact scoring.",
      outputTitle: "Grouped Roadmap Milestones",
      outputBadge: "Sprint 42 Milestones",
      preview: (
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-3 rounded-lg bg-[#1a120b] border border-[#FF9367]/30">
            <span className="text-[10px] font-mono text-[#FF9367] font-bold uppercase">Milestone 1</span>
            <div className="text-xs font-semibold text-[#fafaf9] mt-1">Zero-Latency Sync</div>
            <div className="text-[10px] text-[#FF9367]/80 font-mono mt-1">Impact: Critical</div>
          </div>
          <div className="p-3 rounded-lg bg-black border border-white/[0.08]">
            <span className="text-[10px] font-mono text-neutral-500 font-bold uppercase">Milestone 2</span>
            <div className="text-xs font-semibold text-[#fafaf9] mt-1">Visual AI Workflows</div>
            <div className="text-[10px] text-neutral-500 font-mono mt-1">Impact: High</div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: "Brainstorm → Engineering Spec",
      icon: <FileCode className="w-4 h-4 text-[#38bdf8]" />,
      prompt: "Draft a complete technical specification RFC with API endpoints, schema definitions, and error handling.",
      outputTitle: "Technical Specification Document",
      outputBadge: "RFC #104 Ready",
      preview: (
        <div className="p-3 rounded-xl bg-black border border-white/[0.08] font-mono text-xs text-neutral-400 space-y-1.5">
          <div className="text-[#D7AFFF] font-bold">## RFC-104: Node Pipeline RPC Protocol</div>
          <div className="text-emerald-400 text-[11px]">&gt; Status: Approved · Author: AI Architect</div>
          <div className="text-[#fafaf9] text-[11px]">POST /api/v1/canvas/nodes/evaluate</div>
        </div>
      ),
    },
  ];

  const currentTask = tasks[selectedTask];

  return (
    <motion.section
      id="ai"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 md:py-32 bg-[#000000] relative border-t border-white/[0.08] overflow-hidden"
    >
      <div className="strand-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D7AFFF]/10 border border-[#D7AFFF]/30 text-xs font-mono text-[#D7AFFF] tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#D7AFFF] animate-pulse" />
            <span>INTELLIGENT WORKSPACE PARTNER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#fafaf9]">
            Intelligence Where Your{" "}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF9367] via-[#D7AFFF] to-[#38bdf8]">
              Ideas Reside.
            </span>
          </h2>
          <p className="text-sm md:text-base text-neutral-400 font-mono leading-relaxed">
            Nexio&apos;s multimodal partner directly edits your canvas rather than living in a detached chat sidebar. Synthesize, outline, draft, and structure ideas with spatial awareness.
          </p>
        </div>

        {/* Interactive Showcase: Selector + Dynamic Canvas Result */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Interactive Task Selectors (Col 1-5) */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
              Select Transformation Task:
            </div>
            {tasks.map((task, idx) => (
              <button
                key={task.id}
                onClick={() => setSelectedTask(idx)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                  selectedTask === idx
                    ? "bg-[#0d0e12] border-white/30 shadow-lg ring-1 ring-white/20"
                    : "bg-[#0d0e12]/60 border-white/[0.08] hover:border-white/20 text-neutral-400"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black border border-white/[0.08]">
                    {task.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold font-mono text-[#fafaf9]">{task.title}</div>
                    <div className="text-[11px] font-mono text-neutral-500 line-clamp-1">{task.outputBadge}</div>
                  </div>
                </div>
                <ArrowRight
                  className={`w-4 h-4 transition-transform ${
                    selectedTask === idx ? "text-white translate-x-1" : "text-neutral-600"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right Column: Dynamic AI Canvas Transformation Studio (Col 6-12) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0d0e12] border border-white/[0.1] p-5 sm:p-7 shadow-mockup flex flex-col justify-between memorable-rim-light">
            {/* Command Prompt Box */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-md bg-white text-black">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold font-mono text-[#fafaf9]">Nexio Multimodal Copilot</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Model: Claude 3.5 Sonnet
                </span>
              </div>

              {/* Natural Language Prompt Input Simulation */}
              <div className="p-3.5 rounded-xl bg-black border border-white/[0.08]">
                <div className="text-[10px] font-mono text-neutral-500 uppercase mb-1">
                  User Canvas Command:
                </div>
                <p className="text-xs sm:text-sm font-medium font-mono text-[#fafaf9] leading-relaxed">
                  &quot;{currentTask.prompt}&quot;
                </p>
              </div>

              {/* Live Canvas Generation Output */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-semibold text-[#fafaf9] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D7AFFF] animate-pulse" />
                    {currentTask.outputTitle}
                  </span>
                  <span className="text-[10px] text-[#D7AFFF] bg-[#D7AFFF]/10 border border-[#D7AFFF]/20 px-2 py-0.5 rounded">
                    {currentTask.outputBadge}
                  </span>
                </div>

                {/* Preview Content */}
                <div className="p-4 rounded-xl bg-black border border-white/[0.08]">
                  {currentTask.preview}
                </div>
              </div>
            </div>

            {/* Bottom Generation Metrics */}
            <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-neutral-500">
              <span>Context: 12.4k tokens</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Rendered directly to canvas
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
