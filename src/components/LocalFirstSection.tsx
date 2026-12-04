"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";
import {
  HardDrive,
  Users,
  WifiOff,
  ShieldCheck,
  Zap,
  Lock,
  RefreshCw,
  MousePointer2,
} from "lucide-react";

export default function LocalFirstSection() {
  const [offlineSimulated, setOfflineSimulated] = useState(false);

  return (
    <section id="local-first" className="py-20 md:py-28 bg-gradient-to-b from-[#fff7ed] via-white to-[#ffedd5]/55 relative border-t border-orange-200/70 overflow-hidden">
      <div className="strand-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-18">
          <div className="text-xs font-mono tracking-widest text-emerald-700 uppercase font-semibold mb-3 flex items-center gap-2">
            <span className="w-3 h-px bg-emerald-500" />
            DATA SOVEREIGNTY &amp; COLLABORATION
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            Your workspace.{" "}
            <span className="text-gradient-primary">Your data.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#57534e] leading-relaxed">
            Work locally, stay productive offline, and collaborate when you choose. Nexio is designed to give you control over your information without sacrificing a modern workspace experience.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch preserve-3d">
          {/* Card 1: Local-First Architecture & Offline Demo (Col 1-7) */}
          <Reveal3D className="lg:col-span-7 flex">
          <Tilt3DCard intensity={5} glowColor="rgba(16, 185, 129, 0.14)" className="w-full p-6 sm:p-8 rounded-2xl bg-white border border-orange-200/80 flex flex-col justify-between">
            <Layer3D z={16}>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-orange-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600">
                    <HardDrive className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1c1917]">Local-First Storage Engine</h3>
                    <p className="text-xs text-[#57534e]">Powered by embedded SQLite &amp; Yjs CRDTs</p>
                  </div>
                </div>

                {/* Offline Simulation Toggle */}
                <button
                  onClick={() => setOfflineSimulated(!offlineSimulated)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-2 ${
                    offlineSimulated
                      ? "bg-amber-100 text-amber-800 border border-amber-300"
                      : "bg-[#fff7ed] text-[#57534e] border border-orange-200 hover:text-[#1c1917]"
                  }`}
                >
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>{offlineSimulated ? "Simulating Airplane Mode" : "Go Offline (Test)"}</span>
                </button>
              </div>

              {/* Architecture Graphic */}
              <div className="p-5 rounded-xl bg-[#fff7ed] border border-orange-200/70 mb-6 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#57534e]">Local Database State:</span>
                  <span className="font-mono text-emerald-700 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {offlineSimulated ? "Offline (Zero Disruption)" : "Local SSD Active"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-white border border-orange-200/70 text-center">
                    <div className="text-[10px] font-mono text-[#78716c]">Read / Write Latency</div>
                    <div className="text-sm font-bold text-emerald-600 font-mono mt-0.5">0.2 ms</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-orange-200/70 text-center">
                    <div className="text-[10px] font-mono text-[#78716c]">Sync Conflict Risk</div>
                    <div className="text-sm font-bold text-[#1c1917] font-mono mt-0.5">0% (CRDT)</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-orange-200/70 text-center">
                    <div className="text-[10px] font-mono text-[#78716c]">Data Location</div>
                    <div className="text-sm font-bold text-orange-600 font-mono mt-0.5">Your Disk</div>
                  </div>
                </div>

                {offlineSimulated && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs text-amber-900 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span>You are offline. Editing, creating documents, and executing local AI models continue with zero latency.</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 text-xs text-[#57534e]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>No SaaS vendor holds your private notes hostage behind a paywall</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Export anytime to pure Markdown, SQLite, or raw JSON</span>
                </div>
              </div>
            </Layer3D>
          </Tilt3DCard>
          </Reveal3D>

          {/* Card 2: Real-Time Multiplayer Collaboration (Col 8-12) */}
          <Reveal3D delay={0.1} className="lg:col-span-5 flex">
          <Tilt3DCard intensity={5.5} glowColor="rgba(251, 146, 60, 0.16)" className="w-full p-6 sm:p-8 rounded-2xl bg-white border border-orange-200/80 flex flex-col justify-between">
            <Layer3D z={16}>
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-orange-100">
                <div className="p-2 rounded-lg bg-orange-50 border border-orange-200 text-orange-600">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1c1917]">Real-Time Team Sync</h3>
                  <p className="text-xs text-[#57534e]">Peer-to-peer or self-hosted relay</p>
                </div>
              </div>

              {/* Multiplayer Canvas Cursors Simulation */}
              <div className="p-5 rounded-xl bg-[#fff7ed] border border-orange-200/70 relative min-h-[190px] overflow-hidden mb-6">
                <div className="text-xs font-mono text-[#78716c] mb-2">Live Canvas Session:</div>

                {/* Simulated Paragraph */}
                <p className="text-xs text-[#1c1917] leading-relaxed">
                  &quot;The distributed node system allows team members to co-author workflows and spatial maps simultaneously with conflict-free merges.&quot;
                </p>

                {/* Cursor 1: Elena */}
                <motion.div
                  animate={{ x: [0, 14, -6, 0], y: [0, 8, -4, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-12 left-10 flex items-center gap-1"
                >
                  <MousePointer2 className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-orange-500 text-white shadow-sm">
                    Elena (AI Lead)
                  </span>
                </motion.div>

                {/* Cursor 2: Marcus */}
                <motion.div
                  animate={{ x: [0, -16, 8, 0], y: [0, -10, 4, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="absolute bottom-8 right-12 flex items-center gap-1"
                >
                  <MousePointer2 className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-600 text-white shadow-sm">
                    Marcus (Design)
                  </span>
                </motion.div>
              </div>

              <div className="space-y-2 text-xs text-[#57534e]">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-orange-500" />
                  <span>End-to-end encrypted synchronization keys</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-orange-500" />
                  <span>Automatic background reconciliation upon reconnecting</span>
                </div>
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
