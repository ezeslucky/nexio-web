"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  X,
  Copy,
  Check,
  Terminal,
  Cloud,
  Calendar,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import confetti from "canvas-confetti";
import NexioLogo from "./NexioLogo";

interface InteractiveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InteractiveModal({
  isOpen,
  onClose,
}: InteractiveModalProps) {
  const [activeTab, setActiveTab] = useState<"docker" | "cloud" | "demo">("cloud");
  const [copied, setCopied] = useState(false);
  const [sandboxLaunched, setSandboxLaunched] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    teamSize: "10-50",
  });

  if (!isOpen) return null;

  const dockerPullCommand = "docker pull ezeslucky441/nexio";
  const dockerRunCommand = "docker run -d -p 8080:8080 -v ~/.nexio:/data ezeslucky441/nexio:latest";
  const [copiedType, setCopiedType] = useState<"pull" | "run" | null>(null);

  const handleCopy = (text: string, type: "pull" | "run") => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleLaunchSandbox = () => {
    setSandboxLaunched(true);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (e) {}
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSubmitted(true);
    try {
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.6 },
      });
    } catch (e) {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/45 backdrop-blur-md perspective-1200">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotateX: 12, y: 20 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full max-w-xl rounded-2xl bg-white border border-orange-200 shadow-[0_32px_90px_rgba(194,65,12,0.22)] surface-3d overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-orange-200/70 bg-[#fff7ed]">
          <div className="flex items-center gap-2">
            <NexioLogo size="sm" />
            <span className="text-xs font-mono text-[#57534e]">/ Quickstart</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Option Tabs */}
        <div className="grid grid-cols-3 border-b border-orange-200/70 bg-[#fffaf5] text-xs font-medium">
          <button
            onClick={() => setActiveTab("cloud")}
            className={`py-3 flex items-center justify-center gap-1.5 border-b-2 transition-all ${
              activeTab === "cloud"
                ? "border-orange-500 text-orange-600 bg-white"
                : "border-transparent text-[#78716c] hover:text-[#1c1917]"
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Try Sandbox</span>
          </button>

          <button
            onClick={() => setActiveTab("docker")}
            className={`py-3 flex items-center justify-center gap-1.5 border-b-2 transition-all ${
              activeTab === "docker"
                ? "border-orange-500 text-orange-600 bg-white"
                : "border-transparent text-[#78716c] hover:text-[#1c1917]"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Self-Host</span>
          </button>

          <button
            onClick={() => setActiveTab("demo")}
            className={`py-3 flex items-center justify-center gap-1.5 border-b-2 transition-all ${
              activeTab === "demo"
                ? "border-orange-500 text-orange-600 bg-white"
                : "border-transparent text-[#78716c] hover:text-[#1c1917]"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book a Demo</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6">
          {activeTab === "cloud" && (
            <div className="space-y-4">
              <div className="text-center space-y-2">
                <div className="inline-flex p-3 rounded-full bg-orange-500/10 text-orange-600 mb-1">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#1c1917]">
                  Instant Interactive Sandbox
                </h3>
                <p className="text-xs text-[#57534e] max-w-sm mx-auto leading-relaxed">
                  Experience Nexio&apos;s infinite canvas, AI partner, and visual workflow studio with pre-loaded sample templates. Zero signup required.
                </p>
              </div>

              {sandboxLaunched ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <div className="flex items-center justify-center gap-2 text-emerald-700 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Sandbox Session Ready</span>
                  </div>
                  <p className="text-xs text-[#57534e]">
                    Your local-first session is running on this page! Feel free to interact with any canvas block or test the workflow execution in Section E.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    Start Exploring Now
                  </button>
                </div>
              ) : (
                <div className="pt-2 space-y-2.5">
                  <a
                    href="https://app.technexio.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition-all active:scale-98"
                  >
                    <span>Launch Web App (app.technexio.me)</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <button
                    onClick={handleLaunchSandbox}
                    className="w-full py-2.5 rounded-xl text-xs font-medium text-[#57534e] hover:text-[#1c1917] bg-[#fff7ed] hover:bg-orange-100/70 border border-orange-200 flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Or Explore In-Page Sandbox</span>
                  </button>
                  <p className="text-[11px] font-mono text-center text-[#78716c] mt-2">
                    Live production app · Instant access · Local-first &amp; Cloud Sync
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "docker" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#1c1917] mb-1">
                  Run Nexio on your machine
                </h3>
                <p className="text-xs text-[#57534e]">
                  Pull the official Docker image and launch a private instance with local SQLite storage.
                </p>
              </div>

              {/* 1. Docker Pull Command */}
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-[#57534e]">1. Pull Docker image:</div>
                <div className="p-3 rounded-xl bg-[#1c1917] border border-orange-950/20 flex items-center justify-between gap-3 font-mono text-xs text-amber-300">
                  <span className="truncate">{dockerPullCommand}</span>
                  <button
                    onClick={() => handleCopy(dockerPullCommand, "pull")}
                    className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors flex-shrink-0"
                    title="Copy pull command"
                  >
                    {copiedType === "pull" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* 2. Docker Run Command */}
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-[#57534e]">2. Run local container:</div>
                <div className="p-3 rounded-xl bg-[#1c1917] border border-orange-950/20 flex items-center justify-between gap-3 font-mono text-xs text-orange-300">
                  <span className="truncate">{dockerRunCommand}</span>
                  <button
                    onClick={() => handleCopy(dockerRunCommand, "run")}
                    className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors flex-shrink-0"
                    title="Copy run command"
                  >
                    {copiedType === "run" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#fff7ed] border border-orange-200 space-y-1.5 text-xs text-[#57534e]">
                <div className="font-semibold text-[#1c1917]">Prerequisites:</div>
                <div>• Docker 20.10+ or Podman installed</div>
                <div>• Port 8080 open locally</div>
                <div>• Data persists automatically in <code className="text-orange-600">~/.nexio</code></div>
              </div>
            </div>
          )}

          {activeTab === "demo" && (
            <div>
              {demoSubmitted ? (
                <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-bold text-[#1c1917]">Request Received</h4>
                  <p className="text-xs text-[#57534e]">
                    Our solutions engineering team will reach out to schedule your 15-minute deployment briefing.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-2 px-4 py-1.5 text-xs font-semibold text-white bg-orange-500 rounded-lg hover:bg-orange-600"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-[#57534e] mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Miller"
                      className="w-full px-3 py-2 rounded-xl bg-[#fffaf5] border border-orange-200 text-xs text-[#1c1917] focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#57534e] mb-1">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-3 py-2 rounded-xl bg-[#fffaf5] border border-orange-200 text-xs text-[#1c1917] focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#57534e] mb-1">
                      Team Size
                    </label>
                    <select
                      value={formData.teamSize}
                      onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#fffaf5] border border-orange-200 text-xs text-[#1c1917] focus:outline-none focus:border-orange-500"
                    >
                      <option value="1-10">1 - 10 people</option>
                      <option value="10-50">10 - 50 people</option>
                      <option value="50-200">50 - 200 people</option>
                      <option value="200+">200+ people</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transition-colors flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <span>Request Technical Walkthrough</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
