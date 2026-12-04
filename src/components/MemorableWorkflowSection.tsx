"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Cpu,
  Zap,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  GitBranch,
  Layers,
  Activity,
  Code2,
} from "lucide-react";

import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";

export default function MemorableWorkflowSection() {
  const [activeStep, setActiveStep] = useState<0 | 1 | 2>(0);
  const [copied, setCopied] = useState(false);
  const [mousePos, setMousePos] = useState<Record<number, { x: number; y: number }>>({});
  const cardRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];

  const steps = [
    {
      num: "01",
      name: "Install",
      title: "Install in one command",
      description:
        "Point it at Claude Code, Codex, Cursor, OpenCode, Devin, or any terminal agent harness you run.",
      terminalCmd: "curl -fsSL https://get.technexio.me | sh",
      badge: "CLI & SDK",
      metrics: "Zero dependencies",
    },
    {
      num: "02",
      name: "Setup",
      title: "Set up once",
      description:
        "Memory runs local-first with embedded SQLite or within your own cloud database. Nothing leaves your network.",
      terminalCmd: "nexio setup --local-first --crdt",
      badge: "Local-First CRDT",
      metrics: "100% Private",
    },
    {
      num: "03",
      name: "Recall",
      title: "Recall in ~60ms",
      description:
        "Stop agents from re-deriving plans from scratch. Procedures replay deterministically with 85% fewer tokens.",
      terminalCmd: 'nexio run "Build microservices auth & canary"',
      badge: "Deterministic Replay",
      metrics: "~60ms Graph Lookup",
    },
  ];

  const handleMouseMove = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos((prev) => ({ ...prev, [index]: { x, y } }));
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-[#fffaf5] via-white to-[#fff7ed] text-[#1c1917] overflow-hidden border-t border-orange-200/70 select-none">
      <div className="strand-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14 md:mb-18"
        >
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-orange-200/80 text-xs font-mono text-orange-700 mb-3 shadow-sm">
            <span>Procedural execution engine</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.08] text-[#1c1917] mb-4">
            Agents that get better{" "}
            <span className="font-serif italic font-normal text-orange-600">
              with every run.
            </span>
          </h2>

          <p className="text-sm md:text-base text-[#57534e] leading-relaxed max-w-2xl">
            Nexio records the exact tool calls, canvas mutations, and verified procedures an agent executes. Next time a similar prompt arrives, it replays the verified plan in ~60ms.
          </p>

          {/* Step Pill Tabs */}
          <div className="mt-8 flex items-center justify-center gap-2 bg-white p-1 rounded-lg border border-orange-200/80 shadow-sm">
            {steps.map((s, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStep(idx as 0 | 1 | 2)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-orange-500 text-white font-medium shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? "bg-white" : "bg-orange-300"
                    }`}
                  />
                  <span>{s.num}</span>
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 2-Column Interactive Showcase */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center preserve-3d">
          {/* Left Column: Interactive Terminal & Graph Simulator */}
          <Reveal3D
            className="lg:col-span-7 w-full"
          >
            <Tilt3DCard
              intensity={4.5}
              glowColor="rgba(251, 146, 60, 0.16)"
              className="w-full p-2.5 sm:p-4 rounded-xl bg-white border border-orange-200/80"
            >
              <Layer3D z={12}>
              {/* Terminal Window Chrome */}
              <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#fff7ed] border border-orange-200/70 mb-3 text-xs font-mono text-[#57534e]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-200" />
                  <span className="ml-2 text-[#1c1917] font-medium">nexio-agent-daemon</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 rounded bg-white border border-orange-200 text-orange-700">
                    {steps[activeStep].badge}
                  </span>
                  <button
                    onClick={() => handleCopy(steps[activeStep].terminalCmd)}
                    className="p-1 rounded hover:bg-orange-100 text-[#78716c] hover:text-orange-600 transition-colors"
                    title="Copy command"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Terminal Body with Dynamic Typing & Execution */}
              <div className="relative aspect-[16/11] bg-[#1c1917] rounded-lg p-5 font-mono text-xs leading-relaxed overflow-hidden border border-orange-950/20">
                <AnimatePresence mode="wait">
                  {activeStep === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, y: 14, rotateX: 8 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      exit={{ opacity: 0, y: -14, rotateX: -8 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-3"
                    >
                      <div className="flex items-center text-[#eef0f5]">
                        <span className="text-[#7a8296] mr-2">$</span>
                        <span className="text-[#38bdf8]">curl -fsSL https://get.technexio.me | sh</span>
                      </div>
                      <div className="text-[#a3a9b8] text-[11px] space-y-1 pt-1">
                        <div className="text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Installed Nexio Procedural Engine v2.4.0 (/usr/local/bin/nexio)</span>
                        </div>
                        <div>Detecting active agent environments...</div>
                        <div className="pl-3 text-[#eef0f5] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>Claude Code harness: connected (/Users/dev/.claude)</span>
                        </div>
                        <div className="pl-3 text-[#eef0f5] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>Cursor AI IDE: extension hooked</span>
                        </div>
                        <div className="pl-3 text-[#eef0f5] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                          <span>Antigravity / Codex tool harness: active</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-400">
                        <span>Agent Procedural Hook: Active</span>
                        <span className="text-emerald-400 font-semibold">Ready in 1 turn</span>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, y: 14, rotateX: 8 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      exit={{ opacity: 0, y: -14, rotateX: -8 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-3"
                    >
                      <div className="flex items-center text-zinc-300">
                        <span className="text-zinc-500 mr-2">$</span>
                        <span className="text-[#38bdf8]">nexio setup --local-first --crdt</span>
                      </div>
                      <div className="text-zinc-400 text-[11px] space-y-1.5 pt-1">
                        <div className="text-emerald-400">✓ Initialized embedded SQLite graph store (~/.nexio/procedures.db)</div>
                        <div>Procedural memory layer engaged:</div>
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1 font-mono text-[11px]">
                          <div className="text-zinc-300 flex items-center justify-between">
                            <span>Storage location:</span>
                            <span className="text-[#FF9367]">Local-first (Zero cloud egress)</span>
                          </div>
                          <div className="text-zinc-300 flex items-center justify-between">
                            <span>Conflict reconciliation:</span>
                            <span className="text-[#D7AFFF]">Yjs CRDTs (0 sync collisions)</span>
                          </div>
                          <div className="text-zinc-300 flex items-center justify-between">
                            <span>Trace recording:</span>
                            <span className="text-[#38bdf8]">Tool calls, bash diffs, test assertions</span>
                          </div>
                        </div>
                      </div>
                      <div className="pt-2 text-zinc-400 text-[11px] flex items-center gap-2">
                        <span className="text-zinc-500">$</span>
                        <span>listening for verified multi-step runs...</span>
                        <span className="inline-block w-2 h-3.5 bg-[#38bdf8] animate-[cursorBlink_1s_step-start_infinite]" />
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, y: 14, rotateX: 8 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      exit={{ opacity: 0, y: -14, rotateX: -8 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-2.5"
                    >
                      <div className="flex items-center text-zinc-300">
                        <span className="text-zinc-500 mr-2">$</span>
                        <span className="text-[#38bdf8]">nexio run "Build microservices auth &amp; canary"</span>
                      </div>
                      <div className="text-[11px] text-zinc-400 space-y-1">
                        <div className="text-zinc-400">⚡ Procedural graph search: matched verified procedure (ID: proc_7a81) in 58ms</div>
                        <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 space-y-1">
                          <div className="font-semibold text-xs text-white">RECALL INJECTED (82 TOKENS vs 3,840 PROMPT TOKENS)</div>
                          <div>PRECONDITION: Redis 7.2 + PostgreSQL 16 schemas active</div>
                          <div>VERIFICATION: npm test -- auth &amp;&amp; curl -I /health</div>
                        </div>
                        <div className="text-emerald-400 font-semibold pt-1">
                          THE FIX LANDED IN: src/services/auth.service.ts
                        </div>
                        <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] text-zinc-400">
                          <span>Execution turns: <strong className="text-white">2 turns</strong> (baseline was 14)</span>
                          <span className="text-emerald-400 font-bold">85% token reduction</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Spec Footer */}
              <div className="mt-3 px-3 py-2 rounded-xl bg-[#fff7ed] border border-orange-200/70 flex items-center justify-between text-[11px] font-mono text-[#57534e]">
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Procedural Memory Engine: Online</span>
                </span>
                <span className="text-[#1c1917] font-semibold">{steps[activeStep].metrics}</span>
              </div>
              </Layer3D>
            </Tilt3DCard>
          </Reveal3D>

          {/* Right Column: 3 Iridescent Conic-Gradient Step Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4 preserve-3d">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              const pos = mousePos[idx] || { x: 150, y: 80 };

              return (
                <Reveal3D key={step.num} delay={idx * 0.09}>
                  <Tilt3DCard
                    intensity={6}
                    glowColor="rgba(251, 146, 60, 0.2)"
                    depthShadow={false}
                    onMouseMove={(e) => handleMouseMove(idx, e)}
                    onClick={() => setActiveStep(idx as 0 | 1 | 2)}
                    style={{
                      // @ts-ignore
                      "--mx": `${pos.x}px`,
                      "--my": `${pos.y}px`,
                    }}
                    className={`relative rounded-2xl p-[1px] cursor-pointer transition-all duration-300 overflow-hidden ${
                      isActive
                        ? "bg-gradient-to-br from-orange-400 via-amber-300 to-orange-500 shadow-[0_20px_50px_rgba(249,115,22,0.22)] scale-[1.015]"
                        : "bg-orange-200/70 hover:bg-orange-300/80 surface-3d"
                    }`}
                  >
                    <div
                      ref={cardRefs[idx]}
                      className={`relative h-full w-full rounded-[15px] p-5 sm:p-6 backdrop-blur-xl flex flex-col justify-between transition-colors preserve-3d ${
                        isActive ? "bg-white/95" : "bg-[#fffaf5]/95"
                      }`}
                    >
                      <Layer3D z={14}>
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-mono text-sm text-orange-600 font-semibold">
                            {step.num}
                          </span>
                          <span
                            className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                              isActive
                                ? "bg-orange-500/15 text-orange-700 border-orange-500/30"
                                : "bg-orange-50 text-[#78716c] border-orange-200"
                            }`}
                          >
                            {step.name}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-medium text-[#1c1917] tracking-tight mb-2">
                          {step.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                          {step.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-orange-100 flex items-center justify-between text-[11px] font-mono text-[#78716c]">
                          <span>{step.badge}</span>
                          <span className="flex items-center gap-1 text-orange-600 font-medium group-hover:translate-x-1 transition-transform">
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </Layer3D>
                    </div>
                  </Tilt3DCard>
                </Reveal3D>
              );
            })}
          </div>
        </div>
        </PerspectiveStage>
      </div>
    </section>
  );
}
