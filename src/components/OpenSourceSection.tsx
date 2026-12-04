"use client";

import React, { useState } from "react";
import {
  Github,
  Terminal,
  Copy,
  Check,
  BookOpen,
  ArrowRight,
  Code2,
  Box,
  Layers,
  Puzzle,
} from "lucide-react";
import { useGithubStars } from "@/hooks/useGithubStars";
import { motion, AnimatePresence } from "framer-motion";
import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";

export default function OpenSourceSection() {
  const { formattedStars } = useGithubStars();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"docker" | "compose" | "plugin">("docker");

  const dockerPull = "docker pull ezeslucky441/nexio";
  const dockerRun = "docker run -d -p 8080:8080 -v ~/.nexio:/data ezeslucky441/nexio:latest";
  const dockerSnippet = `${dockerPull} && ${dockerRun}`;
  const composeYaml = `version: "3.8"
services:
  nexio:
    image: ezeslucky441/nexio:latest
    ports:
      - "8080:8080"
    volumes:
      - nexio_data:/var/lib/nexio
    environment:
      - NEXIO_LOCAL_AI_URL=http://ollama:11434
      - NEXIO_ENCRYPTION_KEY=\${NEXIO_SECRET}
volumes:
  nexio_data:`;

  const pluginCode = `import { defineNexioNode } from "@nexio/sdk";

export default defineNexioNode({
  id: "slack-incident-notifier",
  category: "actions",
  inputs: ["incident_report", "severity"],
  async execute({ inputs, client }) {
    await client.slack.postMessage({
      channel: "#incident-command",
      text: \`🚨 Severity \${inputs.severity}: \${inputs.incident_report.title}\`
    });
  }
});`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="open-source" className="py-20 md:py-28 bg-gradient-to-b from-[#ffedd5]/55 via-white to-[#fff7ed] relative border-t border-orange-200/70 overflow-hidden">
      <div className="strand-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-18">
          <div className="text-xs font-mono tracking-widest text-orange-600 uppercase font-semibold mb-3 flex items-center gap-2">
            <span className="w-3 h-px bg-orange-500" />
            OPEN BY DESIGN
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            Open by design.{" "}
            <span className="text-gradient-primary">Yours to shape.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#57534e] leading-relaxed">
            Self-host Nexio, extend its capabilities, and build the workflows your team needs. Licensed under Apache 2.0 with a thriving developer community.
          </p>
        </div>

        {/* Developer Visual: Terminal & Configuration Panel */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center preserve-3d">
          {/* Left Column: Feature Highlights (Col 1-5) */}
          <Reveal3D className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white border border-orange-200 text-orange-600 mt-1 shadow-sm">
                  <Box className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#1c1917]">Single-Binary Self-Hosting</h4>
                  <p className="text-xs sm:text-sm text-[#57534e] mt-1 leading-relaxed">
                    Deploy anywhere in 30 seconds with Docker, Podman, or standalone binary. Zero external database dependencies required.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white border border-orange-200 text-amber-600 mt-1 shadow-sm">
                  <Puzzle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#1c1917]">Extensible Plugin Architecture</h4>
                  <p className="text-xs sm:text-sm text-[#57534e] mt-1 leading-relaxed">
                    Author custom canvas blocks, workflow nodes, and AI providers using the lightweight TypeScript SDK.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white border border-orange-200 text-emerald-600 mt-1 shadow-sm">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#1c1917]">Local AI Integration</h4>
                  <p className="text-xs sm:text-sm text-[#57534e] mt-1 leading-relaxed">
                    Connect local Ollama, vLLM, or LM Studio instances for 100% air-gapped private intelligence.
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/ezeslucky/nexio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md shadow-orange-500/20 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Explore on GitHub</span>
                <span className="font-mono text-xs text-white bg-white/20 px-2 py-0.5 rounded-md ml-0.5">★ {formattedStars}</span>
              </a>

              <a
                href="#docs"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#1c1917] bg-white hover:bg-orange-50 border border-orange-200 shadow-sm transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#78716c]" />
                <span>Read the Documentation</span>
              </a>
            </div>
          </Reveal3D>

          {/* Right Column: Code & Terminal Preview (Col 6-12) */}
          <Reveal3D delay={0.1} className="lg:col-span-7">
          <Tilt3DCard intensity={4.5} glowColor="rgba(249, 115, 22, 0.16)" className="rounded-2xl bg-white border border-orange-200/80 overflow-hidden">
            <Layer3D z={12}>
            {/* Window Tabs Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 h-12 bg-[#fff7ed] border-b border-orange-200/70">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab("docker")}
                  className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition-all ${
                    activeTab === "docker"
                      ? "bg-white text-orange-600 border border-orange-200 shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917]"
                  }`}
                >
                  docker run
                </button>
                <button
                  onClick={() => setActiveTab("compose")}
                  className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition-all ${
                    activeTab === "compose"
                      ? "bg-white text-orange-600 border border-orange-200 shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917]"
                  }`}
                >
                  docker-compose.yml
                </button>
                <button
                  onClick={() => setActiveTab("plugin")}
                  className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition-all ${
                    activeTab === "plugin"
                      ? "bg-white text-orange-600 border border-orange-200 shadow-sm"
                      : "text-[#78716c] hover:text-[#1c1917]"
                  }`}
                >
                  custom-node.ts
                </button>
              </div>

              {/* Copy Button */}
              <button
                onClick={() =>
                  handleCopy(
                    activeTab === "docker"
                      ? dockerSnippet
                      : activeTab === "compose"
                      ? composeYaml
                      : pluginCode
                  )
                }
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-[#57534e] hover:text-orange-600 bg-white border border-orange-200 rounded-md transition-colors"
                title="Copy snippet"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Content */}
            <div className="p-5 sm:p-6 bg-[#1c1917] font-mono text-xs overflow-x-auto min-h-[220px]">
              <AnimatePresence mode="wait">
                {activeTab === "docker" && (
                  <motion.div
                    key="docker"
                    initial={{ opacity: 0, y: 8, rotateX: 6 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -8, rotateX: -6 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-2 text-[#fafaf9]"
                  >
                    <div className="text-stone-400"># 1. Pull the official Nexio Docker image:</div>
                    <div className="text-amber-300">
                      <span className="text-stone-500">$ </span>
                      {dockerPull}
                    </div>
                    <div className="text-stone-400 pt-2"># 2. Run local container with persistent storage:</div>
                    <div className="text-orange-300">
                      <span className="text-stone-500">$ </span>
                      {dockerRun}
                    </div>
                    <div className="text-emerald-400 pt-2 text-[11px]">
                      ✔ Container running on http://localhost:8080 (0.4s)
                    </div>
                  </motion.div>
                )}

                {activeTab === "compose" && (
                  <motion.pre
                    key="compose"
                    initial={{ opacity: 0, y: 8, rotateX: 6 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -8, rotateX: -6 }}
                    transition={{ duration: 0.24 }}
                    className="text-amber-200 leading-relaxed font-mono text-[11px]"
                  >
                    {composeYaml}
                  </motion.pre>
                )}

                {activeTab === "plugin" && (
                  <motion.pre
                    key="plugin"
                    initial={{ opacity: 0, y: 8, rotateX: 6 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -8, rotateX: -6 }}
                    transition={{ duration: 0.24 }}
                    className="text-orange-200 leading-relaxed font-mono text-[11px]"
                  >
                    {pluginCode}
                  </motion.pre>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Terminal Status */}
            <div className="px-5 py-3 bg-[#fff7ed] border-t border-orange-200/70 flex items-center justify-between text-xs font-mono text-[#78716c]">
              <span>License: Apache-2.0</span>
              <span className="text-orange-600">github.com/ezeslucky/nexio</span>
            </div>
            </Layer3D>
          </Tilt3DCard>
          </Reveal3D>
        </div>
        </PerspectiveStage>
      </div>
    </section>
  );
}
