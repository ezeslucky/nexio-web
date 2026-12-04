"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Zap,
  Bot,
  GitBranch,
  Send,
  CheckCircle2,
  Clock,
  Terminal,
  RefreshCw,
  Code,
  Slack,
  Mail,
  FilePlus,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
  Float3D,
} from "./Motion3D";

export default function WorkflowStudioSection() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [activeWorkflow, setActiveWorkflow] = useState<"pr-review" | "ticket-triage" | "cron-digest">("pr-review");

  const [logs, setLogs] = useState<Array<{ time: string; text: string; type: "info" | "success" | "warn" }>>([
    { time: "23:08:12", text: "Pipeline initialized. Ready for trigger events.", type: "info" },
    { time: "23:08:14", text: "Webhook endpoint listening on /v1/hooks/nexio-inbound", type: "info" },
  ]);

  const handleRunWorkflow = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveStep(1);

    const newLogs: Array<{ time: string; text: string; type: "info" | "success" | "warn" }> = [
      { time: "23:08:20", text: "▶ Manual execution started by user.", type: "info" },
      { time: "23:08:21", text: "Trigger [GitHub Webhook]: Payload ingested: PR #418 'Add local vector cache'.", type: "success" },
    ];
    setLogs((prev) => [...prev, ...newLogs]);

    setTimeout(() => {
      setActiveStep(2);
      setLogs((prev) => [
        ...prev,
        { time: "23:08:22", text: "AI Model [Claude 3.5 Sonnet]: Processing code diff & test coverage (2,410 tokens)...", type: "info" },
        { time: "23:08:23", text: "AI Model [Claude 3.5 Sonnet]: Summary & technical tasks generated in 240ms.", type: "success" },
      ]);
    }, 1200);

    setTimeout(() => {
      setActiveStep(3);
      setLogs((prev) => [
        ...prev,
        { time: "23:08:24", text: "Logic [If / Else Condition]: Evaluated has_breaking_changes == false → True branch.", type: "info" },
      ]);
    }, 2400);

    setTimeout(() => {
      setActiveStep(4);
      setLogs((prev) => [
        ...prev,
        { time: "23:08:25", text: "Action [Create Canvas Document]: New spec block created at (x: 540, y: 320).", type: "success" },
        { time: "23:08:26", text: "Action [Slack Notification]: Sent summary to #eng-reviews.", type: "success" },
        { time: "23:08:27", text: "✓ Workflow finished successfully in 2.68s. 0 errors.", type: "success" },
      ]);
      setIsRunning(false);
    }, 3600);
  };

  return (
    <motion.section
      id="workflows"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-24 md:py-32 bg-gradient-to-b from-[#ffedd5]/50 via-white to-[#fff7ed] relative border-t border-orange-200/70 overflow-hidden"
    >
      <div className="strand-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-orange-200 text-xs font-mono text-orange-700 shadow-sm">
              <span>Visual workflow studio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.03em] text-[#1c1917]">
              Automate ideas into{" "}
              <span className="font-serif italic font-normal text-orange-600">
                deterministic action.
              </span>
            </h2>
            <p className="text-sm md:text-base text-[#57534e] leading-relaxed">
              Design intelligent pipelines visually. Connect webhook triggers, frontier models, logic branches, and code blocks without leaving your workspace.
            </p>
          </div>

          {/* Workflow Preset Switcher */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-orange-200/80 shadow-sm">
            {(["pr-review", "ticket-triage", "cron-digest"] as const).map((wf) => (
              <button
                key={wf}
                onClick={() => setActiveWorkflow(wf)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                  activeWorkflow === wf
                    ? "bg-orange-500 text-white font-medium shadow-sm"
                    : "text-[#78716c] hover:text-[#1c1917]"
                }`}
              >
                {wf === "pr-review" && "PR Review Pipeline"}
                {wf === "ticket-triage" && "Ticket Triage"}
                {wf === "cron-digest" && "Scheduled Digest"}
              </button>
            ))}
          </div>
        </div>

        {/* Master Workflow Studio Mockup */}
        <PerspectiveStage perspective={1500}>
        <Reveal3D>
        <Tilt3DCard
          intensity={3}
          glowColor="rgba(249, 115, 22, 0.14)"
          className="relative rounded-xl border border-orange-200/80 bg-white overflow-hidden"
        >
          {/* Studio Top Action Bar */}
          <div className="flex items-center justify-between h-12 px-4 sm:px-6 bg-[#fff7ed] border-b border-orange-200/70">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#1c1917]">
                  {activeWorkflow === "pr-review" && "Pipeline: GitHub Webhook → Claude 3.5 → Canvas Spec"}
                  {activeWorkflow === "ticket-triage" && "Pipeline: Customer Email → GPT-4o Triage → Slack & Task Board"}
                  {activeWorkflow === "cron-digest" && "Pipeline: Daily 9AM Cron → Vector Search → Slide Summary"}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Ready
                </span>
              </div>
            </div>

            {/* Run Trigger Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleRunWorkflow}
                disabled={isRunning}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                  isRunning
                    ? "bg-orange-100 text-orange-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-sm"
                }`}
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-orange-500" />
                    <span>Executing Pipeline...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Test Run Workflow</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Node Editor Canvas Grid */}
          <div className="relative min-h-[480px] p-6 sm:p-10 bg-gradient-to-br from-[#ffffff] via-[#fffaf4] to-[#ffedd5]/65 bg-grid-pattern overflow-x-auto">
            {/* SVG Connecting Bezier Paths */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="flowGradActive" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>

              {/* Path 1: Trigger -> AI */}
              <path
                d="M 280 180 C 340 180, 360 180, 420 180"
                stroke={activeStep >= 1 ? "url(#flowGradActive)" : "rgba(234,88,12,0.22)"}
                strokeWidth={activeStep >= 1 ? "2.5" : "1.5"}
                strokeDasharray={activeStep >= 1 ? "6 4" : "none"}
                className={activeStep >= 1 ? "animate-flow-line" : ""}
                fill="none"
              />

              {/* Path 2: AI -> Logic */}
              <path
                d="M 680 180 C 740 180, 750 180, 810 180"
                stroke={activeStep >= 2 ? "url(#flowGradActive)" : "rgba(234,88,12,0.22)"}
                strokeWidth={activeStep >= 2 ? "2.5" : "1.5"}
                strokeDasharray={activeStep >= 2 ? "6 4" : "none"}
                className={activeStep >= 2 ? "animate-flow-line" : ""}
                fill="none"
              />

              {/* Path 3: Logic -> Actions (Branch A) */}
              <path
                d="M 1060 150 C 1110 150, 1110 120, 1170 120"
                stroke={activeStep >= 3 ? "url(#flowGradActive)" : "rgba(234,88,12,0.22)"}
                strokeWidth={activeStep >= 3 ? "2.5" : "1.5"}
                strokeDasharray={activeStep >= 3 ? "6 4" : "none"}
                className={activeStep >= 3 ? "animate-flow-line" : ""}
                fill="none"
              />

              {/* Path 4: Logic -> Actions (Branch B) */}
              <path
                d="M 1060 210 C 1110 210, 1110 260, 1170 260"
                stroke={activeStep >= 3 ? "url(#flowGradActive)" : "rgba(234,88,12,0.22)"}
                strokeWidth={activeStep >= 3 ? "2.5" : "1.5"}
                strokeDasharray={activeStep >= 3 ? "6 4" : "none"}
                className={activeStep >= 3 ? "animate-flow-line" : ""}
                fill="none"
              />
            </svg>

            {/* Nodes Layout Container */}
            <div className="relative z-10 flex flex-nowrap items-center gap-12 sm:gap-14 min-w-[1240px] py-6 preserve-3d">
              {/* Node 1: Inbound Trigger Node */}
              <Float3D amplitude={3} duration={5.2} delay={0}>
                <Tilt3DCard
                  intensity={8}
                  glowColor="rgba(249, 115, 22, 0.2)"
                  className={`w-64 p-4 rounded-xl bg-white border transition-all node-3d-slab ${
                    activeStep === 1
                      ? "border-orange-500 ring-2 ring-orange-400/40 scale-105 shadow-[0_24px_50px_rgba(249,115,22,0.25)]"
                      : "border-orange-200/80"
                  }`}
                >
                  <Layer3D z={16}>
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-orange-100">
                      <div className="flex items-center gap-1.5">
                        <span className="p-1 rounded-md bg-orange-500/10 text-orange-600">
                          <Zap className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-mono font-semibold text-orange-600 uppercase">Trigger</span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>

                    <div className="text-sm font-bold text-[#1c1917] mb-1 font-mono">Webhook Ingest</div>
                    <div className="text-xs text-[#57534e] mb-3 font-mono">Listening to repository PR push events</div>

                    <div className="p-2 rounded-lg bg-[#fff7ed] border border-orange-200/70 text-[11px] font-mono text-[#78716c]">
                      source: &quot;github.pull_request&quot;
                    </div>
                  </Layer3D>
                </Tilt3DCard>
              </Float3D>

              {/* Node 2: AI Processor Node */}
              <Float3D amplitude={3.5} duration={5.6} delay={0.3}>
                <Tilt3DCard
                  intensity={8}
                  glowColor="rgba(245, 158, 11, 0.22)"
                  className={`w-72 p-4 rounded-xl bg-white border transition-all node-3d-slab ${
                    activeStep === 2
                      ? "border-amber-500 ring-2 ring-amber-400/40 scale-105 shadow-[0_24px_50px_rgba(245,158,11,0.25)]"
                      : "border-orange-200/80"
                  }`}
                >
                  <Layer3D z={18}>
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-orange-100">
                      <div className="flex items-center gap-1.5">
                        <span className="p-1 rounded-md bg-amber-500/10 text-amber-600">
                          <Bot className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-mono font-semibold text-amber-600 uppercase">AI Model</span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-700 font-bold">240ms</span>
                    </div>

                    <div className="text-sm font-bold text-[#1c1917] mb-1 font-mono">Claude 3.5 Sonnet</div>
                    <div className="text-xs text-[#57534e] mb-3 font-mono">Extract key architectural changes & test tasks</div>

                    <div className="p-2 rounded-lg bg-[#fff7ed] border border-orange-200/70 text-[11px] font-mono text-[#57534e]">
                      temperature: 0.2 · max_tokens: 1024
                    </div>
                  </Layer3D>
                </Tilt3DCard>
              </Float3D>

              {/* Node 3: Logic Branching Condition */}
              <Float3D amplitude={3} duration={5.4} delay={0.6}>
                <Tilt3DCard
                  intensity={8}
                  glowColor="rgba(234, 88, 12, 0.22)"
                  className={`w-64 p-4 rounded-xl bg-white border transition-all node-3d-slab ${
                    activeStep === 3
                      ? "border-orange-600 ring-2 ring-orange-500/40 scale-105 shadow-[0_24px_50px_rgba(234,88,12,0.25)]"
                      : "border-orange-200/80"
                  }`}
                >
                  <Layer3D z={16}>
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-orange-100">
                      <div className="flex items-center gap-1.5">
                        <span className="p-1 rounded-md bg-orange-500/10 text-orange-600">
                          <GitBranch className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-mono font-semibold text-orange-600 uppercase">Branching</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#78716c]">if / else</span>
                    </div>

                    <div className="text-sm font-bold text-[#1c1917] mb-1 font-mono">Evaluate Risk Score</div>
                    <div className="text-xs text-[#57534e] mb-3 font-mono">Route based on architectural complexity</div>

                    <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-700">
                      risk_score &lt; 0.6 → Pass
                    </div>
                  </Layer3D>
                </Tilt3DCard>
              </Float3D>

              {/* Node 4: Action Outputs Stack */}
              <div className="space-y-3 w-64 preserve-3d">
                {/* Action A: Create Canvas Document */}
                <Float3D amplitude={2.5} duration={5} delay={0.8}>
                  <Tilt3DCard
                    intensity={8}
                    glowColor="rgba(16, 185, 129, 0.2)"
                    className={`p-3.5 rounded-xl bg-white border transition-all node-3d-slab ${
                      activeStep === 4
                        ? "border-emerald-500 ring-2 ring-emerald-400/40 shadow-[0_20px_40px_rgba(16,185,129,0.22)]"
                        : "border-orange-200/80"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <FilePlus className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-[10px] font-mono text-emerald-700 uppercase font-semibold">Action</span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>
                    <div className="text-xs font-bold text-[#1c1917] font-mono">Create Canvas Doc</div>
                    <div className="text-[11px] text-[#57534e] font-mono">Injects spec card to whiteboard</div>
                  </Tilt3DCard>
                </Float3D>

                {/* Action B: Slack Notification */}
                <Float3D amplitude={2.5} duration={5.2} delay={1.0}>
                  <Tilt3DCard
                    intensity={8}
                    glowColor="rgba(249, 115, 22, 0.2)"
                    className={`p-3.5 rounded-xl bg-white border transition-all node-3d-slab ${
                      activeStep === 4
                        ? "border-emerald-500 ring-2 ring-emerald-400/40 shadow-[0_20px_40px_rgba(16,185,129,0.22)]"
                        : "border-orange-200/80"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <Slack className="w-3.5 h-3.5 text-orange-500" />
                        <span className="text-[10px] font-mono text-orange-600 uppercase font-semibold">Action</span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>
                    <div className="text-xs font-bold text-[#1c1917] font-mono">Slack Alert #eng</div>
                    <div className="text-[11px] text-[#57534e] font-mono">Pings reviewers with task list</div>
                  </Tilt3DCard>
                </Float3D>
              </div>
            </div>
          </div>

          {/* Interactive Debug Console Drawer */}
          <div className="border-t border-orange-200/70 bg-[#1c1917] p-4 sm:p-5">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-stone-300">
                <Terminal className="w-3.5 h-3.5 text-orange-400" />
                <span>Live Execution Terminal</span>
                <span className="text-stone-500">(Local Node Engine)</span>
              </div>
              <button
                onClick={() => setLogs([{ time: "23:08:12", text: "Console logs cleared.", type: "info" }])}
                className="text-[11px] font-mono text-stone-400 hover:text-white transition-colors"
              >
                Clear
              </button>
            </div>

            <div className="space-y-1.5 font-mono text-xs max-h-36 overflow-y-auto no-scrollbar">
              {logs.map((log, index) => (
                <div key={index} className="flex items-start gap-2">
                  <span className="text-stone-500 text-[11px] select-none">{log.time}</span>
                  <span
                    className={`leading-relaxed ${
                      log.type === "success"
                        ? "text-emerald-400"
                        : log.type === "warn"
                        ? "text-amber-400"
                        : "text-stone-300"
                    }`}
                  >
                    {log.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Tilt3DCard>
        </Reveal3D>

        {/* Bottom Call to Action Strip */}
        <Reveal3D delay={0.1}>
          <Tilt3DCard intensity={4} className="mt-8 flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl bg-white border border-orange-200/80 gap-4">
            <div>
              <h4 className="text-base font-bold text-[#1c1917] font-mono">
                Connect 120+ pre-built nodes or write TypeScript blocks
              </h4>
              <p className="text-xs text-[#57534e] font-mono mt-0.5">
                Support for Webhooks, Cron, OpenAI, Anthropic, Fal AI, Ollama, Slack, GitHub, Postgres &amp; Linear.
              </p>
            </div>
            <a
              href="#templates"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md transition-all whitespace-nowrap"
            >
              <span>Explore AI Workflows</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </Tilt3DCard>
        </Reveal3D>
        </PerspectiveStage>
      </div>
    </motion.section>
  );
}
