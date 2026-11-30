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
    <section className="relative py-24 md:py-36 bg-[#000000] text-white overflow-hidden border-t border-white/10 select-none">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF9367]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#B19FFF]/12 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-[400px] h-[400px] bg-[#38bdf8]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="strand-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-xs font-mono tracking-widest uppercase text-zinc-300 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF9367] animate-pulse" />
            <span>PROCEDURAL MEMORY FOR WORKSPACES &amp; AGENTS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.08] text-white mb-4">
            Agents That Get Better{" "}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF9367] via-[#D7AFFF] to-[#38bdf8]">
              With Every Run.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl">
            Nexio records the exact tool calls, canvas mutations, and verified procedures an agent takes. Next time a similar prompt arrives, it recalls the plan in ~60ms.
          </p>

          {/* Step Pill Tabs */}
          <div className="mt-8 flex items-center justify-center gap-3 sm:gap-6 bg-zinc-950/80 p-1.5 rounded-full border border-white/15 backdrop-blur-xl">
            {steps.map((s, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStep(idx as 0 | 1 | 2)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-mono text-xs transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-black font-semibold shadow-[0_2px_12px_rgba(255,255,255,0.2)] scale-[1.02]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? "bg-black" : "bg-zinc-600"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Interactive Terminal & Graph Simulator */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full"
          >
            <div className="w-full p-2.5 sm:p-4 rounded-2xl bg-zinc-950/90 backdrop-blur-2xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.95),inset_0_1px_2px_rgba(255,255,255,0.35),inset_0_-1px_2px_rgba(0,0,0,0.8)] transition-all duration-300">
              {/* Terminal Window Chrome */}
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#090a0d] border border-white/10 mb-3 text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
                  <span className="ml-2 text-zinc-300 font-medium">nexio-agent-daemon</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#38bdf8]">
                    {steps[activeStep].badge}
                  </span>
                  <button
                    onClick={() => handleCopy(steps[activeStep].terminalCmd)}
                    className="p-1 rounded hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                    title="Copy command"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Terminal Body with Dynamic Typing & Execution */}
              <div className="relative aspect-[16/11] bg-[#060608] rounded-xl p-5 font-mono text-xs leading-relaxed overflow-hidden border border-white/5 shadow-inner">
                {/* Background glow radial */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,147,103,0.06)_0%,transparent_60%)] pointer-events-none" />

                <AnimatePresence mode="wait">
                  {activeStep === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center text-zinc-300">
                        <span className="text-zinc-500 mr-2">$</span>
                        <span className="text-[#38bdf8]">curl -fsSL https://get.technexio.me | sh</span>
                      </div>
                      <div className="text-zinc-400 text-[11px] space-y-1 pt-1">
                        <div className="text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Installed Nexio Procedural Engine v2.4.0 (/usr/local/bin/nexio)</span>
                        </div>
                        <div>Detecting active agent environments...</div>
                        <div className="pl-3 text-zinc-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF9367]" />
                          <span>Claude Code harness: connected (/Users/dev/.claude)</span>
                        </div>
                        <div className="pl-3 text-zinc-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D7AFFF]" />
                          <span>Cursor AI IDE: extension hooked</span>
                        </div>
                        <div className="pl-3 text-zinc-300 flex items-center gap-2">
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
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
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
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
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
              <div className="mt-3 px-3 py-2 rounded-xl bg-[#090a0d] border border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Procedural Memory Engine: Online</span>
                </span>
                <span className="text-zinc-300 font-semibold">{steps[activeStep].metrics}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Iridescent Conic-Gradient Step Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              const pos = mousePos[idx] || { x: 150, y: 80 };

              return (
                <motion.div
                  key={step.num}
                  ref={cardRefs[idx]}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  onMouseMove={(e) => handleMouseMove(idx, e)}
                  onClick={() => setActiveStep(idx as 0 | 1 | 2)}
                  style={{
                    // @ts-ignore
                    "--mx": `${pos.x}px`,
                    "--my": `${pos.y}px`,
                  }}
                  className={`relative rounded-2xl p-[1px] cursor-pointer transition-all duration-300 overflow-hidden ${
                    isActive
                      ? "memorable-card-gradient shadow-[0_15px_40px_rgba(255,147,103,0.15)] scale-[1.01]"
                      : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  <div className="relative h-full w-full rounded-[15px] p-5 sm:p-6 bg-[#0d0e12]/95 backdrop-blur-xl flex flex-col justify-between transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-sm text-zinc-300 font-semibold">
                        {step.num}
                      </span>
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                          isActive
                            ? "bg-[#FF9367]/15 text-[#FF9367] border-[#FF9367]/30"
                            : "bg-white/5 text-zinc-400 border-white/10"
                        }`}
                      >
                        {step.name}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight mb-2">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>{step.badge}</span>
                      <span className="flex items-center gap-1 text-white font-medium group-hover:translate-x-1 transition-transform">
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
