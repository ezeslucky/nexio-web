"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PerspectiveStage,
  Tilt3DCard,
  Tilt3DButton,
  Layer3D,
  Reveal3D,
} from "./Motion3D";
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
      icon: <Presentation className="w-4 h-4 text-orange-500" />,
      prompt: "Convert my Q4 product strategy bullet points into a 6-slide executive deck with visual layout framing.",
      outputTitle: "Generated 6-Slide Canvas Deck",
      outputBadge: "16:9 Presentation Format",
      preview: (
        <div className="space-y-3 font-mono">
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#fff7ed] to-[#ffedd5] border border-orange-300/70 text-center">
            <span className="text-[10px] font-mono text-orange-700 uppercase">Slide 1 / 6</span>
            <h4 className="text-sm font-bold text-[#1c1917] mt-1">Nexio Q4 Product Vision</h4>
            <p className="text-xs text-[#57534e] mt-1">From fragmented documents to unified spatial canvas</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-white border border-orange-200/70">
              <span className="text-[10px] font-mono text-[#78716c]">Slide 2</span>
              <div className="text-xs font-medium text-[#1c1917] mt-0.5">Vector Knowledge Graph</div>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-orange-200/70">
              <span className="text-[10px] font-mono text-[#78716c]">Slide 3</span>
              <div className="text-xs font-medium text-[#1c1917] mt-0.5">Autonomous Workflows</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 1,
      title: "Doc → Mind Map",
      icon: <Network className="w-4 h-4 text-amber-600" />,
      prompt: "Synthesize this 12-page systems architecture RFC into an edgeless visual mind map with connecting nodes.",
      outputTitle: "Spatial Architecture Graph",
      outputBadge: "Connected Tree: 18 Nodes",
      preview: (
        <div className="p-4 rounded-xl bg-white border border-orange-200/70 relative overflow-hidden font-mono">
          <div className="flex items-center justify-center mb-3">
            <div className="px-3 py-1.5 rounded-lg bg-orange-500 text-white border border-orange-600 text-xs font-bold shadow-sm">
              Core Workspace Engine
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div className="p-2 rounded-lg bg-[#fff7ed] border border-orange-200 text-orange-700">
              SQLite + CRDT
            </div>
            <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
              Vector Pipeline
            </div>
            <div className="p-2 rounded-lg bg-orange-50 border border-orange-300 text-orange-800">
              Node Bus
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Notes → Action Tasks",
      icon: <ListTodo className="w-4 h-4 text-emerald-600" />,
      prompt: "Analyze raw transcript from today's engineering sprint planning, extract action items, assignees, and deadlines.",
      outputTitle: "Structured Kanban Tasks",
      outputBadge: "5 Items Created & Synced",
      preview: (
        <div className="space-y-2 font-mono">
          <div className="p-2.5 rounded-lg bg-white border border-emerald-300 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[#1c1917]">Ship local-first vector index cache</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              @elena · Friday
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-white border border-orange-200/70 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#78716c]" />
              <span className="text-[#57534e]">Refactor presentation canvas frame scaling</span>
            </div>
            <span className="text-[10px] font-mono text-[#78716c] bg-orange-50 px-2 py-0.5 rounded">
              @marcus · Monday
            </span>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Backlog → Project Board",
      icon: <Kanban className="w-4 h-4 text-orange-600" />,
      prompt: "Group these 40 unorganized bug reports and feature requests into sprint milestones with impact scoring.",
      outputTitle: "Grouped Roadmap Milestones",
      outputBadge: "Sprint 42 Milestones",
      preview: (
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-3 rounded-lg bg-[#fff7ed] border border-orange-300">
            <span className="text-[10px] font-mono text-orange-700 font-bold uppercase">Milestone 1</span>
            <div className="text-xs font-semibold text-[#1c1917] mt-1">Zero-Latency Sync</div>
            <div className="text-[10px] text-orange-700 font-mono mt-1">Impact: Critical</div>
          </div>
          <div className="p-3 rounded-lg bg-white border border-orange-200">
            <span className="text-[10px] font-mono text-[#78716c] font-bold uppercase">Milestone 2</span>
            <div className="text-xs font-semibold text-[#1c1917] mt-1">Visual AI Workflows</div>
            <div className="text-[10px] text-[#78716c] font-mono mt-1">Impact: High</div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: "Brainstorm → Engineering Spec",
      icon: <FileCode className="w-4 h-4 text-orange-500" />,
      prompt: "Draft a complete technical specification RFC with API endpoints, schema definitions, and error handling.",
      outputTitle: "Technical Specification Document",
      outputBadge: "RFC #104 Ready",
      preview: (
        <div className="p-3 rounded-xl bg-[#1c1917] border border-orange-950/20 font-mono text-xs text-stone-300 space-y-1.5">
          <div className="text-orange-300 font-bold">## RFC-104: Node Pipeline RPC Protocol</div>
          <div className="text-emerald-400 text-[11px]">&gt; Status: Approved · Author: AI Architect</div>
          <div className="text-white text-[11px]">POST /api/v1/canvas/nodes/evaluate</div>
        </div>
      ),
    },
  ];

  const currentTask = tasks[selectedTask];

  return (
    <motion.section
      id="ai"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-24 md:py-32 bg-gradient-to-b from-[#fff7ed] via-white to-[#ffedd5]/55 relative border-t border-orange-200/70 overflow-hidden"
    >
      <div className="strand-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-orange-200 text-xs font-mono text-orange-700 shadow-sm">
            <span>Spatial intelligence engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.03em] text-[#1c1917]">
            Intelligence where your{" "}
            <span className="font-serif italic font-normal text-orange-600">
              ideas reside.
            </span>
          </h2>
          <p className="text-sm md:text-base text-[#57534e] leading-relaxed">
            Nexio&apos;s multimodal partner directly edits your canvas rather than living in a detached chat sidebar. Synthesize, outline, draft, and structure ideas with spatial awareness.
          </p>
        </div>

        {/* Interactive Showcase: Selector + Dynamic Canvas Result */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch preserve-3d">
          {/* Left Column: Interactive Task Selectors (Col 1-5) */}
          <div className="lg:col-span-5 space-y-2.5 preserve-3d">
            <div className="text-xs font-mono text-[#78716c] mb-2">
              Select transformation task:
            </div>
            {tasks.map((task, idx) => (
              <Tilt3DButton
                key={task.id}
                intensity={6}
                onClick={() => setSelectedTask(idx)}
                className={`w-full text-left p-3 rounded-lg border transition-colors flex items-center justify-between ${
                  selectedTask === idx
                    ? "bg-white border-orange-400 text-[#1c1917] ring-1 ring-orange-300 shadow-md"
                    : "bg-[#fffaf5] border-orange-200/70 hover:border-orange-300 text-[#57534e]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-md bg-[#fff7ed] border border-orange-200/80 text-orange-600">
                    {task.icon}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#1c1917]">{task.title}</div>
                    <div className="text-[11px] font-mono text-[#78716c] line-clamp-1">{task.outputBadge}</div>
                  </div>
                </div>
                <ArrowRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    selectedTask === idx ? "text-orange-600 translate-x-0.5" : "text-[#78716c]"
                  }`}
                />
              </Tilt3DButton>
            ))}
          </div>

          {/* Right Column: Dynamic AI Canvas Transformation Studio (Col 6-12) */}
          <Reveal3D className="lg:col-span-7 flex">
          <Tilt3DCard
            intensity={5}
            glowColor="rgba(251, 146, 60, 0.16)"
            className="w-full rounded-xl bg-white border border-orange-200/80 p-5 sm:p-6 flex flex-col justify-between"
          >
            {/* Command Prompt Box */}
            <Layer3D z={16} className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-orange-100">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  <span className="text-xs font-mono font-medium text-[#1c1917]">Canvas Copilot Engine</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Model: Claude 3.5 Sonnet
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTask}
                  initial={{ opacity: 0, y: 12, rotateX: 8 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -10, rotateX: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  {/* Natural Language Prompt Input Simulation */}
                  <div className="p-3.5 rounded-lg bg-[#fff7ed] border border-orange-200/70">
                    <div className="text-[10px] font-mono text-orange-700 mb-1">
                      User Canvas Command:
                    </div>
                    <p className="text-xs sm:text-sm font-normal text-[#1c1917] leading-relaxed">
                      &quot;{currentTask.prompt}&quot;
                    </p>
                  </div>

                  {/* Live Canvas Generation Output */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-medium text-[#1c1917] flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {currentTask.outputTitle}
                      </span>
                      <span className="text-[10px] text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded">
                        {currentTask.outputBadge}
                      </span>
                    </div>

                    {/* Preview Content */}
                    <div className="p-4 rounded-lg bg-[#fffaf5] border border-orange-200/80 node-3d-slab">
                      {currentTask.preview}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </Layer3D>

            {/* Bottom Generation Metrics */}
            <Layer3D z={10} className="pt-4 mt-4 border-t border-orange-100 flex items-center justify-between text-xs font-mono text-[#78716c]">
              <span>Context: 12.4k tokens</span>
              <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Rendered directly to canvas
              </span>
            </Layer3D>
          </Tilt3DCard>
          </Reveal3D>
        </div>
        </PerspectiveStage>
      </div>
    </motion.section>
  );
}
